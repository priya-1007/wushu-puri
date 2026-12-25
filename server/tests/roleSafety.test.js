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

const startRoleSafetyServer = async () => {
  const hash = await bcrypt.hash('RoleSafety#2026', 4);
  const roles = [
    {
      _id: 'r_assoc',
      name: 'Association Admin',
      nameLower: 'association admin',
      permissions: [...ALL_PERMISSION_CODES],
    },
    {
      _id: 'r_role_helper',
      name: 'Role Helper',
      nameLower: 'role helper',
      permissions: ['roles.view', 'roles.edit', 'roles.delete'],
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
      displayName: 'District Head',
      passwordHash: hash,
      isPlatformAdmin: false,
      isActive: true,
      mustChangePassword: false,
      tokenVersion: 0,
      roleIds: ['r_assoc'],
    },
    {
      _id: 'u_role_helper',
      email: 'rolehelper@puriwushu.org',
      displayName: 'Role Helper',
      passwordHash: hash,
      isPlatformAdmin: false,
      isActive: true,
      mustChangePassword: false,
      tokenVersion: 0,
      roleIds: ['r_role_helper'],
    },
  ];

  const resolvePermissionsForRoles = async (roleIds = []) => {
    const idSet = new Set(roleIds.map(String));
    const matched = roles.filter((r) => idSet.has(String(r._id)));
    if (matched.length !== idSet.size) return null;
    return Array.from(new Set(matched.flatMap((r) => r.permissions || [])));
  };

  const authSessionService = createAuthSessionService({
    tokenSecret: 'role-safety-secret-key-minimum-32-chars',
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
  });

  const getAdminGuardSnapshot = async () => ({
    users: users.filter((u) => !u.isPlatformAdmin && u.isActive !== false),
    roles,
  });

  const rolesRepo = {
    listRoles: async () =>
      roles.map((r) => ({
        id: r._id,
        name: r.name,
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
    getAdminGuardSnapshot,
    deleteRoleAndStripUsers: async (roleId) => {
      for (const u of users) u.roleIds = u.roleIds.filter((x) => x !== roleId);
      const idx = roles.findIndex((r) => r._id === roleId);
      if (idx >= 0) roles.splice(idx, 1);
    },
  };

  const usersRepo = {
    listUsers: async () => users,
    findById: async (id) => users.find((u) => u._id === id) || null,
    findByEmail: async (email) => users.find((u) => u.email === email) || null,
    resolvePermissionsForRoles,
    getAdminGuardSnapshot,
    updateUser: async (id, update) => {
      const u = users.find((x) => x._id === id);
      if (u && update.$set) Object.assign(u, update.$set);
    },
    deleteUser: async (id) => {
      const idx = users.findIndex((x) => x._id === id);
      if (idx >= 0) users.splice(idx, 1);
    },
  };

  const requireAuthSession = createRequireAuthSession(authSessionService);
  const app = createApp({
    authSessionService,
    rolesRouter: createRolesRouter({ requireAuthSession, rolesRepo }),
    usersRouter: createUsersRouter({ requireAuthSession, usersRepo }),
  });

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const signIn = async (email) => {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email, password: 'RoleSafety#2026' }),
    });
    assert.equal(res.status, 200);
    return res.headers.get('set-cookie').split(';')[0];
  };

  return { server, baseUrl, signIn, roles };
};

test('Fix 2: role helper gets 403 cutting or deleting stronger role, and last full admin cannot be locked out', async (t) => {
  const ctx = await startRoleSafetyServer();
  t.after(() => ctx.server.close());

  const helperCookie = await ctx.signIn('rolehelper@puriwushu.org');
  const cutRes = await fetch(`${ctx.baseUrl}/api/roles/r_assoc`, {
    method: 'PUT',
    headers: { 'content-type': 'application/json', cookie: helperCookie },
    body: JSON.stringify({ name: 'Association Admin', permissions: ['roles.view'] }),
  });
  assert.equal(cutRes.status, 403);
  assert.equal(
    ctx.roles.find((r) => r._id === 'r_assoc').permissions.length,
    ALL_PERMISSION_CODES.length,
  );

  const deleteRes = await fetch(`${ctx.baseUrl}/api/roles/r_assoc?confirm=true`, {
    method: 'DELETE',
    headers: { cookie: helperCookie },
  });
  assert.equal(deleteRes.status, 403);
  assert.ok(ctx.roles.find((r) => r._id === 'r_assoc'));

  // Non-Platform-Admin Association Admin still cannot strip their own admin role and lock out admins.
  const assocCookie = await ctx.signIn('assoc@puriwushu.org');
  const assocSelfStripRes = await fetch(`${ctx.baseUrl}/api/roles/r_assoc`, {
    method: 'PUT',
    headers: { 'content-type': 'application/json', cookie: assocCookie },
    body: JSON.stringify({
      name: 'Association Admin',
      permissions: ALL_PERMISSION_CODES.filter((c) => c !== 'roles.edit'),
    }),
  });
  assert.equal(assocSelfStripRes.status, 400);

  // Platform Admin skips the last-admin check so a stolen Association Admin account can be turned off immediately.
  const paCookie = await ctx.signIn('pa@puriwushu.org');
  const disableLastAdminRes = await fetch(`${ctx.baseUrl}/api/users/assoc_1/visibility`, {
    method: 'PATCH',
    headers: { 'content-type': 'application/json', cookie: paCookie },
    body: JSON.stringify({ isActive: false }),
  });
  assert.equal(disableLastAdminRes.status, 200);

  const reenableRes = await fetch(`${ctx.baseUrl}/api/users/assoc_1/visibility`, {
    method: 'PATCH',
    headers: { 'content-type': 'application/json', cookie: paCookie },
    body: JSON.stringify({ isActive: true }),
  });
  assert.equal(reenableRes.status, 200);

  const dropPermByPaRes = await fetch(`${ctx.baseUrl}/api/roles/r_assoc`, {
    method: 'PUT',
    headers: { 'content-type': 'application/json', cookie: paCookie },
    body: JSON.stringify({
      name: 'Association Admin',
      permissions: ALL_PERMISSION_CODES.filter((c) => c !== 'roles.edit'),
    }),
  });
  assert.equal(dropPermByPaRes.status, 200);

  const deleteLastAdminByPaRes = await fetch(`${ctx.baseUrl}/api/users/assoc_1`, {
    method: 'DELETE',
    headers: { cookie: paCookie },
  });
  assert.equal(deleteLastAdminByPaRes.status, 200);
});
