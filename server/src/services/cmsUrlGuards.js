import { parseEnvConfig } from '../config/env.js';

export class CmsValidationError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.name = 'CmsValidationError';
    this.statusCode = statusCode;
  }
}

const LINK_FIELD_KEYS = new Set([
  'link',
  'relevantLink',
  'relatedDocumentLink',
  'mapLink',
  'mapLocationLink',
  'registrationLink',
  'certificateResultLink',
  'officialReferenceLink',
  'externalWushuInformationLink',
  'websiteUrl',
  'mapEmbedLink',
  'brochureFileLink',
  'joinUsButtonDestination',
  'primaryButtonDestination',
  'secondaryButtonDestination',
  'heroButtonDestination',
  'buttonDestination',
  'cardDestination',
  'latestNewsDestination',
  'upcomingEventsDestination',
  'ctaDestination',
  'profileUrl',
  'url',
  'to',
  'destination',
  'relatedDestination',
]);

const PHOTO_ARRAY_KEYS = new Set([
  'additionalPhotographs',
  'relatedPhotographs',
  'supportingPhotographs',
]);

const MAX_RECURSION_DEPTH = 12;

const IMAGE_FIELD_KEYS = new Set([
  'imageUrl',
  'faviconUrl',
  'heroImage',
  'backgroundImage',
  'heroBackgroundImage',
  'heroBackgroundVisual',
  'previewImage',
  'cardImage',
  'cardPhotograph',
  'coachPhotograph',
  'mediaThumbnail',
  'mainPhotograph',
  'attachmentPoster',
  'poster',
  'brochureCover',
  'partnersStripImage',
  'coverImage',
  'photographFile',
  'photograph',
  'profilePhotograph',
  'achievementPhotograph',
  'evidenceCertificateImage',
  'image',
  'logo',
  'logoImage',
  'memberPhotograph',
  'certificationImage',
  'athletePhotograph',
  'overviewImage',
  'wushuImage',
  'wushuFeatureImage',
  'src',
]);

const hasControlChars = (value) => {
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code <= 0x1f || code === 0x7f || (code >= 0x80 && code <= 0x9f)) return true;
  }
  return false;
};

const isValidHttpsUrl = (trimmed) => {
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' && Boolean(parsed.hostname);
  } catch {
    return false;
  }
};

export const isSafeCmsLink = (value) => {
  const raw = String(value || '');
  const trimmed = raw.trim();
  if (!trimmed) return true;
  if (hasControlChars(raw)) return false;
  if (/^https:\/\//i.test(trimmed)) return isValidHttpsUrl(trimmed);
  return /^\/(?![/\\])/.test(trimmed);
};

export const isSafeCmsImage = (
  value,
  { cloudinaryCloudName = parseEnvConfig().cloudinary.cloudName } = {},
) => {
  const raw = String(value || '');
  const trimmed = raw.trim();
  if (!trimmed) return true;
  if (hasControlChars(raw)) return false;
  if (/^https:\/\//i.test(trimmed)) {
    if (!isValidHttpsUrl(trimmed)) return false;
    const parsed = new URL(trimmed);
    if (parsed.hostname !== 'res.cloudinary.com') return false;
    return cloudinaryCloudName
      ? parsed.pathname.startsWith(`/${cloudinaryCloudName}/image/upload/`)
      : /^\/[a-zA-Z0-9_-]+\/image\/upload\/.+/.test(parsed.pathname);
  }
  if (trimmed.includes('..') || trimmed.startsWith('\\')) return false;
  if (trimmed.startsWith('/')) {
    return /^\/images\/[^\s\\]+$/.test(trimmed);
  }
  const collapsed = trimmed.replace(/\s+/g, '');
  return !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(collapsed) && !trimmed.startsWith('//');
};

const isPhotoArrayItemPath = (pathPrefix) => {
  const match = pathPrefix.match(/(?:^|\.)([a-zA-Z0-9_]+)\[\d+\]$/);
  return Boolean(match && PHOTO_ARRAY_KEYS.has(match[1]));
};

export function validateLinkFieldsRecursive(node, pathPrefix = '', depth = 0) {
  if (!node || typeof node !== 'object') return;
  if (depth > MAX_RECURSION_DEPTH) {
    throw new CmsValidationError('Payload nesting exceeds maximum supported depth.', 400);
  }
  if (Array.isArray(node)) {
    node.forEach((item, index) =>
      validateLinkFieldsRecursive(item, `${pathPrefix}[${index}]`, depth + 1),
    );
    return;
  }
  for (const [key, val] of Object.entries(node)) {
    if (key === 'url' && isPhotoArrayItemPath(pathPrefix) && typeof val === 'string') {
      if (!isSafeCmsImage(val)) {
        throw new CmsValidationError(
          `Image path "${key}" must be a Cloudinary URL, /images/ path, or safe asset path.`,
          400,
        );
      }
      continue;
    }
    if (LINK_FIELD_KEYS.has(key) && typeof val === 'string' && !isSafeCmsLink(val)) {
      throw new CmsValidationError(
        `Link "${key}" must be a safe path starting with https:// or /.`,
        400,
      );
    }
    if (IMAGE_FIELD_KEYS.has(key) && typeof val === 'string' && !isSafeCmsImage(val)) {
      throw new CmsValidationError(
        `Image path "${key}" must be a Cloudinary URL, /images/ path, or safe asset path.`,
        400,
      );
    }
    if (val && typeof val === 'object') {
      validateLinkFieldsRecursive(val, pathPrefix ? `${pathPrefix}.${key}` : key, depth + 1);
    }
  }
}
