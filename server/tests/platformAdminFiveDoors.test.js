import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import bcrypt from 'bcryptjs';
import { createApp } from '../src/app.js';
import { createRequireAuthSession } from '../src/middleware/requireAuthSession.js';
import { createUsersRouter } from '../src/routes/users.js';
import { resetPlatformAdminPassword } from '../src/scripts/resetPlatformAdminPassword.js';
import { createAuthSessionService } from '../src/services/authSessionService.js';

const startFiveDoorServer = async () => {
  const staffHash = await bcrypt.hash('StaffPass#2026', 4);
  const paHash = await bcrypt.hash('PlatformPass#2026', 4);

  const users = [
    {
      _id: 'pa_1',
      email: 'pa@puriwushu.org',
      displayName: 'Platform Admin',
      passwordHash: paHash,
      isPlatformAdmin: true,
      isActive: true,
      tokenVersion: 0,
      roleIds: [],
    },
    {
      _id: 'staff_1',
      email: 'mgr@puriwushu.org',
      displayName: 'User Manager',
      passwordHash: staffHash,
      isPlatformAdmin: false,
      isActive: true,
      tokenVersion: 0,
      roleIds: ['r_um'],
      permissions: ['users.view', 'users.create', 'users.edit', 'users.hide', 'users.delete'],
    },
  ];

  const authSessionService = createAuthSessionService({
    tokenSecret: 'test-5door-secret-0123456789',
    findUserForLogin: async (email) => users.find((u) => u.email === email) || null,
    loadLiveUserById: async (uid) => {
      const u = users.find((x) => x._id === uid);
      return u ? { ...u, id: u._id } : null;
    },
    touchLastLogin: async () => {},
  });

  const usersRepo = {
    listUsers: async () => users,
    findById: async (id) => users.find((u) => u._id === id) || null,
    findByEmail: async (email) => users.find((u) => u.email === email) || null,
    resolvePermissionsForRoles: async () => ['users.view'],
    createUser: async (doc) => ({ id: 'u_new', ...doc }),
    updateUser: async () => {},
    deleteUser: async () => {},
  };

  const requireAuthSession = createRequireAuthSession(authSessionService);
  const app = createApp({
    clientUrl: 'http://localhost:5173',
    authSessionService,
    usersRouter: createUsersRouter({ requireAuthSession, usersRepo }),
  });

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  return {
    baseUrl: `http://127.0.0.1:${port}`,
    users,
    close: () =>
      new Promise((resolve, reject) => server.close((err) => (err ? reject(err) : resolve()))),
  };
};

test('5-door Platform Admin protections return HTTP 403 against every panel attack vector', async (t) => {
  const { baseUrl, close } = await startFiveDoorServer();
  t.after(close);

  const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'mgr@puriwushu.org', password: 'StaffPass#2026' }),
  });
  const cookie = loginRes.headers.get('set-cookie').split(';')[0];

  // Door 1: Edit Platform Admin name/email
  const door1 = await fetch(`${baseUrl}/api/users/pa_1`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Cookie: cookie },
    body: JSON.stringify({ displayName: 'Hijacked' }),
  });
  assert.equal(door1.status, 403);

  // Door 2: Reset Platform Admin password via panel
  const door2 = await fetch(`${baseUrl}/api/users/pa_1/reset-password`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Cookie: cookie },
    body: JSON.stringify({ newPassword: 'HijackPassword#99' }),
  });
  assert.equal(door2.status, 403);

  // Door 3a & 3b: Disable or delete Platform Admin
  const door3a = await fetch(`${baseUrl}/api/users/pa_1/visibility`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Cookie: cookie },
    body: JSON.stringify({ isActive: false }),
  });
  assert.equal(door3a.status, 403);

  const door3b = await fetch(`${baseUrl}/api/users/pa_1`, {
    method: 'DELETE',
    headers: { Cookie: cookie },
  });
  assert.equal(door3b.status, 403);

  // Door 4: Alter Platform Admin role assignments
  const door4 = await fetch(`${baseUrl}/api/users/pa_1`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Cookie: cookie },
    body: JSON.stringify({ roleIds: ['r_um'] }),
  });
  assert.equal(door4.status, 403);

  // Door 5: Grant isPlatformAdmin=true when creating another user
  const door5 = await fetch(`${baseUrl}/api/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookie },
    body: JSON.stringify({
      email: 'rogue@puriwushu.org',
      displayName: 'Rogue',
      password: 'RoguePassword#2026',
      isPlatformAdmin: true,
    }),
  });
  assert.equal(door5.status, 403);
});

test('CLI resetPlatformAdminPassword validates password strength, updates hash, and bumps tokenVersion', async () => {
  const admin = {
    _id: 'pa_1',
    email: 'pa@puriwushu.org',
    passwordHash: 'oldhash',
    isPlatformAdmin: true,
    isActive: false,
    tokenVersion: 2,
  };
  const mockModel = {
    findOne: async () => admin,
    updateOne: async (_filter, update) => {
      Object.assign(admin, update.$set);
      admin.tokenVersion += update.$inc.tokenVersion;
    },
  };

  await assert.rejects(
    () =>
      resetPlatformAdminPassword({
        email: 'pa@puriwushu.org',
        newPassword: 'short',
        userModel: mockModel,
      }),
    /at least 12 characters/,
  );

  const res = await resetPlatformAdminPassword({
    email: 'pa@puriwushu.org',
    newPassword: 'RecoveredAdmin#2027',
    userModel: mockModel,
  });
  assert.equal(res.ok, true);
  assert.equal(admin.isActive, true);
  assert.equal(admin.tokenVersion, 3);
  assert.ok(await bcrypt.compare('RecoveredAdmin#2027', admin.passwordHash));
});
