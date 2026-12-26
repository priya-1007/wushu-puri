import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_PERMISSION_CODES } from '../src/config/permissionCatalog.js';
import { createInMemoryRbacHarness } from './helpers/memoryStores.js';

const buildRoleSafetyHarness = () =>
  createInMemoryRbacHarness({
    password: 'RoleSafety#2026',
    tokenSecret: 'role-safety-secret-key-minimum-32-chars',
    roles: [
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
    ],
    users: [
      {
        _id: 'pa_1',
        email: 'pa@puriwushu.org',
        displayName: 'Platform Admin',
        isPlatformAdmin: true,
      },
      {
        _id: 'assoc_1',
        email: 'assoc@puriwushu.org',
        displayName: 'District Head',
        roleIds: ['r_assoc'],
      },
      {
        _id: 'u_role_helper',
        email: 'rolehelper@puriwushu.org',
        displayName: 'Role Helper',
        roleIds: ['r_role_helper'],
      },
    ],
  });

test('Fix 2: role helper gets 403 cutting or deleting stronger role, and last full admin cannot be locked out', async (t) => {
  const ctx = await buildRoleSafetyHarness();
  t.after(ctx.close);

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
