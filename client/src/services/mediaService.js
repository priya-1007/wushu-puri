import { getApiConfig } from './apiClient.js';

const PASSTHROUGH_PREFIXES = [
  'http://',
  'https://',
  'data:',
  'blob:',
  '/assets/',
  '/src/',
  '/@',
  '/images/',
];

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
