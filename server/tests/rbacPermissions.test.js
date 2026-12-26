import assert from 'node:assert/strict';
import test from 'node:test';
import { createInMemoryRbacHarness } from './helpers/memoryStores.js';

const buildRbacHarness = () =>
  createInMemoryRbacHarness({
    password: 'RbacSecret#2026',
    tokenSecret: 'test-rbac-secret-0123456789abcdef',
    roles: [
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
    ],
    users: [
      {
        _id: 'u_coord',
        email: 'coord@puriwushu.org',
        displayName: 'Coordinator',
        roleIds: ['r_limited'],
      },
      { _id: 'u_vol', email: 'vol@puriwushu.org', displayName: 'Volunteer', roleIds: ['r_media'] },
    ],
  });

test('RBAC enforces live subset guard, blocks privilege escalation, and strips deleted roles without deleting users', async (t) => {
  const { baseUrl, users, signIn, close } = await buildRbacHarness();
  t.after(close);

  // Volunteer cannot access roles endpoint (403)
  const volCookie = await signIn('vol@puriwushu.org');
  const forbiddenRoles = await fetch(`${baseUrl}/api/roles`, { headers: { Cookie: volCookie } });
  assert.equal(forbiddenRoles.status, 403);

  // Coordinator tries creating role with news.delete (which coordinator does NOT hold!) -> 403 subset guard
  const coordCookie = await signIn('coord@puriwushu.org');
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
  const readerCookie = await signIn('reader@puriwushu.org', 'ReaderPass#2026');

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
