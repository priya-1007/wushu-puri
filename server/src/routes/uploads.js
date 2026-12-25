import { Router } from 'express';
import { createUploadsController, PHOTO_SECTION_WORDS } from '../controllers/uploadsController.js';
import { uploadImageAsset } from '../services/mediaStorageService.js';

export { PHOTO_SECTION_WORDS };

export function createUploadsRouter({ requireAuthSession, uploadAssetFn = uploadImageAsset }) {
  const router = Router();
  const controller = createUploadsController({ uploadAssetFn });

  router.use(requireAuthSession);
  router.post('/image', controller.uploadImage);

  return router;
}
