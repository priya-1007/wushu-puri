import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import { createApp } from '../src/app.js';
import { createIpRateLimiter } from '../src/middleware/rateLimiter.js';
import { createVisitorFormsRouters } from '../src/routes/visitorForms.js';
import { createPublicContentService } from '../src/services/publicContentService.js';
import { createVisitorFormsService } from '../src/services/visitorFormsService.js';

const startFormsTestServer = async () => {
  const savedEnquiries = [];
  const savedQuestions = [];

  const mockConfigLoader = async (sectionKey) => {
    if (sectionKey === 'send_enquiry') {
      return {
        formSettings: { contactFormEnabled: true, showPhoneFieldInContact: true },
        sectionContent: {
          enquiryTopicOptions: ['General Enquiry', 'Admissions & Training'],
        },
      };
    }
    return {
      formSettings: {
        faqFormEnabled: true,
        showNameFieldInFaq: true,
        showEmailFieldInFaq: true,
      },
      sectionContent: {
        questionCategoryOptions: ['Admissions & Training', 'Gear & Uniform'],
      },
    };
  };

  const visitorFormsService = createVisitorFormsService({
    loadConfig: mockConfigLoader,
    enquiryModel: {
      async create(doc) {
        const record = { _id: `enq_${savedEnquiries.length + 1}`, ...doc, createdAt: new Date() };
        savedEnquiries.push(record);
        return record;
      },
    },
    questionModel: {
      async create(doc) {
        const record = { _id: `faq_${savedQuestions.length + 1}`, ...doc, createdAt: new Date() };
        savedQuestions.push(record);
        return record;
      },
    },
  });

  const publicContentService = createPublicContentService(async () => ({
    settings: {},
    oneSections: [{ sectionKey: 'question_form', content: { formHeading: 'Ask a Question' } }],
    faqs: [{ _id: 'f1', question: 'Static FAQ', answer: 'Answer', isHidden: false }],
  }));

  const visitorFormsRouters = createVisitorFormsRouters({
    visitorFormsService,
    enquiryLimiter: createIpRateLimiter({ maxRequests: 5, windowMs: 15 * 60 * 1000 }),
    questionLimiter: createIpRateLimiter({ maxRequests: 5, windowMs: 15 * 60 * 1000 }),
  });

  const app = createApp({
    clientUrl: 'http://localhost:5173',
    publicContentService,
    visitorFormsRouters,
  });

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  return {
    baseUrl: `http://127.0.0.1:${port}`,
    savedEnquiries,
    savedQuestions,
    close: () =>
      new Promise((resolve, reject) => server.close((err) => (err ? reject(err) : resolve()))),
  };
};

test('POST /api/enquiries validates allowlist topic, phone, email, saves raw text, and enforces 5/15m rate limit', async (t) => {
  const { baseUrl, savedEnquiries, close } = await startFormsTestServer();
  t.after(close);

  const badTopicRes = await fetch(`${baseUrl}/api/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      visitorName: 'Priya',
      visitorEmail: 'priya@example.com',
      visitorPhone: '12345',
      enquiryTopic: 'Unapproved Hack Topic',
      message: 'Short',
      privacyConsentProvided: false,
    }),
  });
  assert.equal(badTopicRes.status, 400);
  const badBody = await badTopicRes.json();
  assert.ok(badBody.errors.enquiryTopic);
  assert.ok(badBody.errors.visitorPhone);
  assert.ok(badBody.errors.message);
  assert.ok(badBody.errors.privacyConsentProvided);

  // Honeypot silent rejection does not save into DB
  const honeypotRes = await fetch(`${baseUrl}/api/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      visitorName: 'Bot',
      visitorEmail: 'bot@example.com',
      enquiryTopic: 'General Enquiry',
      message: 'Spam message longer than ten chars',
      privacyConsentProvided: true,
      website: 'https://spam.example.com',
    }),
  });
  assert.equal(honeypotRes.status, 201);
  assert.equal(savedEnquiries.length, 0);

  // First 4 valid submissions pass (note the badTopic + honeypot requests were counted against IP window too -> total 5 before 429)
  for (let i = 0; i < 3; i += 1) {
    const okRes = await fetch(`${baseUrl}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        visitorName: "O'Brien & Co",
        visitorEmail: 'priya@example.com',
        visitorPhone: '9876543210',
        enquiryTopic: 'General Enquiry',
        message: 'Mon & Wed classes? Age <10 ok? Tom & Jerry <3',
        privacyConsentProvided: true,
      }),
    });
    assert.equal(okRes.status, 201);
  }
  assert.equal(savedEnquiries.length, 3);
  assert.equal(savedEnquiries[0].senderName, "O'Brien & Co");
  assert.equal(savedEnquiries[0].message, 'Mon & Wed classes? Age <10 ok? Tom & Jerry <3');

  // 6th request within 15m triggers 429
  const limitedRes = await fetch(`${baseUrl}/api/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      visitorName: 'Priya',
      visitorEmail: 'priya@example.com',
      enquiryTopic: 'General Enquiry',
      message: 'Sixth submission should be rate-limited.',
      privacyConsentProvided: true,
    }),
  });
  assert.equal(limitedRes.status, 429);
});

test('POST /api/faq-questions validates allowlist, saves question privately, and never shows it on /api/public/faqs', async (t) => {
  const { baseUrl, savedQuestions, close } = await startFormsTestServer();
  t.after(close);

  const okRes = await fetch(`${baseUrl}/api/faq-questions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      visitorName: 'Rohan Das',
      visitorEmail: 'rohan@example.com',
      questionTopic: 'Admissions & Training',
      questionText: 'What is the minimum age for beginner Taolu batches?',
      consentAccepted: true,
    }),
  });
  assert.equal(okRes.status, 201);
  assert.equal(savedQuestions.length, 1);

  const publicFaqsRes = await fetch(`${baseUrl}/api/public/faqs`);
  const publicFaqs = await publicFaqsRes.json();
  assert.equal(publicFaqs.faqs.length, 1);
  assert.equal(publicFaqs.faqs[0].question, 'Static FAQ');
});

test('submitEnquiry ignores and clears visitorPhone when showPhoneFieldInContact is false', async () => {
  const savedEnquiries = [];
  const svc = createVisitorFormsService({
    loadConfig: async () => ({
      formSettings: { contactFormEnabled: true, showPhoneFieldInContact: false },
      sectionContent: {},
    }),
    enquiryModel: {
      create: async (doc) => {
        savedEnquiries.push(doc);
        return { _id: 'e-no-phone', ...doc, createdAt: new Date() };
      },
    },
    questionModel: { create: async () => ({}) },
  });

  const res = await svc.submitEnquiry({
    visitorName: 'Arjun',
    visitorEmail: 'arjun@example.com',
    visitorPhone: 'invalid-phone-ignored',
    enquiryTopic: 'General Enquiry',
    message: 'Interested in junior admissions batch timings in Puri.',
    privacyConsentProvided: true,
  });
  assert.equal(res.status, 201);
  assert.equal(savedEnquiries.length, 1);
  assert.equal(savedEnquiries[0].senderPhone, '');
});

test('getContact strips internal enquiryEmailRecipient from public sendEnquiryForm payload', async () => {
  const svc = createPublicContentService(async () => ({
    settings: {},
    oneSections: [
      {
        sectionKey: 'send_enquiry',
        content: {
          formHeading: 'Send Enquiry',
          enquiryEmailRecipient: 'internal-secretariat@puriwushu.org',
          enquiryTopicOptions: ['General Enquiry'],
        },
      },
    ],
  }));

  const contact = await svc.getContact();
  assert.equal(contact.sendEnquiryForm.formHeading, 'Send Enquiry');
  assert.equal(
    Object.prototype.hasOwnProperty.call(contact.sendEnquiryForm, 'enquiryEmailRecipient'),
    false,
  );
});
