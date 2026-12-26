import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_PERMISSION_CODES } from '../src/config/permissionCatalog.js';
import { canManageUser } from '../src/services/permissionService.js';
import { createInMemoryRbacHarness } from './helpers/memoryStores.js';

const buildUserSafetyHarness = () =>
  createInMemoryRbacHarness({
    password: 'StrongPass#2026',
    tokenSecret: 'user-safety-secret-key-minimum-32-chars',
    roles: [
      { _id: 'r_assoc_admin', name: 'Association Admin', permissions: [...ALL_PERMISSION_CODES] },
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
      { _id: 'r_news_writer', name: 'News Writer', permissions: ['news.view', 'news.create'] },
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
        displayName: 'Association Admin',
        roleIds: ['r_assoc_admin'],
      },
      {
        _id: 'helper_edit',
        email: 'edithelper@puriwushu.org',
        displayName: 'Account Helper',
        roleIds: ['r_account_helper'],
      },
      {
        _id: 'helper_delete',
        email: 'delhelper@puriwushu.org',
        displayName: 'Toggle Helper',
        roleIds: ['r_toggle_helper'],
      },
      {
        _id: 'writer_1',
        email: 'writer@puriwushu.org',
        displayName: 'News Writer',
        roleIds: ['r_news_writer'],
      },
    ],
  });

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
  const ctx = await buildUserSafetyHarness();
  t.after(ctx.close);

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
