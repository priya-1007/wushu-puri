import { validateLinkFieldsRecursive } from '../services/cmsUrlGuards.js';

/**
 * Builds HTTP controllers for reading and saving Website Settings.
 */
export function createSettingsController({ settingsRepo }) {
  return {
    async getSettings(_req, res) {
      const settings = await settingsRepo.findSettings();
      return res.json({ settings: settings || {} });
    },

    async updateSettings(req, res) {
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
      validateLinkFieldsRecursive(allowedUpdates);
      const settings = await settingsRepo.saveSettings(allowedUpdates);
      return res.json({ settings });
    },
  };
}
