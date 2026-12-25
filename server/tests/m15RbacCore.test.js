import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import bcrypt from 'bcryptjs';
import { createApp } from '../src/app.js';
import { createRequireAuthSession } from '../src/middleware/requireAuthSession.js';
import { createRolesRouter } from '../src/routes/roles.js';
import { createUsersRouter } from '../src/routes/users.js';
import { createAuthSessionService } from '../src/services/authSessionService.js';

const startRbacServer = async () => {
  const hash = await bcrypt.hash('RbacSecret#2026', 4);
  const roles = [
    {
      _id: 'r_limited',
      name: 'Role Coordinator',
      nameLower: 'role coordinator',
      description: 'Can manage roles and view news only.',
      permissions: [
        'roles.view',
        'roles.create',
        'roles.edit',
        'roles.delete',
        'news.view',
        'users.view',
        'users.create',
      ],
    },
    {
      _id: 'r_media',
      name: 'Media Volunteer',
      nameLower: 'media volunteer',
      description: 'Adds and changes gallery photos only.',
      permissions: [
        'albums.view',
        'gallery_photos.view',
        'gallery_photos.create',
        'gallery_photos.edit',
      ],
    },
  ];
  const users = [
    {
      _id: 'u_coord',
      email: 'coord@puriwushu.org',
      displayName: 'Coordinator',
      passwordHash: hash,
      isPlatformAdmin: false,
      isActive: true,
      tokenVersion: 0,
      roleIds: ['r_limited'],
    },
    {
      _id: 'u_vol',
      email: 'vol@puriwushu.org',
      displayName: 'Volunteer',
      passwordHash: hash,
      isPlatformAdmin: false,
      isActive: true,
      tokenVersion: 0,
      roleIds: ['r_media'],
    },
  ];

  const resolvePermissionsForRoles = async (roleIds = []) => {
    const matched = roles.filter((r) => roleIds.includes(r._id));
    if (matched.length !== new Set(roleIds).size) return null;
    return Array.from(new Set(matched.flatMap((r) => r.permissions || [])));
  };

  const authSessionService = createAuthSessionService({
    tokenSecret: 'test-rbac-secret-0123456789',
    findUserForLogin: async (email) => users.find((u) => u.email === email) || null,
    loadLiveUserById: async (uid) => {
      const user = users.find((u) => u._id === uid);
      if (!user) return null;
      const permissions = await resolvePermissionsForRoles(user.roleIds);
      return { ...user, id: user._id, permissions: permissions || [] };
    },
    touchLastLogin: async () => {},
  });

  const rolesRepo = {
    listRoles: async () =>
      roles.map((r) => ({
        id: r._id,
        name: r.name,
        description: r.description,
        permissions: r.permissions,
        assignedUsersCount: users.filter((u) => u.roleIds.includes(r._id)).length,
      })),
    findById: async (id) => roles.find((r) => r._id === id) || null,
    findByNameLower: async (nl) => roles.find((r) => r.nameLower === nl) || null,
    createRole: async (doc) => {
      const row = { _id: `r_${roles.length + 1}`, ...doc };
      roles.push(row);
      return { id: row._id, ...row };
    },
    updateRole: async (id, updates) => {
      const idx = roles.findIndex((r) => r._id === id);
      if (idx === -1) return null;
      roles[idx] = { ...roles[idx], ...updates };
      return { id: roles[idx]._id, ...roles[idx] };
    },
    countAssignedUsers: async (roleId) => users.filter((u) => u.roleIds.includes(roleId)).length,
    deleteRoleAndStripUsers: async (roleId) => {
      for (const user of users) {
        user.roleIds = user.roleIds.filter((id) => id !== roleId);
      }
      const idx = roles.findIndex((r) => r._id === roleId);
      if (idx !== -1) roles.splice(idx, 1);
    },
  };

  const usersRepo = {
    listUsers: async () => users,
    findById: async (id) => users.find((u) => u._id === id) || null,
    findByEmail: async (email) => users.find((u) => u.email === email) || null,
    resolvePermissionsForRoles,
    createUser: async (doc) => {
      const row = { _id: `u_${users.length + 1}`, ...doc };
      users.push(row);
      return { id: row._id, ...row };
    },
    updateUser: async () => {},
    deleteUser: async () => {},
  };

  const requireAuthSession = createRequireAuthSession(authSessionService);
  const app = createApp({
    clientUrl: 'http://localhost:5173',
    authSessionService,
    rolesRouter: createRolesRouter({ requireAuthSession, rolesRepo }),
    usersRouter: createUsersRouter({ requireAuthSession, usersRepo }),
  });

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  return {
    baseUrl: `http://127.0.0.1:${port}`,
    users,
    roles,
    close: () =>
      new Promise((resolve, reject) => server.close((err) => (err ? reject(err) : resolve()))),
  };
};

test('RBAC enforces live subset guard, blocks privilege escalation, and strips deleted roles without deleting users', async (t) => {
  const { baseUrl, users, close } = await startRbacServer();
  t.after(close);

  // Volunteer cannot access roles endpoint (403)
  const volLogin = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'vol@puriwushu.org', password: 'RbacSecret#2026' }),
  });
  const volCookie = volLogin.headers.get('set-cookie').split(';')[0];
  const forbiddenRoles = await fetch(`${baseUrl}/api/roles`, { headers: { Cookie: volCookie } });
  assert.equal(forbiddenRoles.status, 403);

  // Coordinator tries creating role with news.delete (which coordinator does NOT hold!) -> 403 subset guard
  const coordLogin = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'coord@puriwushu.org', password: 'RbacSecret#2026' }),
  });
  const coordCookie = coordLogin.headers.get('set-cookie').split(';')[0];

  const escalateRoleRes = await fetch(`${baseUrl}/api/roles`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: coordCookie },
    body: JSON.stringify({
      name: 'Super Escalator',
      permissions: ['news.view', 'news.delete'],
    }),
  });
  assert.equal(escalateRoleRes.status, 403);

  // Coordinator tries creating a user assigned r_media (holding albums.view which coord lacks!) -> 403
  const escalateUserRes = await fetch(`${baseUrl}/api/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: coordCookie },
    body: JSON.stringify({
      email: 'newvol@puriwushu.org',
      displayName: 'New Vol',
      password: 'NewVolPass#2026',
      roleIds: ['r_media'],
    }),
  });
  assert.equal(escalateUserRes.status, 403);

  // Coordinator succeeds creating arbitrary custom role within own permissions
  const validRoleRes = await fetch(`${baseUrl}/api/roles`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: coordCookie },
    body: JSON.stringify({
      name: 'Coastal Match Reader',
      description: 'Reads news only.',
      permissions: ['news.view'],
    }),
  });
  assert.equal(validRoleRes.status, 201);
  const { role: readerRole } = await validRoleRes.json();

  // Fix 2: Coordinator cannot delete r_media because r_media holds permissions Coordinator lacks -> 403
  const forbiddenDeleteMediaRes = await fetch(`${baseUrl}/api/roles/r_media?confirm=true`, {
    method: 'DELETE',
    headers: { Cookie: coordCookie },
  });
  assert.equal(forbiddenDeleteMediaRes.status, 403);

  // Assign Coastal Match Reader (whose permissions Coordinator holds) to a user, then test 409 + confirm=true
  const createReaderUserRes = await fetch(`${baseUrl}/api/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: coordCookie },
    body: JSON.stringify({
      email: 'reader@puriwushu.org',
      displayName: 'Match Reader',
      password: 'ReaderPass#2026',
      roleIds: [readerRole.id],
    }),
  });
  assert.equal(createReaderUserRes.status, 201);
  const { user: readerUser } = await createReaderUserRes.json();

  const readerLogin = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'reader@puriwushu.org', password: 'ReaderPass#2026' }),
  });
  const readerCookie = readerLogin.headers.get('set-cookie').split(';')[0];

  // Deleting assigned role without confirm=true warns cleanly (409 + count)
  const deletePromptRes = await fetch(`${baseUrl}/api/roles/${readerRole.id}`, {
    method: 'DELETE',
    headers: { Cookie: coordCookie },
  });
  assert.equal(deletePromptRes.status, 409);
  const promptBody = await deletePromptRes.json();
  assert.equal(promptBody.assignedUsersCount, 1);

  // Deleting with confirm=true strips roleId from user while keeping account intact!
  const deleteConfirmRes = await fetch(`${baseUrl}/api/roles/${readerRole.id}?confirm=true`, {
    method: 'DELETE',
    headers: { Cookie: coordCookie },
  });
  assert.equal(deleteConfirmRes.status, 200);
  const updatedReader = users.find((u) => u._id === readerUser.id);
  assert.ok(updatedReader);
  assert.deepEqual(updatedReader.roleIds, []);

  // Immediate live effect: reader now holds zero permissions on next /me request
  const readerMeAfterDelete = await fetch(`${baseUrl}/api/auth/me`, {
    headers: { Cookie: readerCookie },
  });
  assert.equal(readerMeAfterDelete.status, 200);
  assert.deepEqual((await readerMeAfterDelete.json()).user.permissions, []);
});
