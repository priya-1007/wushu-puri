import { useEffect, useState } from 'react';
import { fetchPublicCollection, isLocalDemoMode } from './apiClient.js';
import { createInitialPublicState } from './publicInitialState.js';
import { normalizeDomainPayload } from './publicPayloadNormalizers.js';

export const PUBLIC_SYNC_TTL_MS = 30000;

let publicStore = createInitialPublicState();
const listeners = new Set();
const loadedDomains = new Set();
const loadedAtByDomain = new Map();
const inflightDomains = new Map();

const notify = () => {
  for (const listener of listeners) listener();
};

export const getPublicStore = () => publicStore;

export const hasPublicDomainLoaded = (domain) => loadedDomains.has(domain);

export const resetPublicStoreForTests = () => {
  publicStore = createInitialPublicState();
  loadedDomains.clear();
  loadedAtByDomain.clear();
  inflightDomains.clear();
};

export function invalidatePublicDomain(domain) {
  loadedDomains.delete(domain);
  loadedAtByDomain.delete(domain);
}

export function invalidatePublicDomains(domains = []) {
  for (const domain of domains) invalidatePublicDomain(domain);
}

export function invalidateAllPublicDomains() {
  loadedDomains.clear();
  loadedAtByDomain.clear();
}

export function applyPublicDomainPayload(domain, payload = {}) {
  if (!payload || typeof payload !== 'object') return;
  publicStore = normalizeDomainPayload(domain, payload, publicStore, loadedDomains);
  loadedDomains.add(domain);
  loadedAtByDomain.set(domain, Date.now());
  notify();
}

const isDomainFresh = (domain) => {
  if (!loadedDomains.has(domain)) return false;
  const loadedAt = loadedAtByDomain.get(domain);
  if (loadedAt === undefined) return true;
  return Date.now() - loadedAt < PUBLIC_SYNC_TTL_MS;
};

export async function syncPublicDomain(domain, { force = false } = {}) {
  if (isLocalDemoMode()) return undefined;
  if (!force && isDomainFresh(domain)) return undefined;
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

export function usePublicStoreVersion() {
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const onChange = () => setVersion((v) => v + 1);
    listeners.add(onChange);
    return () => {
      listeners.delete(onChange);
    };
  }, []);

  return version;
}

export function usePublicDomainSync(domain) {
  const [, setVersion] = useState(0);

  useEffect(() => {
    const onChange = () => setVersion((v) => v + 1);
    listeners.add(onChange);
    syncPublicDomain(domain);
    const revalidate = () => syncPublicDomain(domain);
    window.addEventListener('focus', revalidate);
    document.addEventListener('visibilitychange', revalidate);
    return () => {
      listeners.delete(onChange);
      window.removeEventListener('focus', revalidate);
      document.removeEventListener('visibilitychange', revalidate);
    };
  }, [domain]);
}
