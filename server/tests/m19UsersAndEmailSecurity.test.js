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
import { createInMemoryOtpRepo, createOtpService } from '../src/services/otpService.js';

const startModule2Server = async () => {
  const hash = await bcrypt.hash('StrongPass#2026', 4);
  const roles = [
    {
      _id: 'r_mgr',
      name: 'User Manager',
      nameLower: 'user manager',
      permissions: [
        'users.view',
        'users.create',
        'users.edit',
        'users.hide',
        'users.delete',
        'roles.view',
        'roles.create',
      ],
    },
  ];
  const users = [
    {
      _id: 'pa_1',
      email: 'pa@puriwushu.org',
      displayName: 'Platform Admin',
      passwordHash: hash,
      isPlatformAdmin: true,
      isActive: true,
      mustChangePassword: false,
      tokenVersion: 0,
      roleIds: [],
    },
    {
      _id: 'staff_1',
      email: 'staff1@puriwushu.org',
      displayName: 'Staff One',
      passwordHash: hash,
      isPlatformAdmin: false,
      isActive: true,
      mustChangePassword: false,
      tokenVersion: 0,
      roleIds: ['r_mgr'],
    },
  ];

  const resolvePermissionsForRoles = async (roleIds = []) => {
    const matched = roles.filter((r) => roleIds.includes(r._id));
    if (matched.length !== new Set(roleIds).size) return null;
    return Array.from(new Set(matched.flatMap((r) => r.permissions || [])));
  };

  const sentOtps = [];
  const otpService = createOtpService({
    otpRepo: createInMemoryOtpRepo(),
    secret: 'm19-email-otp-secret',
    generateCodeFn: () => '739201',
    emailDeliveryService: {
      sendOtpEmail: async (payload) => {
        sentOtps.push(payload);
        return { delivered: true, transport: 'mock' };
      },
    },
  });

  const authSessionService = createAuthSessionService({
    tokenSecret: 'm19-users-session-secret',
    findUserForLogin: async (email) => users.find((u) => u.email === email) || null,
    findUserByIdWithHash: async (uid) => users.find((u) => u._id === uid) || null,
    loadLiveUserById: async (uid) => {
      const u = users.find((x) => x._id === uid);
      if (!u) return null;
      if (u.isPlatformAdmin) return { ...u, id: u._id, permissions: [...ALL_PERMISSION_CODES] };
      const permissions = await resolvePermissionsForRoles(u.roleIds);
      return { ...u, id: u._id, permissions: permissions || [] };
    },
    touchLastLogin: async () => {},
    updateUserPasswordHash: async (uid, passwordHash) => {
      const u = users.find((x) => x._id === uid);
      if (u) {
        u.passwordHash = passwordHash;
        u.mustChangePassword = false;
        u.tokenVersion += 1;
      }
    },
  });

  const usersRepo = {
    listUsers: async () =>
      users.map((u) => ({
        id: u._id,
        email: u.email,
        displayName: u.displayName,
        isPlatformAdmin: u.isPlatformAdmin,
        isActive: u.isActive,
        roles: [],
      })),
    findById: async (id) => users.find((u) => u._id === id) || null,
    findByEmail: async (email) => users.find((u) => u.email === email) || null,
    resolvePermissionsForRoles,
    createUser: async (doc) => {
      const row = { _id: `u_${users.length + 1}`, tokenVersion: 0, ...doc };
      users.push(row);
      return { id: row._id, ...row };
    },
    updateUser: async (id, update) => {
      const u = users.find((x) => x._id === id);
      if (!u) return;
      if (update.$set) Object.assign(u, update.$set);
      if (update.$inc?.tokenVersion) u.tokenVersion += update.$inc.tokenVersion;
    },
    deleteUser: async () => {},
  };

  const rolesRepo = {
    listRoles: async () => roles.map((r) => ({ id: r._id, ...r })),
    findById: async (id) => roles.find((r) => r._id === id) || null,
    findByNameLower: async (nl) => roles.find((r) => r.nameLower === nl) || null,
    createRole: async (doc) => {
      const row = { _id: `r_${roles.length + 1}`, ...doc };
      roles.push(row);
      return { id: row._id, ...row };
    },
    countAssignedUsers: async () => 0,
    deleteRoleAndStripUsers: async () => {},
  };

  const requireAuthSession = createRequireAuthSession(authSessionService);
  const app = createApp({
    clientUrl: 'http://localhost:5173',
    authSessionService,
    usersRouter: createUsersRouter({ requireAuthSession, usersRepo, otpService }),
    rolesRouter: createRolesRouter({ requireAuthSession, rolesRepo }),
  });

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  return {
    baseUrl: `http://127.0.0.1:${port}`,
    sentOtps,
    close: () =>
      new Promise((resolve, reject) => server.close((err) => (err ? reject(err) : resolve()))),
  };
};

test('Module 2 & 3: mandatory first-login password change, duplicate email guard, Platform Admin OTP email change, and reserved role block', async (t) => {
  const { baseUrl, sentOtps, close } = await startModule2Server();
  t.after(close);

  // Staff manager signs in
  const mgrLogin = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'staff1@puriwushu.org', password: 'StrongPass#2026' }),
  });
  const mgrCookie = mgrLogin.headers.get('set-cookie').split(';')[0];

  // Non-Platform-Admin user list hides Platform Admin and cannot create a "Platform Admin" role
  const mgrUsersList = await fetch(`${baseUrl}/api/users`, { headers: { Cookie: mgrCookie } });
  assert.equal(
    (await mgrUsersList.json()).users.some((u) => u.isPlatformAdmin),
    false,
  );

  const hijackRole = await fetch(`${baseUrl}/api/roles`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: mgrCookie },
    body: JSON.stringify({ name: 'Platform Admin', permissions: ['users.view'] }),
  });
  assert.equal(hijackRole.status, 403);

  // Duplicate email rejected
  const dupUser = await fetch(`${baseUrl}/api/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: mgrCookie },
    body: JSON.stringify({
      email: 'staff1@puriwushu.org',
      displayName: 'Duplicate',
      password: 'TempUser#2026',
      roleIds: ['r_mgr'],
    }),
  });
  assert.equal(dupUser.status, 409);

  // Create fresh user -> mustChangePassword = true
  const createdRes = await fetch(`${baseUrl}/api/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: mgrCookie },
    body: JSON.stringify({
      email: 'newstaff@puriwushu.org',
      displayName: 'New Staff',
      password: 'TempUser#2026',
      roleIds: ['r_mgr'],
    }),
  });
  assert.equal(createdRes.status, 201);
  const createdId = (await createdRes.json()).user.id;

  // Newly created user logs in -> blocked from /api/users until password changed
  const newLogin = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'newstaff@puriwushu.org', password: 'TempUser#2026' }),
  });
  const newBody = await newLogin.json();
  assert.equal(newBody.user.mustChangePassword, true);
  const newCookie = newLogin.headers.get('set-cookie').split(';')[0];

  const blockedDashboardApi = await fetch(`${baseUrl}/api/users`, {
    headers: { Cookie: newCookie },
  });
  assert.equal(blockedDashboardApi.status, 403);
  assert.equal((await blockedDashboardApi.json()).code, 'PASSWORD_CHANGE_REQUIRED');

  const changedRes = await fetch(`${baseUrl}/api/auth/change-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: newCookie },
    body: JSON.stringify({ currentPassword: 'TempUser#2026', newPassword: 'PersonalPass#2026' }),
  });
  assert.equal(changedRes.status, 200);
  const updatedCookie = changedRes.headers.get('set-cookie').split(';')[0];
  const unlockedRes = await fetch(`${baseUrl}/api/users`, {
    headers: { Cookie: updatedCookie },
  });
  assert.equal(unlockedRes.status, 200);

  // Non-Platform-Admin cannot change user email directly or request email OTP
  const directEmailEdit = await fetch(`${baseUrl}/api/users/${createdId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Cookie: mgrCookie },
    body: JSON.stringify({ displayName: 'New Staff', email: 'other@puriwushu.org' }),
  });
  assert.equal(directEmailEdit.status, 403);

  const nonPaOtp = await fetch(`${baseUrl}/api/users/${createdId}/email-change/request`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: mgrCookie },
    body: JSON.stringify({ newEmail: 'changed@puriwushu.org' }),
  });
  assert.equal(nonPaOtp.status, 403);

  // Platform Admin logs in -> requests OTP to new email -> verifies -> updates email
  const paLogin = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'pa@puriwushu.org', password: 'StrongPass#2026' }),
  });
  const paCookie = paLogin.headers.get('set-cookie').split(';')[0];

  const dupEmailChange = await fetch(`${baseUrl}/api/users/${createdId}/email-change/request`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: paCookie },
    body: JSON.stringify({ newEmail: 'staff1@puriwushu.org' }),
  });
  assert.equal(dupEmailChange.status, 409);

  const reqOtp = await fetch(`${baseUrl}/api/users/${createdId}/email-change/request`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: paCookie },
    body: JSON.stringify({ newEmail: 'verified@puriwushu.org' }),
  });
  assert.equal(reqOtp.status, 200);
  assert.equal(sentOtps[0].to, 'verified@puriwushu.org');

  const verifyOtp = await fetch(`${baseUrl}/api/users/${createdId}/email-change/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: paCookie },
    body: JSON.stringify({ newEmail: 'verified@puriwushu.org', otp: '739201' }),
  });
  assert.equal(verifyOtp.status, 200);
  assert.equal((await verifyOtp.json()).email, 'verified@puriwushu.org');

  // Fix 7: user managers cannot reset their own password or alter their own roles via Users routes
  const selfReset = await fetch(`${baseUrl}/api/users/staff_1/reset-password`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Cookie: mgrCookie },
    body: JSON.stringify({ newPassword: 'BypassOldPass#2026' }),
  });
  assert.equal(selfReset.status, 400);
  assert.match((await selfReset.json()).error, /My Account/);

  const selfUpdate = await fetch(`${baseUrl}/api/users/staff_1`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Cookie: mgrCookie },
    body: JSON.stringify({ displayName: 'Self Change', roleIds: [] }),
  });
  assert.equal(selfUpdate.status, 400);
  assert.match((await selfUpdate.json()).error, /My Account/);
});
