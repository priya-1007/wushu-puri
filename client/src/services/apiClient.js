/**
 * Data source & external capability boundary adapter for visitor-facing reads,
 * local submission persistence, and future backend/storage APIs.
 * Keeps UI and domain services decoupled from provider URLs and transport details.
 */

const readEnv = (key, fallback = '') => {
  try {
    if (typeof import.meta !== 'undefined' && import.meta.env && key in import.meta.env) {
      return import.meta.env[key] || fallback;
    }
  } catch {
    // Fallback cleanly when executed outside Vite bundler (e.g. Node unit tests)
  }
  return fallback;
};

export function getApiConfig() {
  return {
    dataSourceMode: readEnv('VITE_DATA_SOURCE_MODE', 'local'),
    apiBaseUrl: readEnv('VITE_API_BASE_URL', '').replace(/\/+$/, ''),
    mediaAssetBaseUrl: readEnv('VITE_MEDIA_ASSET_BASE_URL', '').replace(/\/+$/, ''),
    appTitle: readEnv('VITE_APP_TITLE', 'Puri District Wushu Association, Odisha'),
  };
}

export const isLocalDemoMode = () => {
  const { dataSourceMode, apiBaseUrl } = getApiConfig();
  return dataSourceMode !== 'api' || !apiBaseUrl;
};

export const DATA_SOURCE_MODE = getApiConfig().dataSourceMode;
export const IS_LOCAL_DEMO_MODE = isLocalDemoMode();
export const DEMO_SUBMISSION_NOTICE = 'Demo mode: this message is not sent anywhere yet.';

const getStorage = () => {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const storage = window.localStorage;
    return typeof storage.getItem === 'function' && typeof storage.setItem === 'function'
      ? storage
      : null;
  } catch {
    return null;
  }
};

/**
 * Reads a persisted JSON array from localStorage safely.
 */
export function readLocalCollection(storageKey) {
  const storage = getStorage();
  if (!storage) return [];
  try {
    const raw = storage.getItem(storageKey);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Appends a visitor submission record to localStorage with an immutable timestamp and ID.
 */
export function appendLocalSubmission(storageKey, payload) {
  const existing = readLocalCollection(storageKey);
  const safePayload = payload && typeof payload === 'object' ? payload : {};
  const record = {
    ...safePayload,
    id: `${storageKey}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    submittedAt: new Date().toISOString(),
  };

  const storage = getStorage();
  if (storage) {
    try {
      storage.setItem(storageKey, JSON.stringify([...existing, record]));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  return record;
}

/**
 * Capability-named adapter for fetching public collections (local dataset or future REST API).
 */
export async function fetchPublicCollection(resourceKey, localFallback = []) {
  const { dataSourceMode, apiBaseUrl } = getApiConfig();
  if (dataSourceMode !== 'api' || !apiBaseUrl) {
    return localFallback;
  }

  const response = await fetch(`${apiBaseUrl}/api/${resourceKey}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch public resource: ${resourceKey}`);
  }
  return response.json();
}

/**
 * Capability-named adapter for visitor form submissions (local demo mode or future REST POST).
 * In local demo mode, personal details are never persisted to browser localStorage.
 */
export async function submitVisitorRecord(storageKey, endpointPath, payload) {
  const { apiBaseUrl } = getApiConfig();
  if (!isLocalDemoMode()) {
    const response = await fetch(`${apiBaseUrl}/api/${endpointPath}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      throw new Error(`Failed to submit record to ${endpointPath}`);
    }
    const data = await response.json();
    return { mode: 'api', data };
  }

  return {
    mode: 'local',
    id: `${storageKey}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    submittedAt: new Date().toISOString(),
  };
}

/**
 * Capability-named adapter stub for media uploads (activated in future Admin CMS phase).
 */
export async function uploadFile(fileRef, folder = 'public') {
  const { apiBaseUrl } = getApiConfig();
  if (!apiBaseUrl) {
    return { ok: false, mode: 'local', folder, fileRef };
  }
  throw new Error('uploadFile adapter requires future Admin API configuration.');
}

/**
 * Capability-named adapter stub for server-side notifications (never expose SMTP secrets client-side).
 */
export async function sendNotification(templateKey, recipient, data = {}) {
  const { apiBaseUrl } = getApiConfig();
  if (!apiBaseUrl) {
    return { queued: false, mode: 'local', templateKey, recipient, data };
  }
  return { queued: true, mode: 'api', templateKey };
}
