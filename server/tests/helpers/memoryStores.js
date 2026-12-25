import assert from 'node:assert/strict';
import http from 'node:http';
import bcrypt from 'bcryptjs';
import { createApp } from '../../src/app.js';
import { ALL_PERMISSION_CODES } from '../../src/config/permissionCatalog.js';
import { createRequireAuthSession } from '../../src/middleware/requireAuthSession.js';
import { createRolesRouter } from '../../src/routes/roles.js';
import { createUsersRouter } from '../../src/routes/users.js';
import { createAuthSessionService } from '../../src/services/authSessionService.js';

/**
 * Starts an in-memory HTTP test harness with shared usersRepo, rolesRepo, and cookie sign-in helper.
 */
export async function createInMemoryRbacHarness({
  roles: initialRoles = [],
  users: initialUsers = [],
  password = 'TestPassword#2026',
  tokenSecret = 'memory-rbac-test-secret-32-chars',
} = {}) {
  const passwordHash = await bcrypt.hash(password, 4);
  const roles = initialRoles.map((r) => ({ ...r }));
  const users = initialUsers.map((u) => ({
    passwordHash,
    isPlatformAdmin: false,
    isActive: true,
    mustChangePassword: false,
    tokenVersion: 0,
    roleIds: [],
    ...u,
  }));

  const resolvePermissionsForRoles = async (roleIds = []) => {
    const idSet = new Set(roleIds.map(String));
    const matched = roles.filter((r) => idSet.has(String(r._id)));
    if (matched.length !== idSet.size) return null;
    return Array.from(new Set(matched.flatMap((r) => r.permissions || [])));
  };

  const getAdminGuardSnapshot = async () => ({
    users: users.filter((u) => !u.isPlatformAdmin && u.isActive !== false),
    roles,
  });

  const authSessionService = createAuthSessionService({
    tokenSecret,
    findUserForLogin: async (email) => users.find((u) => u.email === email) || null,
    findUserByIdWithHash: async (uid) => users.find((u) => u._id === uid) || null,
    loadLiveUserById: async (uid) => {
      const user = users.find((x) => x._id === uid);
      if (!user) return null;
      if (user.isPlatformAdmin) {
        return { ...user, id: user._id, permissions: [...ALL_PERMISSION_CODES] };
      }
      const permissions = await resolvePermissionsForRoles(user.roleIds || []);
      return { ...user, id: user._id, permissions: permissions || [] };
    },
    touchLastLogin: async () => {},
    bumpUserTokenVersion: async (uid) => {
      const user = users.find((x) => x._id === uid);
      if (user) user.tokenVersion += 1;
    },
    updateUserPasswordHash: async (uid, nextHash) => {
      const user = users.find((x) => x._id === uid);
      if (user) {
        user.passwordHash = nextHash;
        user.tokenVersion += 1;
      }
    },
  });

  const rolesRepo = {
    listRoles: async () =>
      roles.map((r) => ({
        id: r._id,
        name: r.name,
        description: r.description || '',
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
      for (const user of users) user.roleIds = user.roleIds.filter((x) => x !== roleId);
      const idx = roles.findIndex((r) => r._id === roleId);
      if (idx >= 0) roles.splice(idx, 1);
    },
  };

  const usersRepo = {
    listUsers: async () => users.map((u) => ({ ...u, id: u._id })),
    findById: async (id) => users.find((u) => u._id === id) || null,
    findByEmail: async (email) => users.find((u) => u.email === email) || null,
    resolvePermissionsForRoles,
    getAdminGuardSnapshot,
    createUser: async (doc) => {
      const created = { ...doc, _id: `u_${users.length + 1}`, tokenVersion: 0 };
      users.push(created);
      return { ...created, id: created._id };
    },
    updateUser: async (id, update) => {
      const user = users.find((x) => x._id === id);
      if (!user) return;
      if (update.$set) Object.assign(user, update.$set);
      if (update.$inc?.tokenVersion) user.tokenVersion += update.$inc.tokenVersion;
    },
    deleteUser: async (id) => {
      const idx = users.findIndex((x) => x._id === id);
      if (idx >= 0) users.splice(idx, 1);
    },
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
  const baseUrl = `http://127.0.0.1:${server.address().port}`;

  const signIn = async (email, loginPassword = password) => {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email, password: loginPassword }),
    });
    assert.equal(res.status, 200);
    return res.headers.get('set-cookie').split(';')[0];
  };

  return {
    server,
    baseUrl,
    users,
    roles,
    signIn,
    close: () =>
      new Promise((resolve, reject) => server.close((err) => (err ? reject(err) : resolve()))),
  };
}
