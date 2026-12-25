import { parsePhotoMultipartRequest } from '../middleware/uploadMultipart.js';

export const PHOTO_SECTION_WORDS = new Set([
  'home',
  'brochure',
  'navbar_logo',
  'testimonials',
  'partners',
  'members',
  'dojos',
  'dojo_gallery',
  'achievements',
  'recognitions',
  'spotlights',
  'albums',
  'gallery_photos',
  'news',
  'announcements',
  'events',
]);

const ONE_PHOTO_SECTIONS = new Set(['home', 'brochure', 'navbar_logo']);

const canUploadAnyPhotoSection = (user) => {
  if (!user || user.isActive === false) return false;
  if (user.isPlatformAdmin) return true;
  return (user.permissions || []).some((code) => {
    const [word, action] = String(code).split('.');
    if (!PHOTO_SECTION_WORDS.has(word)) return false;
    return ONE_PHOTO_SECTIONS.has(word)
      ? action === 'edit'
      : action === 'create' || action === 'edit';
  });
};

const canUploadForSection = (user, section) => {
  if (!user || user.isActive === false) return false;
  if (user.isPlatformAdmin) return true;
  if (!PHOTO_SECTION_WORDS.has(section)) return false;
  const perms = user.permissions || [];
  if (ONE_PHOTO_SECTIONS.has(section)) {
    return perms.includes(`${section}.edit`);
  }
  return perms.includes(`${section}.create`) || perms.includes(`${section}.edit`);
};

/**
 * Builds the HTTP controller for permission-checked Cloudinary photo uploads.
 */
export function createUploadsController({ uploadAssetFn }) {
  return {
    async uploadImage(req, res) {
      if (!canUploadAnyPhotoSection(req.adminUser)) {
        return res.status(403).json({
          error: 'You must hold create or edit permission for a photo-enabled section.',
        });
      }
      const input = await parsePhotoMultipartRequest(req);
      if (!PHOTO_SECTION_WORDS.has(input.section)) {
        return res.status(400).json({
          error: 'Upload section must identify a valid photo-enabled CMS module.',
        });
      }
      if (!canUploadForSection(req.adminUser, input.section)) {
        return res.status(403).json({
          error: `You do not have permission to upload photos for "${input.section}".`,
        });
      }
      const uploaded = await uploadAssetFn({
        buffer: input.buffer,
        mimeType: input.mimeType,
        originalFilename: input.originalFilename,
        preset: input.preset,
        folder: input.section,
      });
      return res.status(201).json(uploaded);
    },
  };
}
