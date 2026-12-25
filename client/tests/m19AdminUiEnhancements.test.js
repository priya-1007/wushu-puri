import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { createServer } from 'vite';
import {
  groupAndFilterPermissionScreens,
  groupGrantedPermissionsByCard,
} from '../src/features/admin/access/permissionGrouping.js';

const CLIENT_ROOT = path.resolve(import.meta.dirname, '..');

test('groupAndFilterPermissionScreens groups cards cleanly and filters by category and search keyword', () => {
  const sampleScreens = [
    { word: 'home', category: 'One', actions: ['view', 'edit'] },
    { word: 'albums', category: 'Many', actions: ['view', 'create', 'edit', 'hide', 'delete'] },
    {
      word: 'gallery_photos',
      category: 'Many',
      actions: ['view', 'create', 'edit', 'hide', 'delete'],
    },
    { word: 'dojos', category: 'Many', actions: ['view', 'create', 'edit', 'hide', 'delete'] },
    { word: 'news', category: 'Many', actions: ['view', 'create', 'edit', 'hide', 'delete'] },
    { word: 'enquiries', category: 'Sent by visitors', actions: ['view', 'delete'] },
  ];

  const allGroups = groupAndFilterPermissionScreens(sampleScreens);
  assert.equal(allGroups.length, 5);

  const galleryMatches = groupAndFilterPermissionScreens(sampleScreens, { searchQuery: 'Gallery' });
  assert.equal(galleryMatches.length, 1);
  assert.equal(galleryMatches[0].cards.length, 2);

  const trainingCentres = groupAndFilterPermissionScreens(sampleScreens, {
    category: 'dojos',
    searchQuery: 'Training Centres',
  });
  assert.equal(trainingCentres.length, 1);
  assert.equal(trainingCentres[0].cards[0].word, 'dojos');

  const noResults = groupAndFilterPermissionScreens(sampleScreens, {
    category: 'gallery',
    searchQuery: 'News',
  });
  assert.equal(noResults.length, 0);
});

test('Module 1-7 Admin UI components render login controls, first-login modal, card permissions, full-height shell, and dark toggle via SSR', async () => {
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

    const { default: AdminLoginPage } = await vite.ssrLoadModule(
      '/src/features/admin/auth/AdminLoginPage.jsx',
    );
    const { default: FirstLoginPasswordModal } = await vite.ssrLoadModule(
      '/src/features/admin/auth/FirstLoginPasswordModal.jsx',
    );
    const { default: AdminLayoutShell } = await vite.ssrLoadModule(
      '/src/features/admin/layout/AdminLayoutShell.jsx',
    );
    const { default: AdminDashboardPage } = await vite.ssrLoadModule(
      '/src/features/admin/AdminDashboardPage.jsx',
    );
    const { default: UserEditorModal } = await vite.ssrLoadModule(
      '/src/features/admin/access/UserEditorModal.jsx',
    );
    const { default: PermissionGroupAccordion } = await vite.ssrLoadModule(
      '/src/features/admin/access/PermissionGroupAccordion.jsx',
    );
    const { default: ForgotPasswordModal } = await vite.ssrLoadModule(
      '/src/features/admin/auth/ForgotPasswordModal.jsx',
    );
    const { default: MyAccountPage } = await vite.ssrLoadModule(
      '/src/features/admin/auth/MyAccountPage.jsx',
    );
    const catalogMod = await import('../../server/src/config/permissionCatalog.js');
    const groupedAll = groupAndFilterPermissionScreens(catalogMod.PERMISSION_SCREEN_SPECS);
    const totalCards = groupedAll.reduce((sum, g) => sum + g.cards.length, 0);
    assert.equal(totalCards, catalogMod.PERMISSION_SCREEN_SPECS.length);
    assert.equal(groupGrantedPermissionsByCard(['news.view', 'news.edit']).length, 1);

    const loginHtml = renderToString(
      React.createElement(
        MemoryRouter,
        null,
        React.createElement(AdminLoginPage, {
          currentUser: null,
          isDark: true,
          onToggleTheme: () => {},
        }),
      ),
    );
    assert.ok(loginHtml.includes('Association Admin'));
    assert.ok(loginHtml.includes('Platform Admin'));
    assert.ok(loginHtml.includes('Remember me'));
    assert.ok(loginHtml.includes('Forgot password?'));
    assert.ok(loginHtml.includes('Show Password'));
    assert.ok(loginHtml.includes('Light Mode'));

    const myAccountHtml = renderToString(
      React.createElement(MyAccountPage, {
        currentUser: {
          displayName: 'Association Admin',
          email: 'assoc@puriwushu.org',
          isPlatformAdmin: false,
          roles: [{ id: 'r1', name: 'Association Admin' }],
          permissions: ['home.view', 'news.view', 'news.create', 'events.view'],
        },
        onLogout: () => {},
      }),
    );
    assert.ok(myAccountHtml.includes('Home Page Sections'));
    assert.ok(myAccountHtml.includes('News Articles'));
    assert.ok(myAccountHtml.includes('Events Directory'));
    assert.equal(myAccountHtml.includes('Website Settings'), false);
    assert.equal(myAccountHtml.includes('Platform Admin Only'), false);

    const assocDashboardHtml = renderToString(
      React.createElement(
        MemoryRouter,
        null,
        React.createElement(AdminDashboardPage, {
          currentUser: {
            displayName: 'Association Admin',
            isPlatformAdmin: false,
            roles: [{ name: 'Association Admin' }],
            permissions: ['users.view', 'roles.view'],
          },
          navGroups: [
            {
              heading: 'Users & Roles',
              items: [
                { label: 'Roles', to: '/admin/roles' },
                { label: 'Users', to: '/admin/users' },
              ],
            },
          ],
        }),
      ),
    );
    assert.ok(assocDashboardHtml.includes('Access Management'));
    assert.equal(assocDashboardHtml.includes('Platform Admin'), false);
    assert.equal(assocDashboardHtml.includes('Website Settings'), false);

    const roleEditorSrc = fs.readFileSync(
      path.join(CLIENT_ROOT, 'src', 'features', 'admin', 'access', 'RoleEditorPage.jsx'),
      'utf8',
    );
    assert.ok(roleEditorSrc.includes("cat.key !== 'settings'"));

    const firstLoginHtml = renderToString(
      React.createElement(FirstLoginPasswordModal, {
        currentUser: { displayName: 'New Coach', mustChangePassword: true },
      }),
    );
    assert.ok(firstLoginHtml.includes('Create Your New Password'));
    assert.ok(firstLoginHtml.includes('Show Initial / Temporary Password'));

    const shellHtml = renderToString(
      React.createElement(
        MemoryRouter,
        null,
        React.createElement(
          AdminLayoutShell,
          {
            currentUser: { displayName: 'Staff User', isPlatformAdmin: false },
            navGroups: [
              { heading: 'Overview', items: [{ label: 'Dashboard', to: '/admin', end: true }] },
            ],
            isDark: false,
            onToggleTheme: () => {},
          },
          React.createElement(AdminDashboardPage, {
            currentUser: {
              displayName: 'Staff User',
              roles: [{ name: 'News Editor' }],
              permissions: ['news.view'],
            },
            navGroups: [
              {
                heading: 'Website Content',
                items: [{ label: 'News Articles', to: '/admin/cms/news' }],
              },
            ],
          }),
        ),
      ),
    );
    assert.ok(shellHtml.includes('lg:h-screen'));
    assert.ok(shellHtml.includes('min-w-0'));
    assert.ok(shellHtml.includes('Dark Mode'));
    assert.ok(shellHtml.includes('Welcome,') && shellHtml.includes('Staff User'));
    assert.ok(shellHtml.includes('News Articles'));

    const accordionHtml = renderToString(
      React.createElement(PermissionGroupAccordion, {
        group: {
          key: 'gallery',
          title: 'Gallery',
          cards: [
            {
              word: 'albums',
              title: 'Gallery Albums',
              subtitle: 'Photo album folders.',
              actions: ['view', 'create', 'edit', 'hide'],
            },
          ],
        },
        isExpanded: true,
        onToggleExpand: () => {},
        selectedPermissions: new Set(['albums.view', 'albums.create']),
        currentUser: { isPlatformAdmin: true, permissions: [] },
        onToggleCode: () => {},
        onToggleGroupAll: () => {},
      }),
    );
    assert.ok(accordionHtml.includes('Gallery Albums'));
    assert.ok(accordionHtml.includes('albums.view'));
    assert.ok(accordionHtml.includes('Select All'));
    assert.ok(accordionHtml.includes('Waiting to be shown'));

    const { default: ManyListScreen } = await vite.ssrLoadModule(
      '/src/features/admin/content/ManyListScreen.jsx',
    );
    const writerListHtml = renderToString(
      React.createElement(ManyListScreen, {
        title: 'News Articles',
        word: 'news',
        currentUser: { isPlatformAdmin: false, permissions: ['news.view', 'news.create'] },
        items: [{ _id: 'n1', headline: 'Draft Story', isHidden: true }],
        columns: [{ key: 'headline', label: 'Headline' }],
      }),
    );
    assert.ok(writerListHtml.includes('Waiting to be shown'));
    assert.ok(writerListHtml.includes('start hidden (Waiting to be shown)'));
    const searchFiltersCheck = fs.readFileSync(
      path.join(
        CLIENT_ROOT,
        'src',
        'features',
        'admin',
        'access',
        'PermissionSearchAndFilters.jsx',
      ),
      'utf8',
    );
    assert.ok(searchFiltersCheck.includes("'Select All'"));

    const forgotHtml = renderToString(
      React.createElement(ForgotPasswordModal, { initialEmail: 'staff@puriwushu.org' }),
    );
    assert.ok(forgotHtml.includes('Send Verification Code'));

    const nonPaEditHtml = renderToString(
      React.createElement(UserEditorModal, {
        mode: 'edit',
        initialUser: { id: 'u2', displayName: 'Coach', email: 'coach@puriwushu.org', roles: [] },
        roles: [
          { id: 'r1', name: 'Platform Admin', permissions: [] },
          { id: 'r2', name: 'News Editor', permissions: ['news.view'] },
        ],
        currentUser: { id: 'u1', isPlatformAdmin: false, permissions: ['news.view', 'users.edit'] },
      }),
    );
    assert.equal(nonPaEditHtml.includes('Platform Admin — Change Email'), false);
    assert.ok(nonPaEditHtml.includes('News Editor'));
    assert.equal(nonPaEditHtml.includes('>Platform Admin<'), false);

    const paEditHtml = renderToString(
      React.createElement(UserEditorModal, {
        mode: 'edit',
        initialUser: { id: 'u2', displayName: 'Coach', email: 'coach@puriwushu.org', roles: [] },
        roles: [{ id: 'r2', name: 'News Editor', permissions: ['news.view'] }],
        currentUser: { id: 'pa1', isPlatformAdmin: true, permissions: [] },
      }),
    );
    assert.ok(paEditHtml.includes('Platform Admin — Change Email (OTP Verified)'));
  } finally {
    await vite.close();
  }
});
