import {
  ADDRESS_AND_MAP,
  ASSOCIATION_CONTACT_INFO,
  CONTACT_FORM_CONFIG,
  PHONE_AND_EMAIL_LIST,
  SOCIAL_MEDIA_LINKS,
} from '../data/contactData.js';
import { DEMO_SUBMISSION_NOTICE, submitVisitorRecord } from './apiClient.js';

export const ENQUIRIES_STORAGE_KEY = 'pwa_enquiries';

/**
 * Visitor-facing Contact Details & Enquiry Form Submission service.
 */
export function getContactPageData() {
  const visibleContacts = PHONE_AND_EMAIL_LIST.filter((c) => c.showContact).sort(
    (a, b) => a.displayOrder - b.displayOrder,
  );
  const visibleSocials = SOCIAL_MEDIA_LINKS.filter((s) => s.showLink).sort(
    (a, b) => a.displayOrder - b.displayOrder,
  );

  return {
    info: { ...ASSOCIATION_CONTACT_INFO },
    addressAndMap: { ...ADDRESS_AND_MAP },
    contacts: visibleContacts,
    socials: visibleSocials,
    formConfig: { ...CONTACT_FORM_CONFIG },
  };
}

export const isValidEmailAddress = (email) => {
  const trimmed = String(email || '').trim();
  if (!trimmed || trimmed.includes('..') || /\s/.test(trimmed)) return false;
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(trimmed);
};

export function validateEnquiryPayload(payload, config = CONTACT_FORM_CONFIG) {
  const errors = {};

  if (!payload.visitorName || !payload.visitorName.trim()) {
    errors.visitorName = 'Please enter your full name.';
  }

  if (!payload.visitorEmail || !payload.visitorEmail.trim()) {
    errors.visitorEmail = 'Please enter your email address.';
  } else if (!isValidEmailAddress(payload.visitorEmail)) {
    errors.visitorEmail = 'Please enter a valid email address (e.g. name@example.com).';
  }

  if (config.phoneFieldEnabled && payload.visitorPhone && payload.visitorPhone.trim()) {
    const digits = payload.visitorPhone.replace(/\D/g, '');
    if (digits.length !== 10 || /[^0-9]/.test(payload.visitorPhone.trim())) {
      errors.visitorPhone = 'Please enter an exact 10-digit mobile number (digits only).';
    }
  }

  if (!payload.enquiryTopic) {
    errors.enquiryTopic = 'Please choose an enquiry topic.';
  }

  if (!payload.message || payload.message.trim().length < 10) {
    errors.message = 'Please enter details of your enquiry (at least 10 characters).';
  }

  if (!payload.privacyConsentProvided) {
    errors.privacyConsentProvided =
      'Please provide privacy consent so our secretariat can respond.';
  }

  return errors;
}

export async function submitEnquiry(payload) {
  const config = { ...CONTACT_FORM_CONFIG };
  if (!config.formEnabled) {
    return {
      ok: false,
      errors: { form: 'Enquiry submissions are temporarily unavailable.' },
    };
  }

  const errors = validateEnquiryPayload(payload, config);
  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  try {
    const record = await submitVisitorRecord(ENQUIRIES_STORAGE_KEY, 'enquiries', {
      visitorName: payload.visitorName.trim(),
      visitorEmail: payload.visitorEmail.trim(),
      visitorPhone: payload.visitorPhone?.trim() || '',
      enquiryTopic: payload.enquiryTopic,
      preferredContactMethod: config.showPreferredContactMethodField
        ? payload.preferredContactMethod || config.preferredContactMethodOptions[0]
        : 'Email',
      message: payload.message.trim(),
      privacyConsentProvided: Boolean(payload.privacyConsentProvided),
      recipientRouting: config.enquiryEmailRecipient,
    });

    const isDemo = record?.mode !== 'api';
    return {
      ok: true,
      mode: isDemo ? 'local' : 'api',
      record,
      message: isDemo ? DEMO_SUBMISSION_NOTICE : config.confirmationMessage,
    };
  } catch {
    return {
      ok: false,
      errors: { form: "We couldn't send your message. Please try again or call us." },
    };
  }
}
