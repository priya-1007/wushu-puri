import { useEffect, useState } from 'react';
import { fetchPublicCollection, isLocalDemoMode } from './apiClient.js';
import { createInitialPublicState } from './publicInitialState.js';
import { normalizeDomainPayload } from './publicPayloadNormalizers.js';

let publicStore = createInitialPublicState();
const listeners = new Set();
const loadedDomains = new Set();
const inflightDomains = new Map();

const notify = () => {
  for (const listener of listeners) listener();
};

export const getPublicStore = () => publicStore;

export const resetPublicStoreForTests = () => {
  publicStore = createInitialPublicState();
  loadedDomains.clear();
  inflightDomains.clear();
};

export function applyPublicDomainPayload(domain, payload = {}) {
  if (!payload || typeof payload !== 'object') return;
  publicStore = normalizeDomainPayload(domain, payload, publicStore, loadedDomains);
  loadedDomains.add(domain);
  notify();
}

export async function syncPublicDomain(domain) {
  if (isLocalDemoMode() || loadedDomains.has(domain)) return;
  if (inflightDomains.has(domain)) return inflightDomains.get(domain);

  const promise = fetchPublicCollection(`public/${domain}`, null)
    .then((payload) => {
      if (payload) applyPublicDomainPayload(domain, payload);
    })
    .catch(() => {
      // Keep graceful local defaults visible when API is temporarily unreachable.
    })
    .finally(() => {
      inflightDomains.delete(domain);
    });

  inflightDomains.set(domain, promise);
  return promise;
}

export function usePublicDomainSync(domain) {
  const [, setVersion] = useState(0);

  useEffect(() => {
    const onChange = () => setVersion((v) => v + 1);
    listeners.add(onChange);
    syncPublicDomain(domain);
    return () => {
      listeners.delete(onChange);
    };
  }, [domain]);
}
