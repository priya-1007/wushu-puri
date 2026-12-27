import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import bcrypt from 'bcryptjs';
import { createApp } from '../src/app.js';
import { ALL_PERMISSION_CODES } from '../src/config/permissionCatalog.js';
import { createRequireAuthSession } from '../src/middleware/requireAuthSession.js';
import { createPublicContentService } from '../src/services/publicContentService.js';
import { createRolesRouter } from '../src/routes/roles.js';
import { createSettingsRouter } from '../src/routes/settings.js';
import { createAuthSessionService } from '../src/services/authSessionService.js';

const startE2EServer = async () => {
  const hash = await bcrypt.hash('SecurityE2E#2026', 4);
  const roles = [
    {
      _id: 'r_full_staff',
      name: 'Full Content Staff',
      nameLower: 'full content staff',
      permissions: [...ALL_PERMISSION_CODES],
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
      tokenVersion: 0,
      roleIds: [],
    },
    {
      _id: 'u_staff',
      email: 'staff@puriwushu.org',
      displayName: 'Full Staff',
      passwordHash: hash,
      isPlatformAdmin: false,
      isActive: true,
      tokenVersion: 0,
      roleIds: ['r_full_staff'],
    },
  ];
  let savedSettings = {
    settingsKey: 'default',
    themeColors: { oceanTeal: '#0F6B7A' },
    layoutMode: 'standard',
  };

  const authSessionService = createAuthSessionService({
    tokenSecret: 'test-m18-e2e-secret-0123456789',
    findUserForLogin: async (email) => users.find((u) => u.email === email) || null,
    loadLiveUserById: async (uid) => {
      const user = users.find((u) => u._id === uid);
      if (!user) return null;
      if (user.isPlatformAdmin)
        return { ...user, id: user._id, permissions: [...ALL_PERMISSION_CODES] };
      const permissions = Array.from(
        new Set(roles.filter((r) => user.roleIds.includes(r._id)).flatMap((r) => r.permissions)),
      );
      return { ...user, id: user._id, permissions };
    },
    touchLastLogin: async () => {},
  });

  const requireAuthSession = createRequireAuthSession(authSessionService);
  const settingsRepo = {
    findSettings: async () => savedSettings,
    saveSettings: async (updates) => {
      savedSettings = { ...savedSettings, ...updates };
      return savedSettings;
    },
  };
  const rolesRepo = {
    listRoles: async () => roles,
    findById: async (id) => roles.find((r) => r._id === id) || null,
    findByNameLower: async (nl) => roles.find((r) => r.nameLower === nl) || null,
    createRole: async (doc) => {
      const created = { _id: `r_${roles.length + 1}`, ...doc };
      roles.push(created);
      return { id: created._id, ...created };
    },
    countAssignedUsers: async () => 0,
    deleteRoleAndStripUsers: async () => {},
  };

  const publicContentService = createPublicContentService(async () => ({
    settings: savedSettings,
    oneSections: [
      {
        sectionKey: 'navbar_logo',
        content: {
          imageUrl: 'https://res.cloudinary.com/demo/image/upload/new-emblem.webp',
          imageAlt: 'New Emblem',
          organizationName: 'Puri District Wushu Association',
        },
      },
      {
        sectionKey: 'navbar',
        content: {
          navigationItems: [
            { label: 'Home', to: '/' },
            { label: 'Training Centres', to: '/explore-dojos' },
          ],
        },
      },
      {
        sectionKey: 'association_address',
        content: {
          formattedAddress: 'Grand Road, Puri',
          phoneAndEmailList: [{ emailAddress: 'info@puriwushu.org', showContact: true }],
          socialMediaLinks: [],
        },
      },
      {
        sectionKey: 'footer',
        content: {
          copyrightLegalWording: 'Copyright 2026 PWSA',
        },
      },
    ],
  }));

  const app = createApp({
    clientUrl: 'http://localhost:5173',
    publicContentService,
    authSessionService,
    settingsRouter: createSettingsRouter({ requireAuthSession, settingsRepo }),
    rolesRouter: createRolesRouter({ requireAuthSession, rolesRepo }),
  });

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  return {
    baseUrl: `http://127.0.0.1:${server.address().port}`,
    close: () =>
      new Promise((resolve, reject) => server.close((err) => (err ? reject(err) : resolve()))),
  };
};

test('Website Settings rejects non-Platform-Admin users holding all assignable permissions with 403 and updates for Platform Admin', async (t) => {
  const { baseUrl, close } = await startE2EServer();
  t.after(close);

  const staffLogin = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'staff@puriwushu.org', password: 'SecurityE2E#2026' }),
  });
  const staffCookie = staffLogin.headers.get('set-cookie').split(';')[0];

  const staffGetSettings = await fetch(`${baseUrl}/api/settings`, {
    headers: { Cookie: staffCookie },
  });
  assert.equal(staffGetSettings.status, 403);

  const staffPutSettings = await fetch(`${baseUrl}/api/settings`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Cookie: staffCookie },
    body: JSON.stringify({ layoutMode: 'compact' }),
  });
  assert.equal(staffPutSettings.status, 403);

  // Even a full staff user cannot create a role with settings.edit
  const badRoleRes = await fetch(`${baseUrl}/api/roles`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: staffCookie },
    body: JSON.stringify({ name: 'Hacker', permissions: ['settings.edit'] }),
  });
  assert.equal(badRoleRes.status, 403);

  // Platform Admin updates settings cleanly
  const paLogin = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'pa@puriwushu.org', password: 'SecurityE2E#2026' }),
  });
  const paCookie = paLogin.headers.get('set-cookie').split(';')[0];

  const paPutSettings = await fetch(`${baseUrl}/api/settings`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Cookie: paCookie },
    body: JSON.stringify({ layoutMode: 'compact' }),
  });
  assert.equal(paPutSettings.status, 200);
  assert.equal((await paPutSettings.json()).settings.layoutMode, 'compact');

  // Platform Admin cannot save unsafe faviconUrl schemes
  const badFaviconRes = await fetch(`${baseUrl}/api/settings`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Cookie: paCookie },
    body: JSON.stringify({ faviconUrl: 'javascript:alert(1)' }),
  });
  assert.equal(badFaviconRes.status, 400);

  // Shared site-chrome dynamically composes Footer emblem, Quick Links, and Contact from canonical sources
  const chromeRes = await fetch(`${baseUrl}/api/public/site-chrome`);
  assert.equal(chromeRes.status, 200);
  const chrome = await chromeRes.json();
  assert.equal(
    chrome.footer.footerLogo,
    'https://res.cloudinary.com/demo/image/upload/new-emblem.webp',
  );
  assert.equal(chrome.footer.quickLinks[1].label, 'Training Centres');
  assert.equal(chrome.footer.formattedAddress, 'Grand Road, Puri');
});
