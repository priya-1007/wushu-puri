/**
 * Section K Privacy and Access Rules filter for public visitor payloads.
 * Personal athlete/coach details remain private by default unless explicitly authorized.
 */

const PRIVATE_ATHLETE_FIELDS = [
  'phoneNumber',
  'phone',
  'mobileNumber',
  'emailAddress',
  'email',
  'dateOfBirth',
  'dob',
  'address',
  'athleteAddress',
  'homeAddress',
  'guardianContactDetails',
  'guardianPhone',
  'guardianEmail',
  'guardianName',
];

const COACH_PHONE_FIELDS = [
  'contactPhone',
  'phoneNumber',
  'phone',
  'mobileNumber',
  'whatsappNumber',
];

const COACH_EMAIL_FIELDS = ['contactEmail', 'emailAddress', 'email'];

const COACH_PRIVATE_FIELDS = ['address', 'homeAddress', 'dateOfBirth', 'dob'];

/**
 * Checks whether an athlete/personal record is approved for public visitor display.
 * Fails closed if publicVisibility or consentStatus is missing or unapproved.
 */
export function isPubliclyApproved(record) {
  if (!record || typeof record !== 'object' || Array.isArray(record)) return false;
  return record.publicVisibility === 'Public' && record.consentStatus === 'Approved';
}

/**
 * Strips private athlete fields (phone, email, DOB, address, guardian details) from public payloads.
 */
export function sanitizePublicAthleteRecord(record) {
  if (!record || typeof record !== 'object' || Array.isArray(record)) return null;
  const sanitized = { ...record };
  for (const field of PRIVATE_ATHLETE_FIELDS) {
    delete sanitized[field];
  }
  return sanitized;
}

/**
 * Sanitizes coach profiles (Section C): requires showCoachProfile === true, enforces optional
 * visibility/consent flags if present on the record, and removes private contact fields by default.
 */
export function sanitizePublicCoachRecord(coach) {
  if (
    !coach ||
    typeof coach !== 'object' ||
    Array.isArray(coach) ||
    coach.showCoachProfile !== true
  ) {
    return null;
  }
  if ('publicVisibility' in coach && coach.publicVisibility !== 'Public') {
    return null;
  }
  if ('consentStatus' in coach && coach.consentStatus !== 'Approved') {
    return null;
  }

  const sanitized = { ...coach };
  if (coach.showContactPhonePublicly !== true) {
    for (const field of COACH_PHONE_FIELDS) {
      delete sanitized[field];
    }
  }
  if (coach.showContactEmailPublicly !== true) {
    for (const field of COACH_EMAIL_FIELDS) {
      delete sanitized[field];
    }
  }
  for (const field of COACH_PRIVATE_FIELDS) {
    delete sanitized[field];
  }
  return sanitized;
}
