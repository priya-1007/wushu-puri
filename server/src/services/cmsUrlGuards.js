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
  'destination',
  'relatedDestination',
]);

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
    if (code <= 0x1f || code === 0x7f) return true;
  }
  return false;
};

export const isSafeCmsLink = (value) => {
  const raw = String(value || '');
  const trimmed = raw.trim();
  if (!trimmed) return true;
  if (hasControlChars(raw)) return false;
  if (/^https:\/\//i.test(trimmed)) return trimmed.length > 'https://'.length;
  return /^\/(?![/\\])/.test(trimmed);
};

export const isSafeCmsImage = (value) => {
  const raw = String(value || '');
  const trimmed = raw.trim();
  if (!trimmed) return true;
  if (hasControlChars(raw)) return false;
  if (/^https:\/\//i.test(trimmed)) return trimmed.length > 'https://'.length;
  if (trimmed.startsWith('/')) return /^\/(?![/\\])/.test(trimmed);
  const collapsed = trimmed.replace(/\s+/g, '');
  return !trimmed.startsWith('\\') && !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(collapsed);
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
