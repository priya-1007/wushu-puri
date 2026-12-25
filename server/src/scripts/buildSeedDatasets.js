import { buildSeedManyCollections } from './buildSeedManyCollections.js';
import { buildSeedOneAndSettings } from './buildSeedOneAndSettings.js';

/**
 * Builds deduplicated, CMS-compliant seed datasets from server/src/seed/data modules.
 */
export function buildSeedDatasets() {
  return {
    ...buildSeedOneAndSettings(),
    ...buildSeedManyCollections(),
  };
}
