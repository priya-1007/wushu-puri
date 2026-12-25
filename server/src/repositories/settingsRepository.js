import { WebsiteSettingsModel } from '../models/WebsiteSettingsModel.js';

/**
 * MongoDB repository for global Website Settings (Platform Admin only).
 */
export const defaultSettingsRepo = {
  findSettings: () => WebsiteSettingsModel.findOne({ settingsKey: 'default' }).lean(),
  saveSettings: (updates) =>
    WebsiteSettingsModel.findOneAndUpdate(
      { settingsKey: 'default' },
      { $set: { ...updates, settingsKey: 'default' } },
      { upsert: true, returnDocument: 'after', runValidators: true },
    ).lean(),
};
