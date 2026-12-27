import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import { createApp } from '../src/app.js';
import { ONE_WORDS } from '../src/config/permissionCatalog.js';
import { SubEventModel } from '../src/models/ContentManyModels.js';
import {
  DojoGalleryItemModel,
  DojoTestimonialModel,
  GalleryPhotoModel,
} from '../src/models/DirectoryAndGalleryModels.js';
import { EmailOtpModel } from '../src/models/EmailOtpModel.js';
import { buildSeedDatasets } from '../src/scripts/buildSeedDatasets.js';
import { createOtpService } from '../src/services/otpService.js';
import { seedPlatformAdminAccount, seedWebsiteContent } from '../src/services/seedService.js';

const jsonReq = async (baseUrl, path, { method = 'GET', cookie = '', body } = {}) => {
  const headers = {};
  if (cookie) headers.cookie = cookie;
  if (body !== undefined) headers['content-type'] = 'application/json';
  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data, headers: res.headers };
};

test('Real MongoDB integration: seed, all One sections, Many CRUD + cascades, Roles/Users, and atomic OTP tries', async (t) => {
  const mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());

  process.env.AUTH_TOKEN_SECRET = 'real-mongodb-integration-test-secret-32chars!!';
  process.env.NODE_ENV = 'test';

  await seedPlatformAdminAccount({
    email: 'pa-realdb@puriwushu.org',
    password: 'PlatformRealDb#2026',
  });
  await seedWebsiteContent({ dataset: buildSeedDatasets() });

  const app = createApp();
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    await mongoose.disconnect();
    await mongod.stop();
  });

  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const loginRes = await jsonReq(baseUrl, '/api/auth/login', {
    method: 'POST',
    body: { email: 'pa-realdb@puriwushu.org', password: 'PlatformRealDb#2026' },
  });
  assert.equal(loginRes.status, 200);
  const cookie = loginRes.headers.get('set-cookie').split(';')[0];

  // 1. GET and PUT every One section with the seeded content it just read
  for (const word of ONE_WORDS) {
    const getRes = await jsonReq(baseUrl, `/api/cms/one/${word}`, { cookie });
    assert.equal(getRes.status, 200, `GET ${word} failed`);
    const putRes = await jsonReq(baseUrl, `/api/cms/one/${word}`, {
      method: 'PUT',
      cookie,
      body: { content: getRes.data.content },
    });
    assert.equal(putRes.status, 200, `PUT ${word} failed: ${putRes.data.error}`);
  }

  // 2. POST, PUT, PATCH visibility, DELETE + cascade deletes for news, events, dojos, albums
  const newsPost = await jsonReq(baseUrl, '/api/cms/many/news', {
    method: 'POST',
    cookie,
    body: {
      headline: 'Real DB News',
      summary: 'Summary for real MongoDB integration test.',
      mainPhotograph: 'news/sample.webp',
      mainPhotoAlt: 'News photo',
      publicationDate: '2026-12-20',
      newsCategory: 'Championship',
    },
  });
  assert.equal(newsPost.status, 201);
  const newsId = newsPost.data.item._id;
  assert.equal(
    (
      await jsonReq(baseUrl, `/api/cms/many/news/${newsId}`, {
        method: 'PUT',
        cookie,
        body: { headline: 'Real DB News Updated' },
      })
    ).status,
    200,
  );
  assert.equal(
    (
      await jsonReq(baseUrl, `/api/cms/many/news/${newsId}/visibility`, {
        method: 'PATCH',
        cookie,
        body: { isHidden: true },
      })
    ).status,
    200,
  );
  assert.equal(
    (await jsonReq(baseUrl, `/api/cms/many/news/${newsId}`, { method: 'DELETE', cookie })).status,
    200,
  );

  const eventPost = await jsonReq(baseUrl, '/api/cms/many/events', {
    method: 'POST',
    cookie,
    body: {
      eventName: 'Real DB Cup',
      shortSummary: 'Annual event summary.',
      startDate: '2027-02-10',
      endDate: '2027-02-12',
      venueName: 'Puri Indoor Hall',
      eventLevel: 'District',
    },
  });
  assert.equal(eventPost.status, 201);
  const eventId = eventPost.data.item._id;
  const subPost = await jsonReq(baseUrl, '/api/cms/many/subevents', {
    method: 'POST',
    cookie,
    body: {
      parentEventId: eventId,
      subEventName: 'Opening Taolu Round',
      subEventDate: '2027-02-11',
    },
  });
  assert.equal(subPost.status, 201);
  assert.equal(
    (
      await jsonReq(baseUrl, `/api/cms/many/events/${eventId}`, {
        method: 'PUT',
        cookie,
        body: { venueName: 'Puri Stadium' },
      })
    ).status,
    200,
  );
  assert.equal(
    (
      await jsonReq(baseUrl, `/api/cms/many/events/${eventId}/visibility`, {
        method: 'PATCH',
        cookie,
        body: { isHidden: true },
      })
    ).status,
    200,
  );
  assert.equal(
    (await jsonReq(baseUrl, `/api/cms/many/events/${eventId}`, { method: 'DELETE', cookie }))
      .status,
    200,
  );
  assert.equal(await SubEventModel.countDocuments({ parentEventId: eventId }), 0);

  const dojoPost = await jsonReq(baseUrl, '/api/cms/many/dojos', {
    method: 'POST',
    cookie,
    body: {
      slug: 'real-db-dojo',
      centreName: 'Real DB Dojo',
      shortOverview: 'Training centre in Puri.',
      address: 'Grand Road',
      locationLocality: 'Puri Town',
      cardPhotograph: 'dojos/sample.webp',
      cardAlt: 'Dojo hall',
    },
  });
  assert.equal(dojoPost.status, 201);
  const dojoId = dojoPost.data.item._id;
  assert.equal(
    (
      await jsonReq(baseUrl, '/api/cms/many/dojo_gallery', {
        method: 'POST',
        cookie,
        body: {
          dojoId,
          galleryItemTitle: 'Mat Warmup',
          mediaThumbnail: 'dojos/mat.webp',
          mediaAlt: 'Mat warmup',
        },
      })
    ).status,
    201,
  );
  assert.equal(
    (
      await jsonReq(baseUrl, '/api/cms/many/dojo_testimonials', {
        method: 'POST',
        cookie,
        body: {
          dojoId,
          personDisplayName: 'Athlete One',
          role: 'Student',
          testimonialText: 'Great discipline and coaching.',
        },
      })
    ).status,
    201,
  );
  assert.equal(
    (
      await jsonReq(baseUrl, `/api/cms/many/dojos/${dojoId}`, {
        method: 'PUT',
        cookie,
        body: { centreName: 'Real DB Dojo Updated' },
      })
    ).status,
    200,
  );
  assert.equal(
    (
      await jsonReq(baseUrl, `/api/cms/many/dojos/${dojoId}/visibility`, {
        method: 'PATCH',
        cookie,
        body: { isHidden: true },
      })
    ).status,
    200,
  );
  assert.equal(
    (await jsonReq(baseUrl, `/api/cms/many/dojos/${dojoId}`, { method: 'DELETE', cookie })).status,
    200,
  );
  assert.equal(await DojoGalleryItemModel.countDocuments({ dojoId }), 0);
  assert.equal(await DojoTestimonialModel.countDocuments({ dojoId }), 0);

  const albumPost = await jsonReq(baseUrl, '/api/cms/many/albums', {
    method: 'POST',
    cookie,
    body: {
      albumTitle: 'Real DB Album',
      albumCategory: 'Championships',
      coverImage: 'gallery/cover.webp',
      coverAlt: 'Album cover',
      albumDate: '2026-12-01',
    },
  });
  assert.equal(albumPost.status, 201);
  const albumId = albumPost.data.item._id;
  assert.equal(
    (
      await jsonReq(baseUrl, '/api/cms/many/gallery_photos', {
        method: 'POST',
        cookie,
        body: {
          parentAlbumId: albumId,
          mediaTitle: 'Podium Shot',
          photographFile: 'gallery/podium.webp',
          alternativeText: 'Podium shot',
        },
      })
    ).status,
    201,
  );
  assert.equal(
    (
      await jsonReq(baseUrl, `/api/cms/many/albums/${albumId}`, {
        method: 'PUT',
        cookie,
        body: { albumTitle: 'Real DB Album Updated' },
      })
    ).status,
    200,
  );
  assert.equal(
    (
      await jsonReq(baseUrl, `/api/cms/many/albums/${albumId}/visibility`, {
        method: 'PATCH',
        cookie,
        body: { isHidden: true },
      })
    ).status,
    200,
  );
  assert.equal(
    (await jsonReq(baseUrl, `/api/cms/many/albums/${albumId}`, { method: 'DELETE', cookie }))
      .status,
    200,
  );
  assert.equal(await GalleryPhotoModel.countDocuments({ parentAlbumId: albumId }), 0);

  // 3. Create role and user through real /api/roles and /api/users
  const roleRes = await jsonReq(baseUrl, '/api/roles', {
    method: 'POST',
    cookie,
    body: {
      name: 'Real DB News Editor',
      description: 'Manages news items.',
      permissions: ['news.view', 'news.create', 'news.edit'],
    },
  });
  assert.equal(roleRes.status, 201);

  const userRes = await jsonReq(baseUrl, '/api/users', {
    method: 'POST',
    cookie,
    body: {
      email: 'staff-realdb@puriwushu.org',
      displayName: 'Real DB Staff',
      password: 'StaffUser#2026!!',
      roleIds: [roleRes.data.role.id],
    },
  });
  assert.equal(userRes.status, 201);

  // 4. Issue OTP via real route and fire 20 parallel wrong tries against real MongoDB EmailOtpModel
  const forgotRes = await jsonReq(baseUrl, '/api/auth/forgot-password/request', {
    method: 'POST',
    body: { email: 'staff-realdb@puriwushu.org' },
  });
  assert.equal(forgotRes.status, 200);

  let otpDoc = null;
  for (let i = 0; i < 20 && !otpDoc; i += 1) {
    otpDoc = await EmailOtpModel.findOne({
      email: 'staff-realdb@puriwushu.org',
      purpose: 'forgot_password',
      consumedAt: null,
    }).lean();
    if (!otpDoc) await new Promise((r) => setTimeout(r, 25));
  }
  assert.ok(otpDoc, 'Expected OTP record in MongoDB');

  const realOtpService = createOtpService({ secret: process.env.AUTH_TOKEN_SECRET });
  const verifyAttempts = await Promise.all(
    Array.from({ length: 20 }, (_, i) =>
      realOtpService.verifyOtp({
        email: 'staff-realdb@puriwushu.org',
        purpose: 'forgot_password',
        code: String(100000 + i),
      }),
    ),
  );
  assert.ok(verifyAttempts.every((r) => !r.ok));
  const updatedOtp = await EmailOtpModel.findById(otpDoc._id).lean();
  assert.equal(updatedOtp.attempts <= 5, true);
  assert.equal(updatedOtp.attempts, 5);

  // 5. Real MongoDB AuditLogModel captures admin mutations and stays restricted to Platform Admin
  await new Promise((r) => setTimeout(r, 30));
  const auditRes = await jsonReq(baseUrl, '/api/audit-logs?module=cms', { cookie });
  assert.equal(auditRes.status, 200);
  assert.ok(auditRes.data.total >= 1);
  assert.ok(auditRes.data.items.some((item) => item.module === 'cms'));
});
