import assert from 'node:assert/strict';
import path from 'node:path';
import test from 'node:test';
import { createServer } from 'vite';
import {
  FOOTER_ONE_SCHEMA,
  NAVBAR_LOGO_ONE_SCHEMA,
  NAVBAR_ONE_SCHEMA,
} from '../src/features/admin/content/schemasNavbarAndFooter.js';

const CLIENT_ROOT = path.resolve(import.meta.dirname, '..');

test('Navbar, Shared Association Logo, and Footer schemas match single-source rules', () => {
  assert.equal(NAVBAR_LOGO_ONE_SCHEMA.word, 'navbar_logo');
  assert.equal(NAVBAR_ONE_SCHEMA.word, 'navbar');
  assert.equal(FOOTER_ONE_SCHEMA.word, 'footer');

  const logoField = NAVBAR_LOGO_ONE_SCHEMA.fields.find((f) => f.path === 'imageUrl');
  assert.equal(logoField.preset, 'emblem');

  const footerPaths = FOOTER_ONE_SCHEMA.fields.map((f) => f.path);
  assert.equal(footerPaths.includes('footerLogo'), false);
  assert.equal(footerPaths.includes('quickLinks'), false);
});

test('DirectUrlPermissionGuard blocks non-Platform-Admin access to /admin/settings via SSR', async () => {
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
            currentUser: {
              isPlatformAdmin: false,
              permissions: ['home.edit', 'roles.edit', 'users.edit'],
            },
            requirePlatformAdmin: true,
          },
          React.createElement('div', null, 'Platform Settings Form'),
        ),
      ),
    );
    assert.ok(
      deniedHtml.includes('You don&#x27;t have permission to view this page.') ||
        deniedHtml.includes("You don't have permission to view this page."),
    );
    assert.equal(deniedHtml.includes('Platform Settings Form'), false);

    const allowedHtml = renderToString(
      React.createElement(
        MemoryRouter,
        null,
        React.createElement(
          Guard,
          { currentUser: { isPlatformAdmin: true, permissions: [] }, requirePlatformAdmin: true },
          React.createElement('div', null, 'Platform Settings Form'),
        ),
      ),
    );
    assert.ok(allowedHtml.includes('Platform Settings Form'));
  } finally {
    await vite.close();
  }
});

test('Contact Address schema renders phone/email channels and social links editors via SSR', async () => {
  const vite = await createServer({
    root: CLIENT_ROOT,
    logLevel: 'silent',
    server: { middlewareMode: true },
    appType: 'custom',
  });

  try {
    const React = await import('react');
    const { renderToString } = await import('react-dom/server');
    const { ONE_SCREENS } = await vite.ssrLoadModule(
      '/src/features/admin/layout/adminScreenRegistry.js',
    );
    const contactScreen = ONE_SCREENS.find((s) => s.to === '/admin/cms/association_address');
    assert.ok(contactScreen?.schema?.renderExtraSection);

    const html = renderToString(
      contactScreen.schema.renderExtraSection({
        content: {
          phoneAndEmailList: [
            {
              id: 'c1',
              contactLabel: 'Secretariat Phone',
              phoneNumber: '+91-9876543210',
              emailAddress: null,
              showContact: true,
            },
          ],
          socialMediaLinks: [
            {
              id: 's1',
              platform: 'Instagram',
              profileUrl: 'https://www.instagram.com/puriwushu',
              showLink: true,
            },
          ],
        },
        setContent: () => {},
      }),
    );
    assert.ok(html.includes('Phone &amp; Email Channels'));
    assert.ok(html.includes('Official Social Links'));
    assert.ok(html.includes('+91-9876543210'));
    assert.ok(html.includes('https://www.instagram.com/puriwushu'));
  } finally {
    await vite.close();
  }
});
