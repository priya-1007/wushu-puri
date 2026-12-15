/**
 * Strict Phase 2 permission registry derived exclusively from docs/requirements/PERMISSIONS_PURI.docx
 * and Part E access screens (users, roles). Platform Admin settings are governed solely by
 * AdminUser.isPlatformAdmin and are intentionally excluded from assignable Role.permissions.
 */
const ONE_ACTIONS = Object.freeze(['view', 'edit']);
const MANY_ACTIONS = Object.freeze(['view', 'create', 'edit', 'hide', 'delete']);
const INBOX_ACTIONS = Object.freeze(['view', 'delete']);

export const ONE_WORDS = Object.freeze([
  'home',
  'brochure',
  'achievement_medal_stats',
  'event_calendar',
  'association_address',
  'location',
  'send_enquiry',
  'question_form',
  'navbar',
  'navbar_logo',
  'footer',
]);

export const MANY_WORDS = Object.freeze([
  'live_updates',
  'testimonials',
  'partners',
  'members',
  'dojos',
  'dojo_gallery',
  'dojo_testimonials',
  'achievements',
  'recognitions',
  'spotlights',
  'news',
  'announcements',
  'events',
  'subevents',
  'albums',
  'gallery_photos',
  'faqs',
]);

export const INBOX_WORDS = Object.freeze(['enquiries', 'questions']);

export const PERMISSION_SCREEN_SPECS = Object.freeze([
  ...ONE_WORDS.map((word) => ({ word, category: 'One', actions: ONE_ACTIONS })),
  ...MANY_WORDS.map((word) => ({ word, category: 'Many', actions: MANY_ACTIONS })),
  ...INBOX_WORDS.map((word) => ({ word, category: 'Sent by visitors', actions: INBOX_ACTIONS })),
  {
    word: 'users',
    category: 'Account',
    actions: Object.freeze(['view', 'create', 'edit', 'hide', 'delete']),
  },
  {
    word: 'roles',
    category: 'Account',
    actions: Object.freeze(['view', 'create', 'edit', 'delete']),
  },
]);

export const ALL_PERMISSION_CODES = Object.freeze(
  PERMISSION_SCREEN_SPECS.flatMap(({ word, actions }) =>
    actions.map((action) => `${word}.${action}`),
  ),
);

export const PERMISSION_CODE_SET = new Set(ALL_PERMISSION_CODES);

export const isValidPermissionCode = (code) =>
  typeof code === 'string' && PERMISSION_CODE_SET.has(code);

export const normalizePermissionsList = (permissions = []) => {
  const unique = [];
  const seen = new Set();
  for (const raw of permissions) {
    if (typeof raw !== 'string') continue;
    const normalized = raw.trim().toLowerCase();
    if (normalized && !seen.has(normalized)) {
      seen.add(normalized);
      unique.push(normalized);
    }
  }
  return unique;
};
