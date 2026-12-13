/**
 * Shared visitor form input validation helpers (Section K).
 */

/**
 * Validates an email address with strict whitespace and consecutive-dot checks.
 */
export function isValidEmailAddress(email) {
  const trimmed = String(email || '').trim();
  if (!trimmed || trimmed.includes('..') || /\s/.test(trimmed)) return false;
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(trimmed);
}
