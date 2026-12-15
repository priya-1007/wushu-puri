/**
 * Data source & external capability boundary adapter for visitor-facing reads,
 * local demo fallbacks, and future backend/storage APIs.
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

export const isLocalDemoMode = () => getApiConfig().dataSourceMode !== 'api';

export const DATA_SOURCE_MODE = getApiConfig().dataSourceMode;
export const DEMO_SUBMISSION_NOTICE = 'Demo mode: this message is not sent anywhere yet.';

/**
 * Returns the local demo notice when forms are not wired to a backend API, or ''.
 */
export function getSubmissionModeNotice() {
  return isLocalDemoMode() ? DEMO_SUBMISSION_NOTICE : '';
}

/**
 * Capability-named adapter for fetching public collections (local dataset or future REST API).
 */
export async function fetchPublicCollection(resourceKey, localFallback = []) {
  const { dataSourceMode, apiBaseUrl } = getApiConfig();
  if (dataSourceMode !== 'api') {
    return localFallback;
  }

  const base = apiBaseUrl ? `${apiBaseUrl}/api` : '/api';
  const response = await fetch(`${base}/${resourceKey}`);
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
    const base = apiBaseUrl ? `${apiBaseUrl}/api` : '/api';
    const response = await fetch(`${base}/${endpointPath}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = new Error(data.error || `Failed to submit record to ${endpointPath}`);
      error.statusCode = response.status;
      error.fieldErrors = data.errors || null;
      throw error;
    }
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
