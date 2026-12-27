import crypto from 'node:crypto';
import { parseEnvConfig } from '../config/env.js';

export const ALLOWED_IMAGE_MIME_TYPES = Object.freeze(['image/webp', 'image/jpeg', 'image/png']);

export const MAX_STANDARD_IMAGE_BYTES = 5 * 1024 * 1024;
export const MAX_EMBLEM_IMAGE_BYTES = 2 * 1024 * 1024;

export const IMAGE_PRESETS = Object.freeze({
  hero: {
    width: 1600,
    maxBytes: MAX_STANDARD_IMAGE_BYTES,
    transformation: 'c_limit,w_1600,f_webp,q_auto:good',
  },
  card: {
    width: 800,
    maxBytes: MAX_STANDARD_IMAGE_BYTES,
    transformation: 'c_limit,w_800,f_webp,q_auto:good',
  },
  portrait: {
    width: 512,
    maxBytes: MAX_STANDARD_IMAGE_BYTES,
    transformation: 'c_limit,w_512,f_webp,q_auto:good',
  },
  emblem: {
    width: 192,
    height: 192,
    maxBytes: MAX_EMBLEM_IMAGE_BYTES,
    transformation: 'c_limit,w_192,h_192,f_webp,q_auto:good',
  },
});

export class MediaValidationError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.name = 'MediaValidationError';
    this.statusCode = statusCode;
  }
}

/**
 * Validates photo upload MIME type, byte size, and preset before hitting Cloudinary.
 */
export function validateImageUploadInput({ buffer, mimeType, preset = 'card' }) {
  const presetConfig = IMAGE_PRESETS[preset];
  if (!presetConfig) {
    throw new MediaValidationError(
      `Unsupported upload preset "${preset}". Use hero, card, portrait, or emblem.`,
      400,
    );
  }
  if (!ALLOWED_IMAGE_MIME_TYPES.includes(mimeType)) {
    throw new MediaValidationError(
      'Unsupported file format. Only WebP, JPEG, and PNG photos are accepted.',
      400,
    );
  }
  if (!Buffer.isBuffer(buffer) || buffer.byteLength === 0) {
    throw new MediaValidationError('Uploaded image file is empty.', 400);
  }
  if (buffer.byteLength > presetConfig.maxBytes) {
    const maxMb = Math.round(presetConfig.maxBytes / (1024 * 1024));
    throw new MediaValidationError(`Image exceeds maximum upload size of ${maxMb} MB.`, 400);
  }
  return presetConfig;
}

export function buildCloudinarySignature(params, apiSecret) {
  const serialized = Object.entries(params)
    .filter(([, value]) => value !== undefined && value !== '')
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join('&');
  return crypto.createHash('sha1').update(`${serialized}${apiSecret}`).digest('hex');
}

export function buildOptimizedDeliveryUrl({ cloudName, publicId, transformation, version }) {
  const versionSegment = version ? `v${version}/` : '';
  return `https://res.cloudinary.com/${cloudName}/image/upload/${transformation}/${versionSegment}${publicId}.webp`;
}

/**
 * Uploads a validated photo to Cloudinary with WebP resizing preset metadata.
 */
export async function uploadImageAsset(
  { buffer, mimeType, originalFilename = 'upload', folder = '', preset = 'card' },
  {
    cloudinaryConfig = parseEnvConfig().cloudinary,
    fetchFn = fetch,
    timestampFn = () => Math.floor(Date.now() / 1000),
  } = {},
) {
  const presetConfig = validateImageUploadInput({ buffer, mimeType, preset });

  if (!cloudinaryConfig?.cloudName || !cloudinaryConfig?.apiKey || !cloudinaryConfig?.apiSecret) {
    throw new MediaValidationError(
      'Cloudinary credentials are not configured in server/.env.',
      503,
    );
  }

  const targetFolder = [cloudinaryConfig.uploadFolder || 'wushu-puri', folder]
    .filter(Boolean)
    .join('/')
    .replace(/\/+/g, '/');

  const timestamp = String(timestampFn());
  const signedParams = {
    eager: presetConfig.transformation,
    folder: targetFolder,
    timestamp,
  };
  const signature = buildCloudinarySignature(signedParams, cloudinaryConfig.apiSecret);

  const form = new FormData();
  form.append('file', new Blob([buffer], { type: mimeType }), originalFilename);
  form.append('api_key', cloudinaryConfig.apiKey);
  form.append('timestamp', timestamp);
  form.append('folder', targetFolder);
  form.append('eager', presetConfig.transformation);
  form.append('signature', signature);

  const endpoint = `https://api.cloudinary.com/v1_1/${cloudinaryConfig.cloudName}/image/upload`;
  const response = await fetchFn(endpoint, {
    method: 'POST',
    body: form,
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) {
    throw new MediaValidationError('Image upload failed at storage provider.', 502);
  }

  const payload = await response.json();
  const url =
    payload.eager?.[0]?.secure_url ||
    buildOptimizedDeliveryUrl({
      cloudName: cloudinaryConfig.cloudName,
      publicId: payload.public_id,
      transformation: presetConfig.transformation,
      version: payload.version,
    });

  return {
    url,
    publicId: payload.public_id,
    width: payload.eager?.[0]?.width || payload.width || presetConfig.width,
    height: payload.eager?.[0]?.height || payload.height || presetConfig.height || null,
    bytes: payload.eager?.[0]?.bytes || payload.bytes || buffer.byteLength,
    format: 'webp',
  };
}
