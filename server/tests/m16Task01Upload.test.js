import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import bcrypt from 'bcryptjs';
import { createApp } from '../src/app.js';
import { createRequireAuthSession } from '../src/middleware/requireAuthSession.js';
import { createUploadsRouter } from '../src/routes/uploads.js';
import { createAuthSessionService } from '../src/services/authSessionService.js';

const startUploadServer = async () => {
  const hash = await bcrypt.hash('UploadPass#2026', 4);
  const users = [
    {
      _id: 'u_viewer',
      email: 'viewer@puriwushu.org',
      displayName: 'Viewer',
      passwordHash: hash,
      isPlatformAdmin: false,
      isActive: true,
      tokenVersion: 0,
      permissions: ['news.view'],
    },
    {
      _id: 'u_editor',
      email: 'editor@puriwushu.org',
      displayName: 'Photo Editor',
      passwordHash: hash,
      isPlatformAdmin: false,
      isActive: true,
      tokenVersion: 0,
      permissions: ['gallery_photos.create'],
    },
  ];

  const authSessionService = createAuthSessionService({
    tokenSecret: 'test-upload-secret-0123456789',
    findUserForLogin: async (email) => users.find((u) => u.email === email) || null,
    loadLiveUserById: async (uid) => {
      const u = users.find((x) => x._id === uid);
      return u ? { ...u, id: u._id } : null;
    },
    touchLastLogin: async () => {},
  });

  const requireAuthSession = createRequireAuthSession(authSessionService);
  const uploadsRouter = createUploadsRouter({
    requireAuthSession,
    uploadAssetFn: async ({ preset, mimeType }) => ({
      url: `https://res.cloudinary.com/demo/image/upload/w_1600/test.webp`,
      publicId: 'wushu-puri/test',
      width: preset === 'hero' ? 1600 : 800,
      bytes: 1200,
      format: mimeType === 'image/png' ? 'webp' : 'webp',
    }),
  });

  const app = createApp({
    clientUrl: 'http://localhost:5173',
    authSessionService,
    uploadsRouter,
  });

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  return {
    baseUrl: `http://127.0.0.1:${port}`,
    close: () =>
      new Promise((resolve, reject) => server.close((err) => (err ? reject(err) : resolve()))),
  };
};

test('POST /api/uploads/image requires create/edit permission and parses multipart WebP cleanly', async (t) => {
  const { baseUrl, close } = await startUploadServer();
  t.after(close);

  const form = new FormData();
  form.append('file', new Blob([Buffer.from('webp-bytes')], { type: 'image/webp' }), 'hero.webp');
  form.append('preset', 'hero');

  const unauthRes = await fetch(`${baseUrl}/api/uploads/image`, { method: 'POST', body: form });
  assert.equal(unauthRes.status, 401);

  const viewerLogin = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'viewer@puriwushu.org', password: 'UploadPass#2026' }),
  });
  const viewerCookie = viewerLogin.headers.get('set-cookie').split(';')[0];
  const viewerRes = await fetch(`${baseUrl}/api/uploads/image`, {
    method: 'POST',
    headers: { Cookie: viewerCookie },
    body: form,
  });
  assert.equal(viewerRes.status, 403);

  const editorLogin = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'editor@puriwushu.org', password: 'UploadPass#2026' }),
  });
  const editorCookie = editorLogin.headers.get('set-cookie').split(';')[0];

  const form2 = new FormData();
  form2.append('file', new Blob([Buffer.from('webp-bytes')], { type: 'image/png' }), 'hero.png');
  form2.append('preset', 'hero');

  const okRes = await fetch(`${baseUrl}/api/uploads/image`, {
    method: 'POST',
    headers: { Cookie: editorCookie },
    body: form2,
  });
  assert.equal(okRes.status, 201);
  const body = await okRes.json();
  assert.equal(body.width, 1600);
  assert.equal(body.format, 'webp');
});
