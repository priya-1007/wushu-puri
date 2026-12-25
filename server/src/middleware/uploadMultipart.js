import { MediaValidationError } from '../services/mediaStorageService.js';

const MAX_STANDARD_FILE_BYTES = 5 * 1024 * 1024;
const MAX_EMBLEM_FILE_BYTES = 2 * 1024 * 1024;
const MAX_MULTIPART_BYTES = 5.5 * 1024 * 1024;

/**
 * Verifies actual image file signature bytes (RIFF/WEBP, JPEG SOI, PNG header) rather than trusting MIME headers.
 */
export function detectImageMimeFromBytes(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.byteLength < 12) return null;

  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return 'image/jpeg';
  }
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return 'image/png';
  }
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'image/webp';
  }

  return null;
}

/**
 * Parses a multipart/form-data photo upload with a real streaming byte cap and magic-byte validation.
 */
export async function parsePhotoMultipartRequest(req) {
  const contentType = String(req.headers['content-type'] || '');
  if (!contentType.toLowerCase().includes('multipart/form-data')) {
    throw new MediaValidationError('Request must be multipart/form-data.', 400);
  }

  const contentLength = Number.parseInt(String(req.headers['content-length'] || '0'), 10);
  if (contentLength > MAX_MULTIPART_BYTES) {
    throw new MediaValidationError('Image exceeds maximum upload size of 5 MB.', 400);
  }

  const bodyBuffer = await new Promise((resolve, reject) => {
    const chunks = [];
    let received = 0;
    let settled = false;

    const cleanup = () => {
      req.off('data', onData);
      req.off('end', onEnd);
      req.off('error', onError);
    };

    const fail = (err) => {
      if (settled) return;
      settled = true;
      cleanup();
      req.resume();
      reject(err);
    };

    const onData = (chunk) => {
      received += chunk.byteLength;
      if (received > MAX_MULTIPART_BYTES) {
        fail(new MediaValidationError('Image exceeds maximum upload size of 5 MB.', 400));
        return;
      }
      chunks.push(chunk);
    };

    const onEnd = () => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(Buffer.concat(chunks, received));
    };

    const onError = (err) => {
      fail(new MediaValidationError(err?.message || 'Upload stream interrupted.', 400));
    };

    req.on('data', onData);
    req.on('end', onEnd);
    req.on('error', onError);
  });

  let formData;
  try {
    formData = await new Response(bodyBuffer, {
      headers: { 'content-type': contentType },
    }).formData();
  } catch (err) {
    throw new MediaValidationError(err?.message || 'Malformed multipart upload payload.', 400);
  }

  const file = formData.get('file');
  if (!file || typeof file.arrayBuffer !== 'function') {
    throw new MediaValidationError('No image file field named "file" was uploaded.', 400);
  }

  const preset = String(formData.get('preset') || 'card').trim();
  const maxFileBytes = preset === 'emblem' ? MAX_EMBLEM_FILE_BYTES : MAX_STANDARD_FILE_BYTES;
  const arrayBuffer = await file.arrayBuffer();
  if (arrayBuffer.byteLength > maxFileBytes) {
    const maxMb = Math.round(maxFileBytes / (1024 * 1024));
    throw new MediaValidationError(`Image exceeds maximum upload size of ${maxMb} MB.`, 400);
  }

  const buffer = Buffer.from(arrayBuffer);
  const detectedMime = detectImageMimeFromBytes(buffer);
  if (!detectedMime) {
    throw new MediaValidationError(
      'Invalid image file signature. Only real WebP, JPEG, and PNG files are accepted.',
      400,
    );
  }

  return {
    buffer,
    mimeType: detectedMime,
    originalFilename: String(file.name || 'photo.webp'),
    preset,
    section: String(formData.get('section') || '')
      .trim()
      .toLowerCase(),
  };
}
