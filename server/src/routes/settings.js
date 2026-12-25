import { Router } from 'express';
import { createSettingsController } from '../controllers/settingsController.js';
import { requirePlatformAdmin } from '../middleware/requirePermission.js';
import { defaultSettingsRepo } from '../repositories/settingsRepository.js';

export function createSettingsRouter({ requireAuthSession, settingsRepo = defaultSettingsRepo }) {
  const router = Router();
  const controller = createSettingsController({ settingsRepo });

  router.use(requireAuthSession, requirePlatformAdmin());

  router.get('/', controller.getSettings);
  router.put('/', controller.updateSettings);

  return router;
}
