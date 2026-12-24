import assert from 'node:assert/strict';
import express from 'express';
import http from 'node:http';
import test from 'node:test';
import { createSettingsRouter } from '../src/routes/settings.js';
import { createPublicContentService } from '../src/services/publicContentService.js';

const startSettingsServer = async (settingsRepo) => {
  const app = express();
  app.use(express.json());
  app.use(
    '/api/settings',
    createSettingsRouter({
      requireAuthSession: (req, _res, next) => {
        req.adminUser = { isPlatformAdmin: true };
        next();
      },
      settingsRepo,
    }),
  );
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  return {
    baseUrl: `http://127.0.0.1:${port}`,
    close: () =>
      new Promise((resolve, reject) => server.close((err) => (err ? reject(err) : resolve()))),
  };
};

test('PUT /api/settings preserves homepageSections isVisible false and previewLimit', async (t) => {
  let saved = {};
  const { baseUrl, close } = await startSettingsServer({
    findSettings: async () => saved,
    saveSettings: async (updates) => {
      saved = { ...saved, ...updates };
      return saved;
    },
  });
  t.after(close);

  const res = await fetch(`${baseUrl}/api/settings`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      homepageSections: [
        {
          sectionKey: 'partners',
          label: 'Partners & Sponsors',
          isVisible: false,
          order: 12,
          previewLimit: 2,
        },
        { sectionKey: 'hero', label: 'Hero Banner', isVisible: true, order: 1, previewLimit: 1 },
      ],
    }),
  });
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.settings.homepageSections[0].isVisible, false);
  assert.equal(body.settings.homepageSections[0].previewLimit, 2);
  assert.equal(saved.homepageSections[0].isVisible, false);
});

test('getHome returns homepageSections verbatim and slices previews by previewLimit', async () => {
  const service = createPublicContentService(async () => ({
    settings: {
      homepageSections: [
        {
          sectionKey: 'news_events',
          label: 'News & Events',
          isVisible: true,
          order: 6,
          previewLimit: 1,
        },
        {
          sectionKey: 'partners',
          label: 'Partners & Sponsors',
          isVisible: false,
          order: 12,
          previewLimit: 1,
        },
        {
          sectionKey: 'gallery',
          label: 'Gallery Preview',
          isVisible: true,
          order: 10,
          previewLimit: 2,
        },
      ],
      pageHeaders: [],
    },
    oneSections: [{ sectionKey: 'home', content: {} }],
    liveUpdates: [],
    testimonials: [],
    partners: [
      { _id: 'p1', partnerName: 'One', isHidden: false },
      { _id: 'p2', partnerName: 'Two', isHidden: false },
      { _id: 'p3', partnerName: 'Hidden', isHidden: true },
    ],
    members: [],
    dojos: [],
    dojoGalleryItems: [],
    dojoTestimonials: [],
    events: [
      { _id: 'e1', eventName: 'E1', isHidden: false },
      { _id: 'e2', eventName: 'E2', isHidden: false },
    ],
    subEvents: [],
    achievements: [],
    recognitions: [],
    spotlights: [],
    news: [
      { _id: 'n1', isHidden: false },
      { _id: 'n2', isHidden: false },
    ],
    announcements: [],
    albums: [
      { _id: 'a1', isHidden: false },
      { _id: 'a2', isHidden: false },
      { _id: 'a3', isHidden: false },
    ],
    galleryPhotos: [],
    faqs: [],
  }));

  const home = await service.getHome();
  assert.equal(home.homepageSections[1].isVisible, false);
  assert.equal(home.news.length, 1);
  assert.equal(home.events.length, 1);
  assert.equal(home.albums.length, 2);
  assert.equal(home.partners.length, 1);
  assert.equal(home.partners[0].partnerName, 'One');
});
