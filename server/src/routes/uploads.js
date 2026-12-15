import { Router } from 'express';
import { parsePhotoMultipartRequest } from '../middleware/uploadMultipart.js';
import { uploadImageAsset } from '../services/mediaStorageService.js';

const canUploadMedia = (user) => {
  if (!user || user.isActive === false) return false;
  if (user.isPlatformAdmin) return true;
  return (user.permissions || []).some(
    (code) => code.endsWith('.create') || code.endsWith('.edit'),
  );
};

export function createUploadsRouter({ requireAuthSession, uploadAssetFn = uploadImageAsset }) {
  const router = Router();
  router.use(requireAuthSession);

  router.post('/image', async (req, res, next) => {
    try {
      if (!canUploadMedia(req.adminUser)) {
        return res
          .status(403)
          .json({ error: 'You must hold create or edit permission to upload photos.' });
      }
      const input = await parsePhotoMultipartRequest(req);
      const uploaded = await uploadAssetFn(input);
      return res.status(201).json(uploaded);
    } catch (err) {
      return next(err);
    }
  });

  return router;
}
