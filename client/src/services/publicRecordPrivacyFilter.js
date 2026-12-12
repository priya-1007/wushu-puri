/**
 * Section K Privacy and Access Rules filter for public visitor payloads.
 * Personal athlete/coach details remain private unless explicitly approved for public display.
 */

const PRIVATE_ATHLETE_FIELDS = [
  'phoneNumber',
  'emailAddress',
  'dateOfBirth',
  'guardianContactDetails',
  'guardianPhone',
  'guardianEmail',
];

/**
 * Checks whether a record is approved for public visitor display.
 */
export function isPubliclyApproved(record) {
  if (!record || typeof record !== 'object') return false;
  if (record.publicVisibility && record.publicVisibility !== 'Public') return false;
  if (record.consentStatus && record.consentStatus !== 'Approved') return false;
  return true;
}

/**
 * Strips private athlete fields (phone, email, DOB, guardian details) from public payloads.
 */
export function sanitizePublicAthleteRecord(record) {
  if (!record || typeof record !== 'object') return null;
  const sanitized = { ...record };
  for (const field of PRIVATE_ATHLETE_FIELDS) {
    delete sanitized[field];
  }
  return sanitized;
}

/**
 * Strips private coach contact fields unless explicitly authorized for public display.
 */
export function sanitizePublicCoachRecord(coach) {
  if (!coach || typeof coach !== 'object' || coach.showCoachProfile === false) {
    return null;
  }
  const sanitized = { ...coach };
  if (!coach.showContactPhonePublicly) {
    delete sanitized.contactPhone;
  }
  if (!coach.showContactEmailPublicly) {
    delete sanitized.contactEmail;
  }
  return sanitized;
}
