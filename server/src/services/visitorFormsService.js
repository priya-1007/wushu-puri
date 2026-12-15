import { SiteContentOneModel } from '../models/SiteContentOneModel.js';
import { EnquirySubmissionModel, VisitorQuestionModel } from '../models/VisitorSubmissionModels.js';
import { WebsiteSettingsModel } from '../models/WebsiteSettingsModel.js';

const DEFAULT_ENQUIRY_TOPICS = Object.freeze([
  'General Enquiry',
  'Admissions & Training',
  'District Trials & Events',
  'Coaching & Technical',
  'Media & Partnerships',
]);

const DEFAULT_FAQ_CATEGORIES = Object.freeze([
  'Admissions & Training',
  'Gear & Uniform',
  'Competitions & Eligibility',
  'Safety & Conduct',
]);

export const sanitizeVisitorText = (value) =>
  String(value || '')
    .trim()
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

export const isStrictEmail = (rawEmail) => {
  const value = String(rawEmail || '').trim();
  if (!value || value.length > 150 || value.includes('..')) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
};

export const isStrictTenDigitPhone = (rawPhone) =>
  /^[0-9]{10}$/.test(String(rawPhone || '').trim());

const loadDbFormSettingsAndSection = async (sectionKey) => {
  const [settingsDoc, sectionDoc] = await Promise.all([
    WebsiteSettingsModel.findOne({ settingsKey: 'default' }).lean(),
    SiteContentOneModel.findOne({ sectionKey }).lean(),
  ]);
  return {
    formSettings: settingsDoc?.formSettings || {},
    sectionContent: sectionDoc?.content || {},
  };
};

export function createVisitorFormsService({
  loadConfig = loadDbFormSettingsAndSection,
  enquiryModel = EnquirySubmissionModel,
  questionModel = VisitorQuestionModel,
} = {}) {
  const hasHoneypotTriggered = (body) =>
    Boolean(String(body?.website || body?._gotcha || '').trim());

  return {
    async submitEnquiry(body = {}) {
      if (hasHoneypotTriggered(body)) {
        return {
          status: 201,
          honeypotTriggered: true,
          payload: { ok: true, id: 'accepted', submittedAt: new Date().toISOString() },
        };
      }

      const { formSettings, sectionContent } = await loadConfig('send_enquiry');
      if (formSettings.contactFormEnabled === false) {
        return {
          status: 403,
          payload: {
            error: 'Enquiry submissions are temporarily unavailable.',
            errors: { form: 'Enquiry submissions are temporarily unavailable.' },
          },
        };
      }

      const allowedTopics =
        Array.isArray(sectionContent.enquiryTopicOptions) &&
        sectionContent.enquiryTopicOptions.length > 0
          ? sectionContent.enquiryTopicOptions
          : DEFAULT_ENQUIRY_TOPICS;

      const errors = {};
      const name = sanitizeVisitorText(body.visitorName);
      const email = String(body.visitorEmail || '')
        .trim()
        .toLowerCase();
      const phone = String(body.visitorPhone || '').trim();
      const topic = String(body.enquiryTopic || '').trim();
      const preferredMethod = sanitizeVisitorText(body.preferredContactMethod || '');
      const message = sanitizeVisitorText(body.message);

      if (name.length < 2 || name.length > 100) {
        errors.visitorName = 'Please enter your full name (2 to 100 characters).';
      }
      if (!isStrictEmail(email)) {
        errors.visitorEmail = 'Please enter a valid email address (e.g. name@example.com).';
      }
      if (
        formSettings.showPhoneFieldInContact !== false &&
        phone &&
        !isStrictTenDigitPhone(phone)
      ) {
        errors.visitorPhone = 'Please enter an exact 10-digit mobile number (digits only).';
      }
      if (!allowedTopics.includes(topic)) {
        errors.enquiryTopic = 'Please choose an approved enquiry topic.';
      }
      if (message.length < 10 || message.length > 2000) {
        errors.message = 'Please enter details of your enquiry (10 to 2000 characters).';
      }
      if (body.privacyConsentProvided !== true) {
        errors.privacyConsentProvided =
          'Please provide privacy consent so our secretariat can respond.';
      }

      if (Object.keys(errors).length > 0) {
        return {
          status: 400,
          payload: { error: 'Validation failed. Check the highlighted fields.', errors },
        };
      }

      const created = await enquiryModel.create({
        senderName: name,
        senderEmail: email,
        senderPhone: phone,
        topic,
        preferredContactMethod: preferredMethod,
        message,
      });

      return {
        status: 201,
        payload: {
          ok: true,
          id: String(created._id),
          submittedAt: created.createdAt
            ? created.createdAt.toISOString()
            : new Date().toISOString(),
        },
      };
    },

    async submitFaqQuestion(body = {}) {
      if (hasHoneypotTriggered(body)) {
        return {
          status: 201,
          honeypotTriggered: true,
          payload: { ok: true, id: 'accepted', submittedAt: new Date().toISOString() },
        };
      }

      const { formSettings, sectionContent } = await loadConfig('question_form');
      if (formSettings.faqFormEnabled === false) {
        return {
          status: 403,
          payload: {
            error: 'Visitor question submissions are currently closed.',
            errors: { form: 'Visitor question submissions are currently closed.' },
          },
        };
      }

      const allowedTopics =
        Array.isArray(sectionContent.questionCategoryOptions) &&
        sectionContent.questionCategoryOptions.length > 0
          ? sectionContent.questionCategoryOptions
          : DEFAULT_FAQ_CATEGORIES;

      const errors = {};
      const name = sanitizeVisitorText(body.visitorName);
      const email = String(body.visitorEmail || '')
        .trim()
        .toLowerCase();
      const topic = String(body.questionTopic || '').trim();
      const questionText = sanitizeVisitorText(body.questionText);

      if (formSettings.showNameFieldInFaq !== false && (name.length < 2 || name.length > 100)) {
        errors.visitorName = 'Please enter your full name (2 to 100 characters).';
      }
      if (formSettings.showEmailFieldInFaq !== false && !isStrictEmail(email)) {
        errors.visitorEmail = 'Please enter a valid email address (e.g. name@example.com).';
      }
      if (!allowedTopics.includes(topic)) {
        errors.questionTopic = 'Please choose an approved question category.';
      }
      if (questionText.length < 8 || questionText.length > 500) {
        errors.questionText = 'Please enter your question (8 to 500 characters).';
      }
      if (body.consentAccepted !== true) {
        errors.consentAccepted = 'Please confirm consent so our secretariat can reply.';
      }

      if (Object.keys(errors).length > 0) {
        return {
          status: 400,
          payload: { error: 'Validation failed. Check the highlighted fields.', errors },
        };
      }

      const created = await questionModel.create({
        askerName: name || 'Anonymous Visitor',
        askerEmail: email,
        category: topic,
        questionText,
      });

      return {
        status: 201,
        payload: {
          ok: true,
          id: String(created._id),
          submittedAt: created.createdAt
            ? created.createdAt.toISOString()
            : new Date().toISOString(),
        },
      };
    },
  };
}
