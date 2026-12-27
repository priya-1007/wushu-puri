import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import bcrypt from 'bcryptjs';
import { createApp } from '../src/app.js';
import { createRequireAuthSession } from '../src/middleware/requireAuthSession.js';
import { createCmsRouter } from '../src/routes/cmsContent.js';
import { createAuthSessionService } from '../src/services/authSessionService.js';
import {
  isSafeCmsImage,
  isSafeCmsLink,
  validateDomainSpecificSave,
  validateLinkFieldsRecursive,
  validateMemberHierarchyCycle,
  validateOneSectionSave,
} from '../src/services/cmsDomainGuards.js';

test('member hierarchy guard rejects self-reference and multi-hop circular chains', async () => {
  const members = [
    { _id: 'm1', reportsTo: 'm2' },
    { _id: 'm2', reportsTo: 'm3' },
    { _id: 'm3', reportsTo: null },
  ];

  const findMemberById = async (id) => members.find((m) => m._id === String(id)) || null;

  await assert.rejects(
    () => validateMemberHierarchyCycle({ memberId: 'm1', reportsTo: 'm1', findMemberById }),
    /cannot report to themselves/,
  );

  // Attempting m3 -> m1 creates loop m3 -> m1 -> m2 -> m3
  await assert.rejects(
    () => validateMemberHierarchyCycle({ memberId: 'm3', reportsTo: 'm1', findMemberById }),
    /Hierarchy cycle detected/,
  );

  // Valid acyclic change passes cleanly
  await validateMemberHierarchyCycle({ memberId: 'm3', reportsTo: null, findMemberById });

  // Chain exceeding 30 levels is rejected explicitly instead of stopping silently
  await assert.rejects(
    () =>
      validateMemberHierarchyCycle({
        memberId: 'm_new',
        reportsTo: 'node_0',
        findMemberById: async (id) => {
          const idx = Number(String(id).replace('node_', ''));
          return { _id: id, reportsTo: `node_${idx + 1}` };
        },
      }),
    /maximum supported depth/,
  );
});

test('dojo duplicate slug, completed event registration link, and out-of-range subevent date are rejected', async () => {
  await assert.rejects(
    () =>
      validateDomainSpecificSave({
        word: 'dojos',
        recordId: 'd2',
        payload: { slug: 'puri-stadium' },
        deps: { findDojoBySlug: async () => ({ _id: 'd1' }) },
      }),
    /already used by another centre/,
  );

  await assert.rejects(
    () =>
      validateDomainSpecificSave({
        word: 'events',
        payload: {
          startDate: '2026-10-01',
          endDate: '2026-10-02',
          eventStatus: 'Completed',
          registrationLink: 'https://forms.example.com/register',
        },
      }),
    /Completed or cancelled events cannot have an active registration link/,
  );

  await assert.rejects(
    () =>
      validateDomainSpecificSave({
        word: 'subevents',
        payload: {
          parentEventId: 'ev1',
          subEventDate: '2026-12-25',
        },
        deps: {
          findEventById: async () => ({
            _id: 'ev1',
            startDate: '2026-12-20T00:00:00.000Z',
            endDate: '2026-12-21T00:00:00.000Z',
          }),
        },
      }),
    /must fall within parent event dates/,
  );
});

test('Fix 9: One section validation rejects empty navbar logo, unknown fields, and partial event end-date regression; invalid ID returns 404', async (t) => {
  // 1. Navbar logo requires imageUrl, imageAlt, organizationName
  assert.throws(
    () =>
      validateOneSectionSave('navbar_logo', {
        organizationName: 'Puri Wushu',
        imageUrl: '',
        imageAlt: 'Logo',
      }),
    /imageUrl is required/,
  );

  // 2. Rejects unknown keys on One sections
  assert.throws(
    () =>
      validateOneSectionSave('footer', {
        copyrightLegalWording: '© 2026 Puri Wushu',
        randomInjection: 'bad',
      }),
    /Unsupported field/,
  );

  // 3. Partial event edit sending only endDate < saved startDate is rejected
  await assert.rejects(
    () =>
      validateDomainSpecificSave({
        word: 'events',
        recordId: 'ev1',
        payload: { endDate: '2026-10-01' },
        deps: {
          findEventById: async () => ({
            _id: 'ev1',
            startDate: '2026-10-10',
            endDate: '2026-10-12',
            eventStatus: 'Upcoming',
          }),
        },
      }),
    /Event end date cannot be earlier than start date/,
  );

  // 4. HTTP route checks: PUT /one/navbar_logo without URL gets 400; bad ObjectId gets 404 instead of 500
  const hash = await bcrypt.hash('CmsValPass#2026', 4);
  const authSessionService = createAuthSessionService({
    tokenSecret: 'cms-val-secret-key-minimum-32-chars',
    findUserForLogin: async () => ({
      _id: 'pa_1',
      email: 'pa@puriwushu.org',
      passwordHash: hash,
      isPlatformAdmin: true,
      isActive: true,
      tokenVersion: 0,
    }),
    loadLiveUserById: async () => ({
      _id: 'pa_1',
      id: 'pa_1',
      email: 'pa@puriwushu.org',
      isPlatformAdmin: true,
      isActive: true,
      permissions: [],
    }),
    touchLastLogin: async () => {},
  });
  const requireAuthSession = createRequireAuthSession(authSessionService);
  const app = createApp({
    authSessionService,
    cmsRouter: createCmsRouter({ requireAuthSession }),
  });
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email: 'pa@puriwushu.org', password: 'CmsValPass#2026' }),
  });
  const cookie = loginRes.headers.get('set-cookie').split(';')[0];

  const badLogoRes = await fetch(`${baseUrl}/api/cms/one/navbar_logo`, {
    method: 'PUT',
    headers: { 'content-type': 'application/json', cookie },
    body: JSON.stringify({
      content: { organizationName: 'Puri Wushu', imageUrl: '', imageAlt: 'Emblem' },
    }),
  });
  assert.equal(badLogoRes.status, 400);

  const badIdRes = await fetch(`${baseUrl}/api/cms/many/news/not-a-valid-object-id`, {
    method: 'DELETE',
    headers: { cookie },
  });
  assert.equal(badIdRes.status, 404);

  const badParentRes = await fetch(`${baseUrl}/api/cms/many/subevents?parentId=not-an-object-id`, {
    headers: { cookie },
  });
  assert.equal(badParentRes.status, 400);
});

test('CMS URL validator accepts https:// and /... paths and blocks javascript/http/protocol-relative links', () => {
  assert.equal(isSafeCmsLink(''), true);
  assert.equal(isSafeCmsLink('https://puriwushu.org/register'), true);
  assert.equal(isSafeCmsLink('/contact-us'), true);
  assert.equal(isSafeCmsLink('javascript:alert(1)'), false);
  assert.equal(isSafeCmsLink('data:text/html,<script>'), false);
  assert.equal(isSafeCmsLink('http://insecure.example.com'), false);
  assert.equal(isSafeCmsLink('//evil.example.com'), false);

  assert.throws(
    () => validateLinkFieldsRecursive({ navigationItems: [{ destination: 'javascript:void(0)' }] }),
    /must be a safe path starting with https:\/\/ or \//,
  );
  assert.throws(
    () => validateLinkFieldsRecursive({ mapLocationLink: 'javascript:void(0)' }),
    /must be a safe path starting with https:\/\/ or \//,
  );
  assert.throws(
    () => validateLinkFieldsRecursive({ buttonDestination: '//evil.example.com' }),
    /must be a safe path starting with https:\/\/ or \//,
  );
  assert.throws(
    () => validateLinkFieldsRecursive({ cardDestination: 'http://insecure.example.com' }),
    /must be a safe path starting with https:\/\/ or \//,
  );
  assert.throws(
    () => validateLinkFieldsRecursive({ cardPhotograph: 'http://evil.example.com/a.png' }),
    /Cloudinary URL, \/images\/ path, or safe asset path/,
  );
  assert.throws(
    () => validateLinkFieldsRecursive({ coachPhotograph: 'java\tscript:alert(1)' }),
    /Cloudinary URL, \/images\/ path, or safe asset path/,
  );
  assert.throws(
    () => validateLinkFieldsRecursive({ logoImage: 'javascript:alert(1)' }),
    /Cloudinary URL, \/images\/ path, or safe asset path/,
  );
  assert.throws(
    () => validateLinkFieldsRecursive({ mainPhotograph: '//evil.example.com/news.webp' }),
    /Cloudinary URL, \/images\/ path, or safe asset path/,
  );
  assert.throws(
    () => validateLinkFieldsRecursive({ faviconUrl: 'javascript:alert(1)' }),
    /Cloudinary URL, \/images\/ path, or safe asset path/,
  );
  assert.throws(
    () => validateLinkFieldsRecursive({ heroImage: 'https://stranger.example.com/pic.jpg' }),
    /Cloudinary URL, \/images\/ path, or safe asset path/,
  );
  assert.throws(
    () => validateLinkFieldsRecursive({ heroImage: '/admin/secret.png' }),
    /Cloudinary URL, \/images\/ path, or safe asset path/,
  );
  assert.equal(isSafeCmsImage('https://evil.example.com/photo.png'), false);
  assert.equal(
    isSafeCmsImage('https://res.cloudinary.com/othercloud/image/upload/x.webp', {
      cloudinaryCloudName: 'mycloud',
    }),
    false,
  );
  assert.equal(
    isSafeCmsImage('https://res.cloudinary.com/mycloud/image/upload/x.webp', {
      cloudinaryCloudName: 'mycloud',
    }),
    true,
  );
  assert.equal(isSafeCmsImage('/images/hero/banner.webp'), true);
  assert.equal(isSafeCmsImage('/images/../secret.webp'), false);
  assert.equal(isSafeCmsLink('java\tscript:alert(1)'), false);
  assert.equal(isSafeCmsImage('java\tscript:alert(1)'), false);
  assert.equal(isSafeCmsImage('java script:alert(1)'), false);
  assert.equal(isSafeCmsLink('https://'), false);
  assert.equal(isSafeCmsLink('https://bad host/path'), false);

  // Photo-array .url accepts safe relative asset paths and rejects unsafe schemes
  validateLinkFieldsRecursive({ additionalPhotographs: [{ url: 'news/photo.webp', alt: 'OK' }] });
  assert.throws(
    () =>
      validateLinkFieldsRecursive({
        additionalPhotographs: [{ url: 'javascript:alert(1)', alt: 'Bad' }],
      }),
    /safe asset path/,
  );

  // navbar navigationItems.to is validated
  assert.throws(
    () =>
      validateLinkFieldsRecursive({
        navigationItems: [{ label: 'Bad', to: 'javascript:alert(1)' }],
      }),
    /safe path/,
  );

  // Deeply nested objects fail cleanly instead of overflowing stack
  let deep = { leaf: 'ok' };
  for (let i = 0; i < 20; i += 1) deep = { child: deep };
  assert.throws(() => validateLinkFieldsRecursive(deep), /maximum supported depth/);
});
