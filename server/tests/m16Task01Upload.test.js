import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import bcrypt from 'bcryptjs';
import { createApp } from '../src/app.js';
import { createRequireAuthSession } from '../src/middleware/requireAuthSession.js';
import { createUploadsRouter } from '../src/routes/uploads.js';
import { createAuthSessionService } from '../src/services/authSessionService.js';

const VALID_WEBP_BYTES = Buffer.from([
  0x52, 0x49, 0x46, 0x46, 0x24, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50, 0x56, 0x50, 0x38, 0x20,
]);

const VALID_PNG_BYTES = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52,
]);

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
      _id: 'u_faq_editor',
      email: 'faqs@puriwushu.org',
      displayName: 'FAQ Editor',
      passwordHash: hash,
      isPlatformAdmin: false,
      isActive: true,
      tokenVersion: 0,
      permissions: ['faqs.view', 'faqs.edit'],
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

  const receivedUploads = [];
  const authSessionService = createAuthSessionService({
    tokenSecret: 'test-upload-secret-0123456789abcde',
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
    uploadAssetFn: async ({ preset, mimeType, folder }) => {
      receivedUploads.push({ preset, mimeType, folder });
      return {
        url: `https://res.cloudinary.com/demo/image/upload/w_1600/test.webp`,
        publicId: `wushu-puri/${folder}/test`,
        width: preset === 'hero' ? 1600 : 800,
        bytes: 1200,
        format: 'webp',
      };
    },
  });

  const app = createApp({
    clientUrl: 'http://localhost:5173',
    authSessionService,
    uploadsRouter,
  });

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const signIn = async (email) => {
    const res = await fetch(`http://127.0.0.1:${port}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password: 'UploadPass#2026' }),
    });
    assert.equal(res.status, 200);
    return res.headers.get('set-cookie').split(';')[0];
  };

  return {
    baseUrl: `http://127.0.0.1:${port}`,
    receivedUploads,
    signIn,
    close: () =>
      new Promise((resolve, reject) => server.close((err) => (err ? reject(err) : resolve()))),
  };
};

test('Fix 6: POST /api/uploads/image enforces photo section permission, magic bytes, server folder, and streaming 5MB cap', async (t) => {
  const { baseUrl, receivedUploads, signIn, close } = await startUploadServer();
  t.after(close);

  const validForm = () => {
    const form = new FormData();
    form.append('file', new Blob([VALID_WEBP_BYTES], { type: 'image/webp' }), 'hero.webp');
    form.append('preset', 'hero');
    form.append('section', 'gallery_photos');
    form.append('folder', '../../other-site');
    return form;
  };

  const unauthRes = await fetch(`${baseUrl}/api/uploads/image`, {
    method: 'POST',
    body: validForm(),
  });
  assert.equal(unauthRes.status, 401);

  // Viewer and FAQ-only editor (no photo section) both get 403
  const viewerCookie = await signIn('viewer@puriwushu.org');
  const viewerRes = await fetch(`${baseUrl}/api/uploads/image`, {
    method: 'POST',
    headers: { Cookie: viewerCookie },
    body: validForm(),
  });
  assert.equal(viewerRes.status, 403);

  const faqCookie = await signIn('faqs@puriwushu.org');
  const faqRes = await fetch(`${baseUrl}/api/uploads/image`, {
    method: 'POST',
    headers: { Cookie: faqCookie },
    body: validForm(),
  });
  assert.equal(faqRes.status, 403);

  // Photo editor with gallery_photos.create cannot upload into news section (403)
  const editorCookie = await signIn('editor@puriwushu.org');
  const wrongSectionForm = new FormData();
  wrongSectionForm.append('file', new Blob([VALID_PNG_BYTES], { type: 'image/png' }), 'n.png');
  wrongSectionForm.append('preset', 'card');
  wrongSectionForm.append('section', 'news');
  const wrongSectionRes = await fetch(`${baseUrl}/api/uploads/image`, {
    method: 'POST',
    headers: { Cookie: editorCookie },
    body: wrongSectionForm,
  });
  assert.equal(wrongSectionRes.status, 403);

  // Disguised SVG/script renamed photo.png is rejected by magic-byte inspection (400)
  const fakeSvgForm = new FormData();
  fakeSvgForm.append(
    'file',
    new Blob([Buffer.from('<svg><script>alert(1)</script></svg>')], { type: 'image/png' }),
    'photo.png',
  );
  fakeSvgForm.append('preset', 'card');
  fakeSvgForm.append('section', 'gallery_photos');
  const fakeRes = await fetch(`${baseUrl}/api/uploads/image`, {
    method: 'POST',
    headers: { Cookie: editorCookie },
    body: fakeSvgForm,
  });
  assert.equal(fakeRes.status, 400);

  // Oversized > 5.5MB chunked stream without Content-Length stops cleanly at 400
  const bigRes = await new Promise((resolve, reject) => {
    const boundary = '----WebKitFormBoundaryFix6Test';
    const url = new URL(`${baseUrl}/api/uploads/image`);
    const clientReq = http.request(
      {
        hostname: url.hostname,
        port: url.port,
        path: url.pathname,
        method: 'POST',
        headers: {
          Cookie: editorCookie,
          'content-type': `multipart/form-data; boundary=${boundary}`,
        },
      },
      (res) => {
        res.resume();
        resolve({ status: res.statusCode });
      },
    );
    clientReq.on('error', (err) => {
      reject(err);
    });
    const timer = setTimeout(() => reject(new Error('Timed out waiting for 400 response')), 5000);
    clientReq.on('response', () => clearTimeout(timer));
    clientReq.write(
      `--${boundary}\r\nContent-Disposition: form-data; name="section"\r\n\r\ngallery_photos\r\n--${boundary}\r\nContent-Disposition: form-data; name="file"; filename="huge.png"\r\nContent-Type: image/png\r\n\r\n`,
    );
    for (let i = 0; i < 12; i += 1) {
      clientReq.write(Buffer.alloc(512 * 1024, 0x41));
    }
    clientReq.end(`\r\n--${boundary}--\r\n`);
  });
  assert.equal(bigRes.status, 400);

  // Valid upload ignores client folder="../../other-site" and derives folder from section
  const okRes = await fetch(`${baseUrl}/api/uploads/image`, {
    method: 'POST',
    headers: { Cookie: editorCookie },
    body: validForm(),
  });
  assert.equal(okRes.status, 201);
  const body = await okRes.json();
  assert.equal(body.width, 1600);
  assert.equal(body.format, 'webp');
  assert.equal(receivedUploads[0].folder, 'gallery_photos');
});
