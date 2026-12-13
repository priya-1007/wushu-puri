import {
  ASK_QUESTION_FORM_CONFIG,
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  FAQS_HERO_CONFIG,
} from '../data/faqsData.js';
import { DEMO_SUBMISSION_NOTICE, submitVisitorRecord } from './apiClient.js';

export const FAQ_QUESTIONS_STORAGE_KEY = 'pwa_submitted_questions';

/**
 * Visitor-facing FAQs and Question Submission service.
 */
export function getFaqsHeroConfig() {
  return { ...FAQS_HERO_CONFIG };
}

export function getFaqCategoryOptions() {
  return ['all', ...FAQ_CATEGORIES];
}

export function getPublishedFaqs({ category = 'all', query = '' } = {}) {
  const normalizedQuery = query.trim().toLowerCase();

  return FAQ_ITEMS.filter((item) => {
    if (!item.publishAnswer) return false;
    if (category && category !== 'all' && item.faqCategory !== category) {
      return false;
    }
    if (normalizedQuery) {
      const hay = `${item.question} ${item.answer} ${item.faqCategory}`.toLowerCase();
      return hay.includes(normalizedQuery);
    }
    return true;
  }).sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getQuestionFormConfig() {
  return { ...ASK_QUESTION_FORM_CONFIG };
}

const isValidEmailAddress = (email) => {
  const trimmed = String(email || '').trim();
  if (!trimmed || trimmed.includes('..') || /\s/.test(trimmed)) return false;
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(trimmed);
};

export function validateVisitorQuestion(payload, config = ASK_QUESTION_FORM_CONFIG) {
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
