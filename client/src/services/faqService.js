import { FAQ_CATEGORIES } from './publicViewConfig.js';
import { getSubmissionModeNotice, submitVisitorRecord } from './apiClient.js';
import { getPublicStore } from './publicApiStore.js';
import { isValidEmailAddress } from './visitorInputValidation.js';

export const FAQ_QUESTIONS_STORAGE_KEY = 'pwa_submitted_questions';

export function getFormModeNotice() {
  return getSubmissionModeNotice();
}

export function getFaqsHeroConfig() {
  return { ...getPublicStore().faqHeroConfig };
}

export function getFaqCategoryOptions() {
  return ['all', ...FAQ_CATEGORIES];
}

export function getPublishedFaqs({ category = 'all', query = '' } = {}) {
  const { faqs } = getPublicStore();
  const normalizedQuery = query.trim().toLowerCase();

  return (faqs || [])
    .filter((item) => {
      if (item.publishAnswer === false || item.isHidden === true) return false;
      if (category && category !== 'all' && item.faqCategory !== category) {
        return false;
      }
      if (normalizedQuery) {
        const hay = `${item.question} ${item.answer} ${item.faqCategory}`.toLowerCase();
        return hay.includes(normalizedQuery);
      }
      return true;
    })
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getQuestionFormConfig() {
  return { ...getPublicStore().askQuestionFormConfig };
}

export function validateVisitorQuestion(payload, config = getQuestionFormConfig()) {
  const errors = {};

  if (config.nameFieldEnabled && (!payload.visitorName || !payload.visitorName.trim())) {
    errors.visitorName = 'Please enter your full name.';
  }

  if (config.emailFieldEnabled) {
    if (!payload.visitorEmail || !payload.visitorEmail.trim()) {
      errors.visitorEmail = 'Please enter your email address.';
    } else if (!isValidEmailAddress(payload.visitorEmail)) {
      errors.visitorEmail = 'Please enter a valid email address (e.g. name@example.com).';
    }
  }

  if (!payload.questionText || payload.questionText.trim().length < 8) {
    errors.questionText = 'Please enter your question (at least 8 characters).';
  }

  if (!payload.consentAccepted) {
    errors.consentAccepted = 'Please confirm consent so our secretariat can reply.';
  }

  return errors;
}

export async function submitVisitorQuestion(payload) {
  const config = getQuestionFormConfig();
  if (!config.formEnabled) {
    return {
      ok: false,
      errors: { form: 'Visitor question submissions are currently closed.' },
    };
  }

  const errors = validateVisitorQuestion(payload, config);
  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  try {
    const record = await submitVisitorRecord(FAQ_QUESTIONS_STORAGE_KEY, 'faq-questions', {
      visitorName: payload.visitorName?.trim() || '',
      visitorEmail: payload.visitorEmail?.trim() || '',
      questionTopic: payload.questionTopic || config.questionCategoryOptions[0],
      questionText: payload.questionText.trim(),
      consentAccepted: Boolean(payload.consentAccepted),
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
