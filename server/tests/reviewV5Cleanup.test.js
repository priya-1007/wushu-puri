import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import bcrypt from 'bcryptjs';
import { createApp } from '../src/app.js';
import { ALL_PERMISSION_CODES } from '../src/config/permissionCatalog.js';
import { createRequireAuthSession } from '../src/middleware/requireAuthSession.js';
import { createRolesRouter } from '../src/routes/roles.js';
import { createUsersRouter } from '../src/routes/users.js';
import { createAuthSessionService } from '../src/services/authSessionService.js';
import {
  CmsValidationError,
  isSafeCmsImage,
  isSafeCmsLink,
  validateLinkFieldsRecursive,
} from '../src/services/cmsDomainGuards.js';
import { createAdminGuardMutexMiddleware } from '../src/services/permissionService.js';
import { createForgotPasswordService } from '../src/services/forgotPasswordService.js';
import { createInMemoryOtpRepo, createOtpService } from '../src/services/otpService.js';

test('Link and image URL guards reject /\\ bypasses, social url attacks, and unsafe image URLs', () => {
  assert.equal(isSafeCmsLink('/\\other-site.com'), false);
  assert.equal(isSafeCmsLink('//other-site.com'), false);
  assert.equal(isSafeCmsLink('/news'), true);
  assert.equal(isSafeCmsLink('https://puriwushu.org'), true);

  assert.equal(isSafeCmsImage('about/hero.webp'), true);
  assert.equal(isSafeCmsImage('/images/logo.webp'), true);
  assert.equal(isSafeCmsImage('https://res.cloudinary.com/demo/image/upload/x.webp'), true);
  assert.equal(isSafeCmsImage('/\\evil.com/x.png'), false);
  assert.equal(isSafeCmsImage('http://evil.com/x.png'), false);
  assert.equal(isSafeCmsImage('javascript:alert(1)'), false);

  assert.throws(
    () => validateLinkFieldsRecursive({ socialLinks: [{ url: '/\\evil.com' }] }),
    CmsValidationError,
  );
  assert.throws(
    () => validateLinkFieldsRecursive({ imageUrl: '/\\evil.com/logo.png' }),
    CmsValidationError,
  );
  assert.throws(
    () => validateLinkFieldsRecursive({ imageUrl: 'http://evil.com/logo.png' }),
    CmsValidationError,
  );
});

test('Forgot-password request responds without waiting for slow external email delivery', async () => {
  const users = [
    {
      _id: 'u1',
      email: 'staff@puriwushu.org',
      isPlatformAdmin: false,
      isActive: true,
    },
  ];
  const otpService = createOtpService({
    otpRepo: createInMemoryOtpRepo(),
    secret: 'cleanup-otp-secret-min-32-characters',
    emailDeliveryService: {
      sendOtpEmail: () => new Promise((resolve) => setTimeout(resolve, 450)),
    },
  });
  const forgotService = createForgotPasswordService({
    otpService,
    findUserByEmail: async (email) => users.find((u) => u.email === email) || null,
  });

  const startedAt = Date.now();
  const res = await forgotService.requestResetOtp({ email: 'staff@puriwushu.org' });
  const elapsedMs = Date.now() - startedAt;

  assert.equal(res.status, 200);
  assert.ok(elapsedMs < 200, `Expected non-blocking reply, took ${elapsedMs}ms`);
});

test('Concurrent last-admin disable requests serialize so one succeeds and the second is blocked', async (t) => {
  const hash = await bcrypt.hash('Concurrent#2026', 4);
  const roles = [
    {
      _id: 'r_admin',
      name: 'Association Admin',
      nameLower: 'association admin',
      permissions: [...ALL_PERMISSION_CODES],
    },
  ];
  const users = [
    {
      _id: 'a1',
      email: 'a1@puriwushu.org',
      displayName: 'Admin 1',
      passwordHash: hash,
      isPlatformAdmin: false,
      isActive: true,
      tokenVersion: 0,
      roleIds: ['r_admin'],
    },
    {
      _id: 'a2',
      email: 'a2@puriwushu.org',
      displayName: 'Admin 2',
      passwordHash: hash,
      isPlatformAdmin: false,
      isActive: true,
      tokenVersion: 0,
      roleIds: ['r_admin'],
    },
  ];

  const resolvePermissionsForRoles = async (roleIds = []) => {
    const idSet = new Set(roleIds.map(String));
    const matched = roles.filter((r) => idSet.has(String(r._id)));
    return Array.from(new Set(matched.flatMap((r) => r.permissions || [])));
  };

  const authSessionService = createAuthSessionService({
    tokenSecret: 'concurrent-guard-secret-32-chars!!',
    findUserForLogin: async (email) => users.find((u) => u.email === email) || null,
    loadLiveUserById: async (uid) => {
      const u = users.find((x) => x._id === uid);
      if (!u) return null;
      return { ...u, id: u._id, permissions: await resolvePermissionsForRoles(u.roleIds) };
    },
    touchLastLogin: async () => {},
  });

  const usersRepo = {
    listUsers: async () => users,
    findById: async (id) => users.find((u) => u._id === id) || null,
    resolvePermissionsForRoles,
    getAdminGuardSnapshot: async () => {
      await new Promise((r) => setTimeout(r, 30));
      return { users: users.filter((u) => !u.isPlatformAdmin && u.isActive), roles };
    },
    updateUser: async (id, update) => {
      const u = users.find((x) => x._id === id);
      if (u && update.$set) Object.assign(u, update.$set);
    },
  };

  const requireAuthSession = createRequireAuthSession(authSessionService);
  const app = createApp({
    authSessionService,
    usersRouter: createUsersRouter({ requireAuthSession, usersRepo }),
    rolesRouter: createRolesRouter({ requireAuthSession }),
  });

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const baseUrl = `http://127.0.0.1:${server.address().port}`;

  const login = async (email) => {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email, password: 'Concurrent#2026' }),
    });
    return res.headers.get('set-cookie').split(';')[0];
  };

  const [cookie1, cookie2] = await Promise.all([
    login('a1@puriwushu.org'),
    login('a2@puriwushu.org'),
  ]);

  const [res1, res2] = await Promise.all([
    fetch(`${baseUrl}/api/users/a2/visibility`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json', cookie: cookie1 },
      body: JSON.stringify({ isActive: false }),
    }),
    fetch(`${baseUrl}/api/users/a1/visibility`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json', cookie: cookie2 },
      body: JSON.stringify({ isActive: false }),
    }),
  ]);

  const statuses = [res1.status, res2.status].sort((a, b) => a - b);
  assert.deepEqual(statuses, [200, 400]);
  assert.equal(users.filter((u) => u.isActive).length, 1);
});

test('createAdminGuardMutexMiddleware releases stalled locks after lockTimeoutMs', async () => {
  const { EventEmitter } = await import('node:events');
  const middleware = createAdminGuardMutexMiddleware({ lockTimeoutMs: 40 });
  const req = { method: 'PATCH' };
  const stalledRes = new EventEmitter();
  const nextRes = new EventEmitter();

  let firstEntered = false;
  middleware(req, stalledRes, () => {
    firstEntered = true;
    // Deliberately never emits finish/close to simulate a hung request
  });
  await new Promise((r) => setTimeout(r, 5));
  assert.equal(firstEntered, true);

  let secondEntered = false;
  const startedAt = Date.now();
  await new Promise((resolve) => {
    middleware(req, nextRes, () => {
      secondEntered = true;
      nextRes.emit('finish');
      resolve();
    });
  });
  assert.equal(secondEntered, true);
  assert.ok(Date.now() - startedAt >= 25);
});
