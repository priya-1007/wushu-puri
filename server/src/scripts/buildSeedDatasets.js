import { buildSeedManyCollections } from './buildSeedManyCollections.js';
import { buildSeedOneAndSettings } from './buildSeedOneAndSettings.js';

/**
 * Builds deduplicated, CMS-compliant seed datasets from the Phase 1 client/src/data modules.
 */
export function buildSeedDatasets() {
  return {
    ...buildSeedOneAndSettings(),
    ...buildSeedManyCollections(),
  };
}
