/**
 * Dynamically loads an isolated copy of the compact demo JSON snapshot only when demo mode is active.
 */
export async function createInitialPublicState() {
  const mod = await import('./demoPublicState.json', { with: { type: 'json' } });
  return structuredClone(mod.default);
}
