import {
  AchievementModel,
  AnnouncementModel,
  EventModel,
  FaqItemModel,
  LiveUpdateModel,
  NewsArticleModel,
  RecognitionModel,
  SpotlightModel,
  SubEventModel,
} from '../models/ContentManyModels.js';
import {
  AssociationMemberModel,
  DojoGalleryItemModel,
  DojoModel,
  DojoTestimonialModel,
  GalleryAlbumModel,
  GalleryPhotoModel,
  PartnerModel,
  TestimonialModel,
} from '../models/DirectoryAndGalleryModels.js';
import { EnquirySubmissionModel, VisitorQuestionModel } from '../models/VisitorSubmissionModels.js';
import { validateOneSectionContent } from './cmsOneGuards.js';

export class CmsValidationError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.name = 'CmsValidationError';
    this.statusCode = statusCode;
  }
}

export const MANY_CMS_REGISTRY = Object.freeze({
  live_updates: {
    model: LiveUpdateModel,
    searchFields: ['title', 'category'],
    defaultSort: { displayOrder: 1, createdAt: -1 },
  },
  testimonials: {
    model: TestimonialModel,
    searchFields: ['personDisplayName', 'roleLabel', 'testimonialText'],
    defaultSort: { displayOrder: 1, createdAt: -1 },
    defaultHiddenOnCreate: true,
  },
  partners: {
    model: PartnerModel,
    searchFields: ['partnerName', 'partnerType'],
    defaultSort: { displayOrder: 1, createdAt: -1 },
  },
  members: {
    model: AssociationMemberModel,
    searchFields: ['memberDisplayName', 'designation', 'zone'],
    defaultSort: { displayOrder: 1, createdAt: -1 },
  },
  dojos: {
    model: DojoModel,
    searchFields: ['centreName', 'locationLocality', 'slug'],
    defaultSort: { displayOrder: 1, createdAt: -1 },
  },
  dojo_gallery: {
    model: DojoGalleryItemModel,
    searchFields: ['galleryItemTitle'],
    parentField: 'dojoId',
    defaultSort: { displayOrder: 1, createdAt: -1 },
  },
  dojo_testimonials: {
    model: DojoTestimonialModel,
    searchFields: ['personDisplayName', 'role', 'testimonialText'],
    parentField: 'dojoId',
    defaultSort: { displayOrder: 1, createdAt: -1 },
    defaultHiddenOnCreate: true,
  },
  achievements: {
    model: AchievementModel,
    searchFields: ['achievementTitle', 'athleteDisplayName', 'competitionName'],
    defaultSort: { competitionDate: -1 },
  },
  recognitions: {
    model: RecognitionModel,
    searchFields: ['recognitionAffiliationName', 'issuingOrganisation'],
    defaultSort: { displayOrder: 1, createdAt: -1 },
  },
  spotlights: {
    model: SpotlightModel,
    searchFields: ['spotlightDisplayName', 'disciplineEvent', 'dojoSquadLocality'],
    defaultSort: { displayOrder: 1, createdAt: -1 },
    defaultHiddenOnCreate: true,
  },
  news: {
    model: NewsArticleModel,
    searchFields: ['headline', 'summary', 'newsCategory'],
    defaultSort: { publicationDate: -1 },
  },
  announcements: {
    model: AnnouncementModel,
    searchFields: ['noticeTitle', 'noticeSummary', 'noticeCategory'],
    defaultSort: { pinToTop: -1, noticeDate: -1 },
  },
  events: {
    model: EventModel,
    searchFields: ['eventName', 'venueName', 'eventLevel'],
    defaultSort: { startDate: -1 },
  },
  subevents: {
    model: SubEventModel,
    searchFields: ['subEventName', 'venueArea'],
    parentField: 'parentEventId',
    defaultSort: { subEventDate: 1, displayOrder: 1 },
  },
  albums: {
    model: GalleryAlbumModel,
    searchFields: ['albumTitle', 'albumCategory'],
    defaultSort: { displayOrder: 1, albumDate: -1 },
  },
  gallery_photos: {
    model: GalleryPhotoModel,
    searchFields: ['mediaTitle', 'caption', 'mediaCredit'],
    parentField: 'parentAlbumId',
    defaultSort: { displayOrder: 1, createdAt: -1 },
  },
  faqs: {
    model: FaqItemModel,
    searchFields: ['question', 'answer', 'faqCategory'],
    defaultSort: { displayOrder: 1, createdAt: -1 },
  },
});

export const INBOX_REGISTRY = Object.freeze({
  enquiries: {
    model: EnquirySubmissionModel,
    searchFields: ['senderName', 'senderEmail', 'topic', 'message'],
  },
  questions: {
    model: VisitorQuestionModel,
    searchFields: ['askerName', 'askerEmail', 'category', 'questionText'],
  },
});

/**
 * Strips disallowed workflow/visibility flags from create/edit payloads; visibility uses .hide only.
 */
export const stripDisallowedCmsFields = (payload = {}) => {
  const cleaned = { ...payload };
  for (const key of [
    'isHidden',
    'showCard',
    'showOnHomepage',
    'publishRecord',
    'publishArticle',
    'publishNotice',
    'publishAlbum',
    'publishAnswer',
    'publishListing',
    'approvedForPublication',
    'videoLink',
    'videoPoster',
    '_id',
  ]) {
    delete cleaned[key];
  }
  return cleaned;
};

const toUtcDay = (val) => {
  const date = new Date(val);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString().slice(0, 10);
};

export async function validateMemberHierarchyCycle({
  memberId = null,
  reportsTo,
  findMemberById = (id) => AssociationMemberModel.findById(id, { _id: 1, reportsTo: 1 }).lean(),
}) {
  if (!reportsTo) return;
  if (memberId && String(reportsTo) === String(memberId)) {
    throw new CmsValidationError('A member cannot report to themselves.', 400);
  }

  const visited = new Set(memberId ? [String(memberId)] : []);
  let cursor = String(reportsTo);

  for (let depth = 0; depth < 30 && cursor; depth += 1) {
    if (visited.has(cursor)) {
      throw new CmsValidationError(
        'Hierarchy cycle detected: this reporting line creates a circular loop.',
        400,
      );
    }
    visited.add(cursor);
    const parent = await findMemberById(cursor);
    if (!parent) {
      throw new CmsValidationError('Selected supervisor does not exist.', 400);
    }
    cursor = parent.reportsTo ? String(parent.reportsTo) : '';
  }
}

export function validateOneSectionSave(word, content) {
  validateOneSectionContent(word, content, CmsValidationError);
}

const LINK_FIELD_KEYS = new Set([
  'link',
  'relevantLink',
  'relatedDocumentLink',
  'mapLink',
  'registrationLink',
  'certificateResultLink',
  'officialReferenceLink',
  'websiteUrl',
  'mapEmbedLink',
  'brochureFileLink',
  'joinUsButtonDestination',
  'primaryButtonDestination',
  'secondaryButtonDestination',
  'ctaDestination',
  'profileUrl',
  'url',
  'destination',
  'relatedDestination',
]);

const IMAGE_FIELD_KEYS = new Set([
  'imageUrl',
  'heroImage',
  'backgroundImage',
  'heroBackgroundImage',
  'heroBackgroundVisual',
  'previewImage',
  'cardImage',
  'brochureCover',
  'partnersStripImage',
  'coverImage',
  'photographFile',
  'photograph',
  'image',
  'logo',
  'memberPhotograph',
  'certificationImage',
  'athletePhotograph',
  'overviewImage',
  'wushuImage',
  'wushuFeatureImage',
  'src',
]);

export const isSafeCmsLink = (value) => {
  const trimmed = String(value || '').trim();
  if (!trimmed) return true;
  if (/^https:\/\//i.test(trimmed)) return trimmed.length > 'https://'.length;
  return /^\/(?![/\\])/.test(trimmed);
};

export const isSafeCmsImage = (value) => {
  const trimmed = String(value || '').trim();
  if (!trimmed) return true;
  if (/^https:\/\//i.test(trimmed)) return trimmed.length > 'https://'.length;
  if (trimmed.startsWith('/')) return /^\/(?![/\\])/.test(trimmed);
  return !trimmed.startsWith('\\') && !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed);
};

export function validateLinkFieldsRecursive(node, pathPrefix = '') {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    node.forEach((item, index) => validateLinkFieldsRecursive(item, `${pathPrefix}[${index}]`));
    return;
  }
  for (const [key, val] of Object.entries(node)) {
    if (LINK_FIELD_KEYS.has(key) && typeof val === 'string' && !isSafeCmsLink(val)) {
      throw new CmsValidationError(
        `Link "${key}" must be a safe path starting with https:// or /.`,
        400,
      );
    }
    if (IMAGE_FIELD_KEYS.has(key) && typeof val === 'string' && !isSafeCmsImage(val)) {
      throw new CmsValidationError(
        `Image path "${key}" must be an https:// URL or safe asset path.`,
        400,
      );
    }
    if (val && typeof val === 'object') {
      validateLinkFieldsRecursive(val, pathPrefix ? `${pathPrefix}.${key}` : key);
    }
  }
}

export async function validateDomainSpecificSave({ word, recordId = null, payload, deps = {} }) {
  validateLinkFieldsRecursive(payload);
  if (word === 'members') {
    await validateMemberHierarchyCycle({
      memberId: recordId,
      reportsTo: payload.reportsTo,
      findMemberById: deps.findMemberById,
    });
  }

  if (word === 'dojos') {
    if (!recordId || Object.prototype.hasOwnProperty.call(payload, 'slug')) {
      const slug = String(payload.slug || '')
        .trim()
        .toLowerCase();
      if (!slug) throw new CmsValidationError('Dojo URL slug is required.', 400);
      const findDojoBySlug =
        deps.findDojoBySlug || ((s) => DojoModel.findOne({ slug: s }, { _id: 1 }).lean());
      const existing = await findDojoBySlug(slug);
      if (existing && String(existing._id || existing.id) !== String(recordId || '')) {
        throw new CmsValidationError(`Dojo slug "${slug}" is already used by another centre.`, 409);
      }
      payload.slug = slug;
    }
  }

  if (word === 'events') {
    let merged = payload;
    if (recordId) {
      const findEventById = deps.findEventById || ((id) => EventModel.findById(id).lean());
      const existing = await findEventById(recordId);
      if (existing) {
        merged = { ...existing, ...payload };
      }
    }
    const start = toUtcDay(merged.startDate);
    const end = toUtcDay(merged.endDate || merged.startDate);
    if (start && end && end < start) {
      throw new CmsValidationError('Event end date cannot be earlier than start date.', 400);
    }
    if (
      (merged.eventStatus === 'Completed' || merged.eventStatus === 'Cancelled') &&
      String(merged.registrationLink || '').trim()
    ) {
      throw new CmsValidationError(
        'Completed or cancelled events cannot have an active registration link.',
        400,
      );
    }
  }

  if (word === 'subevents') {
    let merged = payload;
    if (recordId) {
      const findSubEventById = deps.findSubEventById || ((id) => SubEventModel.findById(id).lean());
      const existingSub = await findSubEventById(recordId);
      if (existingSub) merged = { ...existingSub, ...payload };
    }
    if (!merged.parentEventId) {
      throw new CmsValidationError('Parent event is required for a sub-event.', 400);
    }
    const findEventById =
      deps.findEventById ||
      ((id) => EventModel.findById(id, { _id: 1, startDate: 1, endDate: 1 }).lean());
    const parentEvent = await findEventById(merged.parentEventId);
    if (!parentEvent) {
      throw new CmsValidationError('Selected parent event does not exist.', 400);
    }
    const subDay = toUtcDay(merged.subEventDate);
    const pStart = toUtcDay(parentEvent.startDate);
    const pEnd = toUtcDay(parentEvent.endDate || parentEvent.startDate);
    if (!subDay || subDay < pStart || subDay > pEnd) {
      throw new CmsValidationError(
        `Sub-event date must fall within parent event dates (${pStart} to ${pEnd}).`,
        400,
      );
    }
  }
}

export async function runCascadeOnDelete(word, deletedDoc) {
  const id = deletedDoc._id;
  if (word === 'members') {
    await AssociationMemberModel.updateMany(
      { reportsTo: id },
      { $set: { reportsTo: deletedDoc.reportsTo || null } },
    );
  } else if (word === 'dojos') {
    await Promise.all([
      DojoGalleryItemModel.deleteMany({ dojoId: id }),
      DojoTestimonialModel.deleteMany({ dojoId: id }),
    ]);
  } else if (word === 'events') {
    await SubEventModel.deleteMany({ parentEventId: id });
  } else if (word === 'albums') {
    await GalleryPhotoModel.deleteMany({ parentAlbumId: id });
  }
}
