/**
 * Data source boundary adapter for visitor-facing reads and local submission persistence.
 * Keeps UI and domain services decoupled so a REST/CMS API can replace local mode later.
 */
export const DATA_SOURCE_MODE = 'local';

const hasStorage = () => typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';

/**
 * Reads a persisted JSON array from localStorage safely.
 */
export function readLocalCollection(storageKey) {
  if (!hasStorage()) return [];
  try {
    const raw = window.localStorage.getItem(storageKey);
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
  const record = {
    id: `${storageKey}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    submittedAt: new Date().toISOString(),
    ...payload,
  };

  if (hasStorage()) {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify([...existing, record]));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  return record;
}
