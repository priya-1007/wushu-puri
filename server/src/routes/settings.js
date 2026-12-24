import { Router } from 'express';
import { requirePlatformAdmin } from '../middleware/requirePermission.js';
import { WebsiteSettingsModel } from '../models/WebsiteSettingsModel.js';

const defaultSettingsRepo = {
  findSettings: () => WebsiteSettingsModel.findOne({ settingsKey: 'default' }).lean(),
  saveSettings: (updates) =>
    WebsiteSettingsModel.findOneAndUpdate(
      { settingsKey: 'default' },
      { $set: { ...updates, settingsKey: 'default' } },
      { upsert: true, returnDocument: 'after', runValidators: true },
    ).lean(),
};

export function createSettingsRouter({ requireAuthSession, settingsRepo = defaultSettingsRepo }) {
  const router = Router();
  router.use(requireAuthSession, requirePlatformAdmin());

  router.get('/', async (_req, res, next) => {
    try {
      const settings = await settingsRepo.findSettings();
      return res.json({ settings: settings || {} });
    } catch (err) {
      return next(err);
    }
  });

  router.put('/', async (req, res, next) => {
    try {
      const body = req.body || {};
      const allowedUpdates = {};
      for (const field of [
        'themeColors',
        'typography',
        'faviconUrl',
        'layoutMode',
        'homepageSections',
        'contactOptions',
        'formSettings',
      ]) {
        if (body[field] !== undefined) allowedUpdates[field] = body[field];
      }
      const settings = await settingsRepo.saveSettings(allowedUpdates);
      return res.json({ settings });
    } catch (err) {
      return next(err);
    }
  });

  return router;
}
