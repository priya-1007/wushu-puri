import { Router } from 'express';
import { createUploadsController } from '../controllers/uploadsController.js';
import { createIpRateLimiter } from '../middleware/rateLimiter.js';
import { uploadImageAsset } from '../services/mediaStorageService.js';

export function createUploadsRouter({
  requireAuthSession,
  uploadAssetFn = uploadImageAsset,
  uploadLimiter = createIpRateLimiter({
    maxRequests: 30,
    windowMs: 15 * 60 * 1000,
    keyFn: (req) => req.adminUser?.id || String(req.ip || req.socket?.remoteAddress || 'unknown'),
    errorMessage: 'Too many photo uploads. Please try again later.',
  }),
}) {
  const router = Router();
  const controller = createUploadsController({ uploadAssetFn });

  router.use(requireAuthSession);
  router.post('/image', ...(uploadLimiter ? [uploadLimiter] : []), controller.uploadImage);

  return router;
}
