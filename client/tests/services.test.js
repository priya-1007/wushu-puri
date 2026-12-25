import assert from 'node:assert/strict';
import test from 'node:test';
import { ACHIEVEMENT_RECORDS } from '../src/data/achievementsData.js';
import { CONTACT_FORM_CONFIG } from '../src/data/contactData.js';
import { DOJO_COACHES, DOJO_TESTIMONIALS } from '../src/data/dojoCoachesAndMediaData.js';
import { EVENT_RECORDS } from '../src/data/eventsData.js';
import { ASK_QUESTION_FORM_CONFIG } from '../src/data/faqsData.js';
import { GALLERY_ALBUMS } from '../src/data/galleryData.js';
import { ANNOUNCEMENTS_NOTICES, NEWS_ARTICLES } from '../src/data/newsData.js';
import { ATHLETE_SPOTLIGHTS } from '../src/data/recognitionsAndSpotlightsData.js';
import {
  calculateMedalStatistics,
  getAchievementWithRelations,
  getPublishedAchievements,
  getPublishedRecognitions,
  getPublishedSpotlights,
} from '../src/services/achievementService.js';
import { setDataSourceModeForTests } from '../src/services/apiClient.js';
import { getContactPageData, submitEnquiry } from '../src/services/contactService.js';
import { resetPublicStoreForTests } from '../src/services/publicApiStore.js';

// Unit tests in services.test.js validate pure client service filtering against bundled fixtures.
resetPublicStoreForTests({ useBundledDemo: true });
import {
  getDojoDetailsByIdOrSlug,
  getDojoTestimonials,
  getPublishedDojos,
} from '../src/services/dojoService.js';
import {
  getCalendarMonthData,
  getEventDetailsById,
  getPastEventsSlides,
  getUpcomingEvents,
  getVisibleEvents,
} from '../src/services/eventService.js';
import { getPublishedFaqs, submitVisitorQuestion } from '../src/services/faqService.js';
import {
  getAlbumWithMedia,
  getFeaturedActionSlides,
  getGalleryMasonryTiles,
  getPublishedAlbums,
  getVideoHighlights,
} from '../src/services/galleryService.js';
import { getActiveNotices, getPublishedNews } from '../src/services/newsService.js';
import { getImageUrl } from '../src/services/mediaService.js';
import {
  isPubliclyApproved,
  sanitizePublicAthleteRecord,
  sanitizePublicCoachRecord,
} from '../src/services/publicRecordPrivacyFilter.js';

const withMockLocalStorage = async (fn) => {
  const store = new Map();
  const prevWindow = globalThis.window;
  globalThis.window = {
    localStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k),
    },
  };
  try {
    await fn(store);
  } finally {
    globalThis.window = prevWindow;
  }
};

test('Section K privacy filter strips athlete PII and hidden coach contacts', () => {
  assert.equal(
    isPubliclyApproved({ publicVisibility: 'Private', consentStatus: 'Approved' }),
    false,
  );
  assert.equal(isPubliclyApproved({ publicVisibility: 'Public', consentStatus: 'Pending' }), false);
  assert.equal(isPubliclyApproved({ publicVisibility: 'Public', consentStatus: 'Approved' }), true);

  // Fail-closed checks for missing / null / unapproved visibility & consent
  assert.equal(isPubliclyApproved({}), false);
  assert.equal(isPubliclyApproved(null), false);
  assert.equal(isPubliclyApproved({ publicVisibility: 'Public' }), false);
  assert.equal(isPubliclyApproved({ consentStatus: 'Approved' }), false);
  assert.equal(
    isPubliclyApproved({ publicVisibility: 'Admin only', consentStatus: 'Not approved' }),
    false,
  );

  const sanitizedAthlete = sanitizePublicAthleteRecord({
    athleteDisplayName: '[Athlete Name]',
    phoneNumber: '9876543210',
    emailAddress: 'private@example.com',
    dateOfBirth: '2008-01-01',
    guardianContactDetails: 'hidden',
    address: 'Private Home Address',
  });
  assert.equal(sanitizedAthlete.athleteDisplayName, '[Athlete Name]');
  assert.equal('phoneNumber' in sanitizedAthlete, false);
  assert.equal('emailAddress' in sanitizedAthlete, false);
  assert.equal('dateOfBirth' in sanitizedAthlete, false);
  assert.equal('guardianContactDetails' in sanitizedAthlete, false);
  assert.equal('address' in sanitizedAthlete, false);

  // Hidden coach profiles & missing showCoachProfile must return null
  assert.equal(
    sanitizePublicCoachRecord({ coachName: 'Coach Hidden', showCoachProfile: false }),
    null,
  );
  assert.equal(sanitizePublicCoachRecord({ coachName: 'Coach Missing Flag' }), null);
  assert.equal(
    sanitizePublicCoachRecord({
      coachName: 'Coach Pending',
      showCoachProfile: true,
      consentStatus: 'Pending',
    }),
    null,
  );

  // Coach contact fields protected against actual DOJO_COACHES schema + alternates
  const hiddenCoach = sanitizePublicCoachRecord({
    coachName: 'Coach A',
    showCoachProfile: true,
    showContactPhonePublicly: false,
    showContactEmailPublicly: false,
    contactPhone: '+91-9999999999',
    contactEmail: 'coach@example.com',
    phone: '9999999999',
    mobileNumber: '9999999999',
    whatsappNumber: '9999999999',
    emailAddress: 'alt@example.com',
    address: 'Street 1',
  });
  assert.equal('contactPhone' in hiddenCoach, false);
  assert.equal('contactEmail' in hiddenCoach, false);
  assert.equal('phone' in hiddenCoach, false);
  assert.equal('mobileNumber' in hiddenCoach, false);
  assert.equal('whatsappNumber' in hiddenCoach, false);
  assert.equal('emailAddress' in hiddenCoach, false);
  assert.equal('address' in hiddenCoach, false);

  // Verify every actual DOJO_COACHES record returned via dojoService keeps contacts stripped
  for (const dojo of getPublishedDojos()) {
    const details = getDojoDetailsByIdOrSlug(dojo.id);
    assert.ok(details.coaches.length >= 1);
    for (const coach of details.coaches) {
      assert.equal('contactPhone' in coach, false);
      assert.equal('contactEmail' in coach, false);
    }
  }
  assert.ok(DOJO_COACHES.every((c) => c.showCoachProfile === true));
});

test('Unapproved achievement and spotlight records never appear in public service results', () => {
  const sampleAch = {
    ...ACHIEVEMENT_RECORDS[0],
    id: 'temp-unapproved-ach',
    publishRecord: true,
    publicVisibility: 'Admin only',
    consentStatus: 'Pending',
  };
  const sampleSpot = {
    ...ATHLETE_SPOTLIGHTS[0],
    id: 'temp-unapproved-spot',
    publishSpotlight: true,
    publicVisibility: 'Public',
    consentStatus: 'Pending',
  };

  ACHIEVEMENT_RECORDS.push(sampleAch);
  ATHLETE_SPOTLIGHTS.push(sampleSpot);
  try {
    assert.equal(
      getPublishedAchievements().some((r) => r.id === 'temp-unapproved-ach'),
      false,
    );
    assert.equal(
      getPublishedSpotlights().items.some((s) => s.id === 'temp-unapproved-spot'),
      false,
    );
  } finally {
    ACHIEVEMENT_RECORDS.pop();
    ATHLETE_SPOTLIGHTS.pop();
  }
});

test('Achievements service auto-calculates medal totals, categories, competitionYear, and empty datasets', () => {
  const stats = calculateMedalStatistics();
  const published = getPublishedAchievements();
  assert.equal(stats.totalMedals, published.length);
  assert.equal(stats.byMedalType.Gold, 4);
  assert.equal(stats.byMedalType.Silver, 3);
  assert.equal(stats.byMedalType.Bronze, 2);
  assert.equal(
    stats.byMedalType.Gold + stats.byMedalType.Silver + stats.byMedalType.Bronze,
    stats.totalMedals,
  );

  // Category-wise and age-category totals
  assert.deepEqual(stats.byLevel, {
    International: 3,
    National: 3,
    State: 2,
    District: 1,
  });
  assert.deepEqual(stats.byAgeCategory, {
    'Sub-Junior': 3,
    Junior: 2,
    Senior: 4,
  });

  // competitionYear derived accurately from competitionDate
  assert.equal(getAchievementWithRelations('ach-intl-2026-taolu').competitionYear, '2026');
  assert.equal(getAchievementWithRelations('ach-intl-2025-sanda').competitionYear, '2025');
  assert.equal(getAchievementWithRelations('ach-state-2024-senior').competitionYear, '2024');
  assert.deepEqual(getPublishedAchievements({ year: '1999' }), []);

  const withRelations = getAchievementWithRelations(published[0].id);
  assert.ok(withRelations.relatedNewsArticle);
  assert.ok(withRelations.relatedEvent);
  assert.ok(getPublishedSpotlights().items.length >= 1);
  assert.ok(getPublishedRecognitions().items.length >= 4);

  // Empty dataset behavior for calculateMedalStatistics()
  const saved = ACHIEVEMENT_RECORDS.splice(0, ACHIEVEMENT_RECORDS.length);
  try {
    const emptyStats = calculateMedalStatistics();
    assert.equal(emptyStats.totalMedals, 0);
    assert.deepEqual(emptyStats.byMedalType, { Gold: 0, Silver: 0, Bronze: 0 });
    assert.deepEqual(emptyStats.byLevel, { International: 0, National: 0, State: 0, District: 0 });
    assert.deepEqual(emptyStats.byAgeCategory, {
      'Sub-Junior': 0,
      Junior: 0,
      Senior: 0,
    });
  } finally {
    ACHIEVEMENT_RECORDS.push(...saved);
  }
});

test('Dojos, News, Events & Gallery services exclude unpublished items and filter upcoming/past events', () => {
  const dojos = getPublishedDojos();
  assert.ok(dojos.length >= 4);
  const dojoDetails = getDojoDetailsByIdOrSlug(dojos[0].slug);
  assert.ok(dojoDetails.coaches.length >= 1);

  assert.ok(getPublishedNews().length >= 3);
  assert.ok(getActiveNotices().length >= 1);

  const upcoming = getUpcomingEvents();
  assert.ok(upcoming.every((ev) => ev.timeframe === 'upcoming' && ev.eventStatus !== 'Draft'));
  assert.ok(getEventDetailsById(upcoming[0].id));
  assert.ok(getCalendarMonthData(2026, 2).days.length >= 28);

  const { allPastEvents } = getPastEventsSlides();
  assert.ok(allPastEvents.length >= 1);
  assert.ok(allPastEvents.every((ev) => ev.timeframe === 'past' && ev.eventStatus !== 'Draft'));
  assert.equal(getVisibleEvents({ timeframe: 'Draft' }).length, 0);

  const albums = getPublishedAlbums('all');
  assert.equal(albums.length, 4);
  const compAlbum = getAlbumWithMedia('competitions');
  assert.ok(compAlbum.photos.length >= 5);
  assert.ok(compAlbum.relatedEvent);
  assert.ok(getVideoHighlights().length === 6);
  assert.equal(getFeaturedActionSlides().length, 4);
  assert.equal(getGalleryMasonryTiles('all').length, 6);
  assert.equal(getGalleryMasonryTiles('competitions').length, 2);

  // Verify unpublished news, notices, albums, draft events, and unapproved testimonials are excluded
  NEWS_ARTICLES.push({ ...NEWS_ARTICLES[0], id: 'temp-draft-news', publishArticle: false });
  ANNOUNCEMENTS_NOTICES.push({
    ...ANNOUNCEMENTS_NOTICES[0],
    id: 'temp-hidden-notice',
    publishNotice: false,
  });
  GALLERY_ALBUMS.push({ ...GALLERY_ALBUMS[0], id: 'temp-hidden-album', publishAlbum: false });
  DOJO_TESTIMONIALS.push({
    ...DOJO_TESTIMONIALS[0],
    id: 'temp-unapproved-testi',
    approvedForPublication: false,
  });
  EVENT_RECORDS.push({ ...EVENT_RECORDS[0], id: 'temp-draft-event', eventStatus: 'Draft' });
  try {
    assert.equal(
      getPublishedNews().some((n) => n.id === 'temp-draft-news'),
      false,
    );
    assert.equal(
      getActiveNotices().some((n) => n.id === 'temp-hidden-notice'),
      false,
    );
    assert.equal(
      getPublishedAlbums('all').some((a) => a.id === 'temp-hidden-album'),
      false,
    );
    assert.equal(
      getDojoTestimonials().some((t) => t.id === 'temp-unapproved-testi'),
      false,
    );
    assert.equal(
      getUpcomingEvents().some((e) => e.id === 'temp-draft-event'),
      false,
    );
  } finally {
    NEWS_ARTICLES.pop();
    ANNOUNCEMENTS_NOTICES.pop();
    GALLERY_ALBUMS.pop();
    DOJO_TESTIMONIALS.pop();
    EVENT_RECORDS.pop();
  }
});

test('Contact Enquiry & FAQ Question validation handles errors, disabled forms, and honest local demo mode without storing PII', async () => {
  const contactData = getContactPageData();
  assert.ok(contactData.contacts.length >= 2);

  // Invalid fields: missing name, empty/short message, missing consent, invalid phone
  const missingFields = await submitEnquiry({
    visitorName: '  ',
    visitorEmail: 'valid@example.com',
    visitorPhone: '',
    enquiryTopic: '',
    message: '   ',
    privacyConsentProvided: false,
  });
  assert.equal(missingFields.ok, false);
  assert.ok(missingFields.errors.visitorName);
  assert.ok(missingFields.errors.enquiryTopic);
  assert.ok(missingFields.errors.message);
  assert.ok(missingFields.errors.privacyConsentProvided);

  const phone11Err = await submitEnquiry({
    visitorName: 'Visitor',
    visitorEmail: 'valid@example.com',
    visitorPhone: '98765432101',
    enquiryTopic: 'General Enquiry',
    message: 'Interested in Wushu evening training session.',
    privacyConsentProvided: true,
  });
  assert.equal(phone11Err.ok, false);
  assert.ok(phone11Err.errors.visitorPhone);

  const phoneAlphaErr = await submitEnquiry({
    visitorName: 'Visitor',
    visitorEmail: 'valid@example.com',
    visitorPhone: '98765abcde',
    enquiryTopic: 'General Enquiry',
    message: 'Interested in Wushu evening training session.',
    privacyConsentProvided: true,
  });
  assert.equal(phoneAlphaErr.ok, false);
  assert.ok(phoneAlphaErr.errors.visitorPhone);

  assert.equal(getPublishedFaqs().length, 6);
  const badFaq = await submitVisitorQuestion({
    visitorName: '',
    visitorEmail: 'bad..email@domain.c',
    questionText: '',
    consentAccepted: false,
  });
  assert.equal(badFaq.ok, false);
  assert.ok(badFaq.errors.visitorName);
  assert.ok(badFaq.errors.visitorEmail);
  assert.ok(badFaq.errors.questionText);
  assert.ok(badFaq.errors.consentAccepted);

  // Disabled-form cases
  const origContactEnabled = contactData.formConfig.formEnabled;
  const origFaqEnabled = ASK_QUESTION_FORM_CONFIG.formEnabled;
  setDataSourceModeForTests('local');
  CONTACT_FORM_CONFIG.formEnabled = false;
  ASK_QUESTION_FORM_CONFIG.formEnabled = false;
  try {
    const disabledEnquiry = await submitEnquiry({
      visitorName: 'Visitor',
      visitorEmail: 'valid@example.com',
      visitorPhone: '9876543210',
      enquiryTopic: 'General Enquiry',
      message: 'Valid enquiry message when form is closed.',
      privacyConsentProvided: true,
    });
    assert.equal(disabledEnquiry.ok, false);
    assert.ok(disabledEnquiry.errors.form);

    const disabledFaq = await submitVisitorQuestion({
      visitorName: 'Parent',
      visitorEmail: 'parent@example.com',
      questionText: 'Question when form is disabled?',
      consentAccepted: true,
    });
    assert.equal(disabledFaq.ok, false);
    assert.ok(disabledFaq.errors.form);
  } finally {
    CONTACT_FORM_CONFIG.formEnabled = origContactEnabled;
    ASK_QUESTION_FORM_CONFIG.formEnabled = origFaqEnabled;
    setDataSourceModeForTests(null);
  }

  // Verify local demo mode shows honest notice and NEVER persists visitor PII in localStorage
  setDataSourceModeForTests('local');
  try {
    await withMockLocalStorage(async (store) => {
      const validEnquiry = await submitEnquiry({
        visitorName: 'Visitor',
        visitorEmail: 'valid@example.com',
        visitorPhone: '9876543210',
        enquiryTopic: 'Training Information',
        preferredContactMethod: 'Email',
        message: 'Interested in Wushu evening training session at Puri Sadar.',
        privacyConsentProvided: true,
      });
      assert.equal(validEnquiry.ok, true);
      assert.equal(validEnquiry.mode, 'local');
      assert.match(validEnquiry.message, /Demo mode: this message is not sent anywhere yet/i);
      assert.equal(store.size, 0);

      const validFaq = await submitVisitorQuestion({
        visitorName: 'Parent',
        visitorEmail: 'parent@example.com',
        questionTopic: 'Admissions & Training',
        questionText: 'What age can children start Wushu training?',
        consentAccepted: true,
      });
      assert.equal(validFaq.ok, true);
      assert.equal(validFaq.mode, 'local');
      assert.match(validFaq.message, /Demo mode: this message is not sent anywhere yet/i);
      assert.equal(store.size, 0);
    });
  } finally {
    setDataSourceModeForTests(null);
  }
});

test('mediaService.getImageUrl resolves relative paths with base URL fallback and passthrough prefixes', () => {
  assert.equal(getImageUrl(''), '');
  assert.equal(getImageUrl(null), '');
  assert.equal(
    getImageUrl('home/hero-golden-duel-motion.webp'),
    '/images/home/hero-golden-duel-motion.webp',
  );
  assert.equal(
    getImageUrl('home/hero-golden-duel-motion.webp', 'https://cdn.example.com/media/'),
    'https://cdn.example.com/media/home/hero-golden-duel-motion.webp',
  );
  assert.equal(getImageUrl('/assets/emblem-logo-123.png'), '/assets/emblem-logo-123.png');
  assert.equal(getImageUrl('data:image/png;base64,abc'), 'data:image/png;base64,abc');
});
