import { getApiConfig } from './apiClient.js';

const PASSTHROUGH_PREFIXES = ['https://', 'data:', 'blob:', '/assets/', '/src/', '/@', '/images/'];

const hasControlChars = (value) => {
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code <= 0x1f || code === 0x7f || (code >= 0x80 && code <= 0x9f)) return true;
  }
  return false;
};

/**
 * Returns true only for safe https:// URLs (with a valid host) or single-slash relative paths.
 */
export function isSafeExternalUrl(value) {
  if (typeof value !== 'string') return false;
  if (hasControlChars(value)) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (/^https:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      return parsed.protocol === 'https:' && Boolean(parsed.hostname);
    } catch {
      return false;
    }
  }
  return /^\/(?![/\\])/.test(trimmed);
}

/**
 * Resolves a stored media path (e.g. 'home/hero-golden-duel-motion.webp')
 * into a full URL using VITE_MEDIA_ASSET_BASE_URL, falling back to '/images'.
 */
export function getImageUrl(imagePath, baseUrlOverride) {
  if (!imagePath || typeof imagePath !== 'string') return '';

  const trimmed = imagePath.trim();
  if (!trimmed) return '';

  if (PASSTHROUGH_PREFIXES.some((prefix) => trimmed.startsWith(prefix))) {
    return trimmed;
  }

  const configuredBase =
    typeof baseUrlOverride === 'string'
      ? baseUrlOverride
      : getApiConfig().mediaAssetBaseUrl || '/images';
  const normalizedBase = (configuredBase.trim() || '/images').replace(/\/+$/, '');
  const normalizedPath = trimmed.replace(/^\/+/, '').replace(/^(?:\.\/|images\/)+/, '');

  return `${normalizedBase}/${normalizedPath}`;
}
