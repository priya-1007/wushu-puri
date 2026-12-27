import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import { createApp } from '../src/app.js';
import {
  buildCloudinarySignature,
  MAX_EMBLEM_IMAGE_BYTES,
  MAX_STANDARD_IMAGE_BYTES,
  MediaValidationError,
  uploadImageAsset,
  validateImageUploadInput,
} from '../src/services/mediaStorageService.js';
import { AchievementModel, SpotlightModel } from '../src/models/ContentManyModels.js';
import {
  computeEventTimeframe,
  createPublicContentService,
} from '../src/services/publicContentService.js';
import {
  calculateDojoDirectoryStats,
  calculateMedalStatistics,
  filterConsentedAthleteRecords,
  sanitizePublicDojos,
  sanitizePublicMembers,
} from '../src/services/publicRecordPrivacyFilter.js';

const startServerWithMockPublicData = async (publicContentService) => {
  const app = createApp({ clientUrl: 'http://localhost:5173', publicContentService });
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  return {
    baseUrl: `http://127.0.0.1:${port}`,
    close: () =>
      new Promise((resolve, reject) => server.close((err) => (err ? reject(err) : resolve()))),
  };
};

test('validateImageUploadInput and uploadImageAsset validate MIME/size presets and sign Cloudinary uploads', async () => {
  const tinyBuffer = Buffer.from('fake-webp-bytes');

  assert.throws(
    () => validateImageUploadInput({ buffer: tinyBuffer, mimeType: 'video/mp4', preset: 'card' }),
    /Only WebP, JPEG, and PNG photos are accepted/,
  );
  assert.throws(
    () =>
      validateImageUploadInput({
        buffer: Buffer.alloc(MAX_EMBLEM_IMAGE_BYTES + 1),
        mimeType: 'image/png',
        preset: 'emblem',
      }),
    /maximum upload size of 2 MB/,
  );
  assert.throws(
    () =>
      validateImageUploadInput({
        buffer: Buffer.alloc(MAX_STANDARD_IMAGE_BYTES + 1),
        mimeType: 'image/jpeg',
        preset: 'hero',
      }),
    /maximum upload size of 5 MB/,
  );

  await assert.rejects(
    () =>
      uploadImageAsset(
        { buffer: tinyBuffer, mimeType: 'image/webp', preset: 'card' },
        { cloudinaryConfig: { cloudName: '', apiKey: '', apiSecret: '' } },
      ),
    (err) => err instanceof MediaValidationError && err.statusCode === 503,
  );

  const expectedSig = buildCloudinarySignature(
    {
      eager: 'c_limit,w_1600,f_webp,q_auto:good',
      folder: 'wushu-puri/news',
      timestamp: '1700000000',
    },
    'test-secret',
  );
  assert.equal(expectedSig.length, 40);

  let capturedUrl = '';
  const result = await uploadImageAsset(
    { buffer: tinyBuffer, mimeType: 'image/jpeg', folder: 'news', preset: 'hero' },
    {
      cloudinaryConfig: {
        cloudName: 'demo-cloud',
        apiKey: 'demo-key',
        apiSecret: 'test-secret',
        uploadFolder: 'wushu-puri',
      },
      timestampFn: () => 1700000000,
      fetchFn: async (url) => {
        capturedUrl = url;
        return {
          ok: true,
          async json() {
            return {
              public_id: 'wushu-puri/news/sample',
              version: 1,
              eager: [
                {
                  secure_url:
                    'https://res.cloudinary.com/demo-cloud/image/upload/w_1600/sample.webp',
                  width: 1600,
                  height: 900,
                  bytes: 84210,
                },
              ],
            };
          },
        };
      },
    },
  );

  assert.equal(capturedUrl, 'https://api.cloudinary.com/v1_1/demo-cloud/image/upload');
  assert.equal(result.format, 'webp');
  assert.equal(result.width, 1600);
});

test('public privacy filter hides unconsented athlete records, strips private contacts, and computes stats', () => {
  const achievements = [
    {
      medalType: 'Gold',
      disciplineType: 'Taolu',
      competitionDate: '2026-03-18',
      guardianConsentConfirmed: true,
      isHidden: false,
    },
    {
      medalType: 'Silver',
      disciplineType: 'Sanda',
      competitionDate: '2025-11-22',
      guardianConsentConfirmed: true,
      isHidden: false,
    },
    {
      medalType: 'Gold',
      disciplineType: 'Taolu',
      competitionDate: '2026-01-10',
      guardianConsentConfirmed: false,
      isHidden: false,
    },
    {
      medalType: 'Bronze',
      disciplineType: 'Sanda',
      competitionDate: '2026-02-01',
      guardianConsentConfirmed: true,
      isHidden: true,
    },
  ];

  const consented = filterConsentedAthleteRecords(achievements);
  assert.equal(consented.length, 2);

  const stats = calculateMedalStatistics(achievements);
  assert.equal(stats.totalGold, 1);
  assert.equal(stats.totalSilver, 1);
  assert.equal(stats.totalBronze, 0);
  assert.equal(stats.totalMedals, 2);
  assert.equal(stats.currentCompetitionYear, 2026);

  const safeMembers = sanitizePublicMembers([
    {
      memberDisplayName: 'President',
      contact: 'secret@org.in',
      showContactPublicly: false,
      isHidden: false,
    },
    {
      memberDisplayName: 'Hidden',
      contact: 'hidden@org.in',
      showContactPublicly: true,
      isHidden: true,
    },
  ]);
  assert.equal(safeMembers.length, 1);
  assert.equal('contact' in safeMembers[0], false);

  const safeDojos = sanitizePublicDojos([
    {
      _id: 'd1',
      slug: 'puri-stadium',
      isHidden: false,
      coaches: [
        {
          coachName: 'Coach A',
          contactPhone: '9999999999',
          contactEmail: 'coach@puri.org',
          showContactPhonePublicly: false,
          showContactEmailPublicly: true,
        },
      ],
    },
    { _id: 'd2', slug: 'hidden-dojo', isHidden: true, coaches: [{ coachName: 'Coach B' }] },
  ]);
  assert.equal(safeDojos.length, 1);
  assert.equal('contactPhone' in safeDojos[0].coaches[0], false);
  assert.equal(safeDojos[0].coaches[0].contactEmail, 'coach@puri.org');
  assert.deepEqual(calculateDojoDirectoryStats(safeDojos), {
    affiliatedDojosCount: 1,
    certifiedCoachesCount: 1,
  });
});

test('GET /api/public endpoints filter hidden records and return composed payloads offline', async (t) => {
  const mockService = createPublicContentService(async () => ({
    settings: { homepageSections: [{ sectionKey: 'hero', isVisible: true }], pageHeaders: [] },
    oneSections: [
      { sectionKey: 'home', content: { hero: { heroHeadingPrimary: 'Puri Wushu' } } },
      {
        sectionKey: 'navbar_logo',
        content: { imageUrl: 'common/logo.webp', imageAlt: 'Logo', organizationName: 'PWSA' },
      },
      { sectionKey: 'navbar', content: { navigationItems: [{ label: 'Home', to: '/' }] } },
      {
        sectionKey: 'association_address',
        content: { formattedAddress: 'Puri, Odisha', phoneAndEmailList: [] },
      },
      { sectionKey: 'footer', content: { copyrightLegalWording: '2026 PWSA' } },
    ],
    liveUpdates: [{ title: 'Open Trials', isHidden: false }],
    testimonials: [],
    partners: [],
    members: [],
    dojos: [
      {
        _id: 'd1',
        slug: 'puri-stadium',
        centreName: 'Puri Stadium',
        isHidden: false,
        coaches: [{ coachName: 'Coach A', showContactPhonePublicly: false }],
      },
      { _id: 'd2', slug: 'hidden-dojo', centreName: 'Hidden Dojo', isHidden: true, coaches: [] },
    ],
    dojoGalleryItems: [
      { dojoId: 'd1', galleryItemTitle: 'Visible', isHidden: false },
      { dojoId: 'd2', galleryItemTitle: 'Orphaned', isHidden: false },
    ],
    dojoTestimonials: [],
    events: [{ _id: 'e1', eventName: 'District Meet', isHidden: false }],
    subEvents: [],
    achievements: [
      {
        _id: 'a1',
        medalType: 'Gold',
        disciplineType: 'Taolu',
        competitionDate: '2026-04-01',
        guardianConsentConfirmed: true,
        isHidden: false,
      },
    ],
    recognitions: [],
    spotlights: [],
    news: [],
    announcements: [],
    albums: [{ _id: 'alb1', albumTitle: 'Album 1', isHidden: false }],
    galleryPhotos: [{ parentAlbumId: 'alb1', mediaTitle: 'Photo 1', isHidden: false }],
    faqs: [],
  }));

  const { baseUrl, close } = await startServerWithMockPublicData(mockService);
  t.after(close);

  const homeRes = await fetch(`${baseUrl}/api/public/home`);
  assert.equal(homeRes.status, 200);
  const homeBody = await homeRes.json();
  assert.equal(homeBody.stats.totalGold, 1);
  assert.equal(homeBody.stats.affiliatedDojosCount, 1);

  const chromeRes = await fetch(`${baseUrl}/api/public/site-chrome`);
  assert.equal(chromeRes.status, 200);
  const chromeBody = await chromeRes.json();
  assert.equal(chromeBody.footer.imageUrl, 'common/logo.webp');
  assert.equal(chromeBody.footer.quickLinks.length, 1);

  const galleryRes = await fetch(`${baseUrl}/api/public/gallery`);
  assert.equal(galleryRes.status, 200);
  const galleryBody = await galleryRes.json();
  assert.deepEqual(galleryBody.albumCategories, [
    'Championships',
    'Training Camps',
    'Grading & Seminars',
    'Community & Demonstrations',
  ]);

  const dojoOk = await fetch(`${baseUrl}/api/public/dojos/puri-stadium`);
  assert.equal(dojoOk.status, 200);
  const dojoHidden = await fetch(`${baseUrl}/api/public/dojos/hidden-dojo`);
  assert.equal(dojoHidden.status, 404);

  const unknownRes = await fetch(`${baseUrl}/api/public/nonexistent`);
  assert.equal(unknownRes.status, 404);
});

test('Fix 11: events compute past/upcoming from endDate while keeping Cancelled status, and consent defaults false', async () => {
  assert.equal(AchievementModel.schema.path('guardianConsentConfirmed').options.default, false);
  assert.equal(SpotlightModel.schema.path('guardianConsentConfirmed').options.default, false);

  assert.equal(filterConsentedAthleteRecords([{ _id: 'u1', isHidden: false }]).length, 0);
  assert.equal(
    filterConsentedAthleteRecords([{ _id: 'u2', isHidden: false, guardianConsentConfirmed: true }])
      .length,
    1,
  );

  const refNow = new Date('2026-12-25T10:00:00.000Z');
  assert.equal(
    computeEventTimeframe(
      { startDate: '2026-12-01', endDate: '2026-12-24', eventStatus: 'Upcoming' },
      refNow,
    ),
    'past',
  );
  assert.equal(
    computeEventTimeframe(
      { startDate: '2026-12-25', endDate: '2026-12-26', eventStatus: 'Upcoming' },
      refNow,
    ),
    'upcoming',
  );

  const svc = createPublicContentService(async () => ({
    settings: {},
    oneMap: new Map(),
    liveUpdates: [],
    testimonials: [],
    partners: [],
    members: [],
    dojos: [],
    dojoGalleryItems: [],
    dojoTestimonials: [],
    events: [
      {
        _id: 'e-past',
        eventName: 'Old Meet',
        startDate: '2020-01-01T00:00:00.000Z',
        endDate: '2020-01-02T00:00:00.000Z',
        eventStatus: 'Upcoming',
        isHidden: false,
      },
      {
        _id: 'e-cancelled',
        eventName: 'Cancelled Camp',
        startDate: '2099-05-01T00:00:00.000Z',
        endDate: '2099-05-02T00:00:00.000Z',
        eventStatus: 'Cancelled',
        isHidden: false,
      },
    ],
    subEvents: [],
    achievements: [],
    recognitions: [],
    spotlights: [],
    news: [],
    announcements: [],
    albums: [],
    galleryPhotos: [],
    faqs: [],
  }));

  const eventsPayload = await svc.getEvents();
  const pastEv = eventsPayload.events.find((e) => e._id === 'e-past');
  const cancelledEv = eventsPayload.events.find((e) => e._id === 'e-cancelled');
  assert.equal(pastEv.timeframe, 'past');
  assert.equal(cancelledEv.timeframe, 'upcoming');
  assert.equal(cancelledEv.eventStatus, 'Cancelled');
});

test('createPublicContentService passes scoped domain identifier to loader per page endpoint', async () => {
  const seenDomains = [];
  const svc = createPublicContentService(async (domain) => {
    seenDomains.push(domain);
    return {
      settings: {},
      oneMap: new Map(),
      liveUpdates: [],
      testimonials: [],
      partners: [],
      members: [],
      dojos: [],
      dojoGalleryItems: [],
      dojoTestimonials: [],
      events: [],
      subEvents: [],
      achievements: [],
      recognitions: [],
      spotlights: [],
      news: [],
      announcements: [],
      albums: [],
      galleryPhotos: [],
      faqs: [],
    };
  });

  await svc.getSiteChrome();
  await svc.getHome();
  await svc.getAbout();
  await svc.getNews();
  await svc.getEvents();
  await svc.getAchievements();
  await svc.getDojos();
  await svc.getGallery();
  await svc.getContact();
  await svc.getFaqs();

  assert.deepEqual(seenDomains, [
    'site-chrome',
    'home',
    'about',
    'news',
    'events',
    'achievements',
    'dojos',
    'gallery',
    'contact',
    'faqs',
  ]);
});
