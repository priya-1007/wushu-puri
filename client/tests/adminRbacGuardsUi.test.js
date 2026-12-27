import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { createServer } from 'vite';
import { buildAdminNavGroups } from '../src/features/admin/layout/adminNavigationConfig.js';
import {
  canAssignPermissionsSubset,
  hasAdminPermission,
} from '../src/services/adminAccessService.js';

const CLIENT_ROOT = path.resolve(import.meta.dirname, '..');

test('sidebar groups and permission checks filter strictly by permission codes and never role names', () => {
  const volunteer = {
    id: 'u1',
    isPlatformAdmin: false,
    isActive: true,
    roles: [{ id: 'r1', name: 'Media Volunteer' }],
    permissions: ['albums.view', 'gallery_photos.view'],
  };

  const navGroups = buildAdminNavGroups(volunteer, {
    cmsItems: [
      { label: 'Albums', to: '/admin/albums', perm: 'albums.view' },
      { label: 'News', to: '/admin/news', perm: 'news.view' },
    ],
  });

  const allLabels = navGroups.flatMap((g) => g.items.map((i) => i.label));
  assert.deepEqual(allLabels, ['Dashboard', 'Albums', 'My Account']);
  assert.equal(allLabels.includes('Audit Log'), false);
  assert.equal(hasAdminPermission(volunteer, 'settings.edit'), false);

  const platformAdmin = { id: 'pa', isPlatformAdmin: true, isActive: true, permissions: [] };
  const paGroups = buildAdminNavGroups(platformAdmin);
  const paLabels = paGroups.flatMap((g) => g.items.map((i) => i.label));
  assert.ok(paLabels.includes('Dashboard'));
  assert.ok(paLabels.includes('Website Settings'));
  assert.ok(paLabels.includes('Audit Log'));
  assert.ok(paLabels.includes('Roles'));
  assert.ok(paLabels.includes('Users'));
  assert.ok(paLabels.includes('My Account'));

  assert.equal(canAssignPermissionsSubset(volunteer, ['albums.view']), true);
  assert.equal(canAssignPermissionsSubset(volunteer, ['albums.view', 'news.delete']), false);
});

test('DirectUrlPermissionGuard renders exact unauthorized message and permits authorized users', async () => {
  const vite = await createServer({
    root: CLIENT_ROOT,
    logLevel: 'silent',
    server: { middlewareMode: true },
    appType: 'custom',
  });

  try {
    const React = await import('react');
    const { renderToString } = await import('react-dom/server');
    const { MemoryRouter } = await import('react-router-dom');
    const { default: Guard } = await vite.ssrLoadModule(
      '/src/features/admin/layout/DirectUrlPermissionGuard.jsx',
    );

    const deniedHtml = renderToString(
      React.createElement(
        MemoryRouter,
        null,
        React.createElement(
          Guard,
          {
            currentUser: { isPlatformAdmin: false, permissions: ['news.view'] },
            permission: 'roles.view',
          },
          React.createElement('div', null, 'Secret Roles Panel'),
        ),
      ),
    );
    assert.ok(
      deniedHtml.includes('You don&#x27;t have permission to view this page.') ||
        deniedHtml.includes("You don't have permission to view this page."),
    );
    assert.equal(deniedHtml.includes('Secret Roles Panel'), false);

    const allowedHtml = renderToString(
      React.createElement(
        MemoryRouter,
        null,
        React.createElement(
          Guard,
          {
            currentUser: { isPlatformAdmin: false, permissions: ['roles.view'] },
            permission: 'roles.view',
          },
          React.createElement('div', null, 'Secret Roles Panel'),
        ),
      ),
    );
    assert.ok(allowedHtml.includes('Secret Roles Panel'));

    const { default: PlatformAuditLogPage } = await vite.ssrLoadModule(
      '/src/features/admin/settings/PlatformAuditLogPage.jsx',
    );
    const deniedAuditHtml = renderToString(
      React.createElement(
        MemoryRouter,
        null,
        React.createElement(
          Guard,
          {
            currentUser: { isPlatformAdmin: false, permissions: ['users.view', 'roles.view'] },
            requirePlatformAdmin: true,
          },
          React.createElement(PlatformAuditLogPage),
        ),
      ),
    );
    assert.ok(
      deniedAuditHtml.includes('You don&#x27;t have permission to view this page.') ||
        deniedAuditHtml.includes("You don't have permission to view this page."),
    );
    assert.equal(deniedAuditHtml.includes('Platform-Admin activity trail'), false);

    const allowedAuditHtml = renderToString(
      React.createElement(
        MemoryRouter,
        null,
        React.createElement(
          Guard,
          { currentUser: { isPlatformAdmin: true, permissions: [] }, requirePlatformAdmin: true },
          React.createElement(PlatformAuditLogPage),
        ),
      ),
    );
    assert.ok(allowedAuditHtml.includes('Audit Log'));
  } finally {
    await vite.close();
  }
});

test('RoleEditorPage matrix never exposes My Account or Website Settings rows', () => {
  const catalogSource = fs.readFileSync(
    path.join(CLIENT_ROOT, '..', 'server', 'src', 'config', 'permissionCatalog.js'),
    'utf8',
  );
  assert.equal(catalogSource.includes("'settings'"), false);
  assert.equal(catalogSource.includes('my_account'), false);
});
