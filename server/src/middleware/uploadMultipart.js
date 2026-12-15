import { Readable } from 'node:stream';
import { MediaValidationError } from '../services/mediaStorageService.js';

const MAX_MULTIPART_BYTES = 5.5 * 1024 * 1024;

/**
 * Parses a multipart/form-data photo upload with a hard byte ceiling to avoid OOM abuse.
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

  const webReq = new Request('http://localhost/upload', {
    method: 'POST',
    headers: { 'content-type': contentType },
    body: Readable.toWeb(req),
    duplex: 'half',
  });

  const formData = await webReq.formData();
  const file = formData.get('file');
  if (!file || typeof file.arrayBuffer !== 'function') {
    throw new MediaValidationError('No image file field named "file" was uploaded.', 400);
  }

  const arrayBuffer = await file.arrayBuffer();
  if (arrayBuffer.byteLength > MAX_MULTIPART_BYTES) {
    throw new MediaValidationError('Image exceeds maximum upload size of 5 MB.', 400);
  }

  return {
    buffer: Buffer.from(arrayBuffer),
    mimeType: String(file.type || '').toLowerCase(),
    originalFilename: String(file.name || 'photo.webp'),
    preset: String(formData.get('preset') || 'card').trim(),
    folder: String(formData.get('folder') || '').trim(),
  };
}
