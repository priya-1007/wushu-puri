import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import bcrypt from 'bcryptjs';
import { createApp } from '../src/app.js';
import { createRequireAuthSession } from '../src/middleware/requireAuthSession.js';
import { createCmsRouter, shouldCreatedRecordStartHidden } from '../src/routes/cmsContent.js';
import { createAuthSessionService } from '../src/services/authSessionService.js';
import { MANY_CMS_REGISTRY, stripDisallowedCmsFields } from '../src/services/cmsDomainGuards.js';

test('spotlights starts Hidden by default and stripDisallowedCmsFields removes Show/Publish/video keys', () => {
  assert.equal(MANY_CMS_REGISTRY.spotlights.defaultHiddenOnCreate, true);
  assert.equal(MANY_CMS_REGISTRY.testimonials.defaultHiddenOnCreate, true);

  const cleaned = stripDisallowedCmsFields({
    headline: 'Puri Open',
    isHidden: false,
    showCard: true,
    showOnHomepage: true,
    publishArticle: true,
    videoLink: 'https://example.com/vid.mp4',
  });

  assert.deepEqual(cleaned, { headline: 'Puri Open' });

  const writerWithoutHide = { isPlatformAdmin: false, permissions: ['news.view', 'news.create'] };
  const editorWithHide = {
    isPlatformAdmin: false,
    permissions: ['news.view', 'news.create', 'news.hide', 'spotlights.create', 'spotlights.hide'],
  };
  assert.equal(
    shouldCreatedRecordStartHidden(writerWithoutHide, 'news', MANY_CMS_REGISTRY.news),
    true,
  );
  assert.equal(
    shouldCreatedRecordStartHidden(editorWithHide, 'news', MANY_CMS_REGISTRY.news),
    false,
  );
  assert.equal(
    shouldCreatedRecordStartHidden(editorWithHide, 'spotlights', MANY_CMS_REGISTRY.spotlights),
    true,
  );
});

test('visitor inbox routes reject PUT/PATCH edits and enforce view/delete permissions', async (t) => {
  const hash = await bcrypt.hash('InboxPass#2026', 4);
  const users = [
    {
      _id: 'u_news',
      email: 'news@puriwushu.org',
      displayName: 'News Editor',
      passwordHash: hash,
      isPlatformAdmin: false,
      isActive: true,
      tokenVersion: 0,
      permissions: ['news.view', 'news.create'],
    },
  ];

  const authSessionService = createAuthSessionService({
    tokenSecret: 'test-m17-secret-0123456789',
    findUserForLogin: async (email) => users.find((u) => u.email === email) || null,
    loadLiveUserById: async (uid) => {
      const u = users.find((x) => x._id === uid);
      return u ? { ...u, id: u._id } : null;
    },
    touchLastLogin: async () => {},
  });

  const requireAuthSession = createRequireAuthSession(authSessionService);
  const app = createApp({
    clientUrl: 'http://localhost:5173',
    authSessionService,
    cmsRouter: createCmsRouter({ requireAuthSession }),
  });

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise((r) => server.close(r)));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;

  const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'news@puriwushu.org', password: 'InboxPass#2026' }),
  });
  const cookie = loginRes.headers.get('set-cookie').split(';')[0];

  // Missing enquiries.view -> 403
  const forbiddenInbox = await fetch(`${baseUrl}/api/cms/inboxes/enquiries`, {
    headers: { Cookie: cookie },
  });
  assert.equal(forbiddenInbox.status, 403);

  // Attempting to edit visitor submission via PUT/PATCH -> 404 (no route exists)
  const putEnquiry = await fetch(`${baseUrl}/api/cms/inboxes/enquiries/123`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Cookie: cookie },
    body: JSON.stringify({ message: 'Tampered' }),
  });
  assert.equal(putEnquiry.status, 404);

  const patchQuestion = await fetch(`${baseUrl}/api/cms/inboxes/questions/123`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Cookie: cookie },
    body: JSON.stringify({ questionText: 'Tampered' }),
  });
  assert.equal(patchQuestion.status, 404);
});
