import { getSubmissionModeNotice, submitVisitorRecord } from './apiClient.js';
import { getPublicStore } from './publicApiStore.js';
import { isValidEmailAddress } from './visitorInputValidation.js';

export const ENQUIRIES_STORAGE_KEY = 'pwa_enquiries';

export function getFormModeNotice() {
  return getSubmissionModeNotice();
}

export function getContactPageData() {
  const { contactInfo, addressAndMap, phoneAndEmailList, socialMediaLinks, contactFormConfig } =
    getPublicStore();

  const visibleContacts = (phoneAndEmailList || [])
    .filter((c) => c.showContact !== false)
    .sort((a, b) => a.displayOrder - b.displayOrder);
  const visibleSocials = (socialMediaLinks || [])
    .filter((s) => s.showLink !== false)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  return {
    info: { ...contactInfo },
    addressAndMap: { ...addressAndMap },
    contacts: visibleContacts,
    socials: visibleSocials,
    formConfig: { ...contactFormConfig },
  };
}

export { isValidEmailAddress };

export function validateEnquiryPayload(payload, config = getPublicStore().contactFormConfig) {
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
  const config = { ...getPublicStore().contactFormConfig };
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
      website: payload.website || '',
    });

    const isDemo = record?.mode !== 'api';
    return {
      ok: true,
      mode: isDemo ? 'local' : 'api',
      record,
      message: isDemo ? getFormModeNotice() : config.confirmationMessage,
    };
  } catch (err) {
    return {
      ok: false,
      errors: err?.fieldErrors || {
        form: err?.message || "We couldn't send your message. Please try again or call us.",
      },
    };
  }
}
