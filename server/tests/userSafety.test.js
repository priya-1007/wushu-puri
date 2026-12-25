import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import bcrypt from 'bcryptjs';
import { createApp } from '../src/app.js';
import { ALL_PERMISSION_CODES } from '../src/config/permissionCatalog.js';
import { createRequireAuthSession } from '../src/middleware/requireAuthSession.js';
import { createUsersRouter } from '../src/routes/users.js';
import { createAuthSessionService } from '../src/services/authSessionService.js';
import { canManageUser } from '../src/services/permissionService.js';

const startUserSafetyServer = async () => {
  const hash = await bcrypt.hash('StrongPass#2026', 4);
  const roles = [
    {
      _id: 'r_assoc_admin',
      name: 'Association Admin',
      permissions: [...ALL_PERMISSION_CODES],
    },
    {
      _id: 'r_account_helper',
      name: 'Account Helper',
      permissions: ['users.view', 'users.edit'],
    },
    {
      _id: 'r_toggle_helper',
      name: 'Toggle Helper',
      permissions: ['users.view', 'users.hide', 'users.delete'],
    },
    {
      _id: 'r_news_writer',
      name: 'News Writer',
      permissions: ['news.view', 'news.create'],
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
      _id: 'assoc_1',
      email: 'assoc@puriwushu.org',
      displayName: 'Association Admin',
      passwordHash: hash,
      isPlatformAdmin: false,
      isActive: true,
      mustChangePassword: false,
      tokenVersion: 0,
      roleIds: ['r_assoc_admin'],
    },
    {
      _id: 'helper_edit',
      email: 'edithelper@puriwushu.org',
      displayName: 'Account Helper',
      passwordHash: hash,
      isPlatformAdmin: false,
      isActive: true,
      mustChangePassword: false,
      tokenVersion: 0,
      roleIds: ['r_account_helper'],
    },
    {
      _id: 'helper_delete',
      email: 'delhelper@puriwushu.org',
      displayName: 'Toggle Helper',
      passwordHash: hash,
      isPlatformAdmin: false,
      isActive: true,
      mustChangePassword: false,
      tokenVersion: 0,
      roleIds: ['r_toggle_helper'],
    },
    {
      _id: 'writer_1',
      email: 'writer@puriwushu.org',
      displayName: 'News Writer',
      passwordHash: hash,
      isPlatformAdmin: false,
      isActive: true,
      mustChangePassword: false,
      tokenVersion: 0,
      roleIds: ['r_news_writer'],
    },
  ];

  const resolvePermissionsForRoles = async (roleIds = []) => {
    const idSet = new Set(roleIds.map(String));
    const matched = roles.filter((r) => idSet.has(String(r._id)));
    if (matched.length !== idSet.size) return null;
    return Array.from(new Set(matched.flatMap((r) => r.permissions || [])));
  };

  const authSessionService = createAuthSessionService({
    tokenSecret: 'user-safety-secret-key-minimum-32-chars',
    findUserForLogin: async (email) => users.find((u) => u.email === email) || null,
    findUserByIdWithHash: async (uid) => users.find((u) => u._id === uid) || null,
    loadLiveUserById: async (uid) => {
      const u = users.find((x) => x._id === uid);
      if (!u) return null;
      if (u.isPlatformAdmin) return { ...u, id: u._id, permissions: [...ALL_PERMISSION_CODES] };
      const permissions = await resolvePermissionsForRoles(u.roleIds || []);
      return { ...u, id: u._id, permissions: permissions || [] };
    },
    touchLastLogin: async () => {},
    bumpUserTokenVersion: async (uid) => {
      const u = users.find((x) => x._id === uid);
      if (u) u.tokenVersion += 1;
    },
    updateUserPasswordHash: async (uid, passwordHash) => {
      const u = users.find((x) => x._id === uid);
      if (u) {
        u.passwordHash = passwordHash;
        u.tokenVersion += 1;
      }
    },
  });

  const usersRepo = {
    listUsers: async () => users.map((u) => ({ ...u, id: u._id })),
    findById: async (id) => users.find((u) => u._id === id) || null,
    findByEmail: async (email) => users.find((u) => u.email === email) || null,
    resolvePermissionsForRoles,
    createUser: async (doc) => {
      const created = { ...doc, _id: `u_${users.length + 1}`, tokenVersion: 0 };
      users.push(created);
      return { ...created, id: created._id };
    },
    updateUser: async (id, update) => {
      const u = users.find((x) => x._id === id);
      if (!u) return;
      if (update.$set) Object.assign(u, update.$set);
      if (update.$inc?.tokenVersion) u.tokenVersion += update.$inc.tokenVersion;
    },
    deleteUser: async (id) => {
      const idx = users.findIndex((x) => x._id === id);
      if (idx >= 0) users.splice(idx, 1);
    },
  };

  const requireAuthSession = createRequireAuthSession(authSessionService);
  const app = createApp({
    authSessionService,
    usersRouter: createUsersRouter({ requireAuthSession, usersRepo }),
  });

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const signIn = async (email) => {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email, password: 'StrongPass#2026' }),
    });
    assert.equal(res.status, 200);
    return res.headers.get('set-cookie').split(';')[0];
  };

  return { server, baseUrl, signIn, users };
};

test('canManageUser permits Platform Admin and subset holders, blocks weaker actors', () => {
  assert.equal(canManageUser({ isPlatformAdmin: true, permissions: [] }, ['news.edit']), true);
  assert.equal(
    canManageUser(
      { isPlatformAdmin: false, isActive: true, permissions: ['users.edit', 'news.view'] },
      ['news.view'],
    ),
    true,
  );
  assert.equal(
    canManageUser({ isPlatformAdmin: false, isActive: true, permissions: ['users.edit'] }, [
      'news.view',
    ]),
    false,
  );
});

test('Fix 1: weaker user managers cannot reset, strip roles, disable, or delete stronger admins', async (t) => {
  const ctx = await startUserSafetyServer();
  t.after(() => ctx.server.close());

  const editHelperCookie = await ctx.signIn('edithelper@puriwushu.org');
  const resetRes = await fetch(`${ctx.baseUrl}/api/users/assoc_1/reset-password`, {
    method: 'PATCH',
    headers: { 'content-type': 'application/json', cookie: editHelperCookie },
    body: JSON.stringify({ newPassword: 'HijackPass#2026' }),
  });
  assert.equal(resetRes.status, 403);
  const resetData = await resetRes.json();
  assert.equal(resetData.error, "You can't change an account that has permissions you don't have.");

  const stripRolesRes = await fetch(`${ctx.baseUrl}/api/users/assoc_1`, {
    method: 'PUT',
    headers: { 'content-type': 'application/json', cookie: editHelperCookie },
    body: JSON.stringify({ displayName: 'Compromised', roleIds: [] }),
  });
  assert.equal(stripRolesRes.status, 403);
  const stripData = await stripRolesRes.json();
  assert.equal(stripData.error, "You can't change an account that has permissions you don't have.");
  assert.deepEqual(ctx.users.find((u) => u._id === 'assoc_1').roleIds, ['r_assoc_admin']);

  const toggleHelperCookie = await ctx.signIn('delhelper@puriwushu.org');
  const disableRes = await fetch(`${ctx.baseUrl}/api/users/assoc_1/visibility`, {
    method: 'PATCH',
    headers: { 'content-type': 'application/json', cookie: toggleHelperCookie },
    body: JSON.stringify({ isActive: false }),
  });
  assert.equal(disableRes.status, 403);
  assert.equal(ctx.users.find((u) => u._id === 'assoc_1').isActive, true);

  const deleteRes = await fetch(`${ctx.baseUrl}/api/users/assoc_1`, {
    method: 'DELETE',
    headers: { cookie: toggleHelperCookie },
  });
  assert.equal(deleteRes.status, 403);
  assert.ok(ctx.users.find((u) => u._id === 'assoc_1'));

  // Full Association Admin can manage weaker writer account cleanly.
  const assocCookie = await ctx.signIn('assoc@puriwushu.org');
  const okDisable = await fetch(`${ctx.baseUrl}/api/users/writer_1/visibility`, {
    method: 'PATCH',
    headers: { 'content-type': 'application/json', cookie: assocCookie },
    body: JSON.stringify({ isActive: false }),
  });
  assert.equal(okDisable.status, 200);
});
