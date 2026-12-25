import demoPublicState from './demoPublicState.json' with { type: 'json' };

/**
 * Loads an isolated copy of the compact demo JSON snapshot for explicit local demo mode and tests.
 */
export const createInitialPublicState = () => structuredClone(demoPublicState);
