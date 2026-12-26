import assert from 'node:assert/strict';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';
import { createServer } from 'vite';

const CLIENT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function mountJsdomGlobals() {
  const dom = new JSDOM('<!doctype html><html><body></body></html>', {
    url: 'http://localhost:5173/admin/login',
  });
  globalThis.window = dom.window;
  globalThis.document = dom.window.document;
  globalThis.HTMLElement = dom.window.HTMLElement;
  globalThis.HTMLInputElement = dom.window.HTMLInputElement;
  globalThis.Element = dom.window.Element;
  globalThis.Node = dom.window.Node;
  globalThis.Event = dom.window.Event;
  globalThis.MouseEvent = dom.window.MouseEvent;
  globalThis.getComputedStyle = dom.window.getComputedStyle;
  Object.defineProperty(globalThis, 'navigator', {
    value: dom.window.navigator,
    configurable: true,
  });
  return dom;
}

test('Interactive admin tests: login form, permission-hidden buttons, and CMS server error display', async (t) => {
  const dom = mountJsdomGlobals();
  const vite = await createServer({
    root: CLIENT_ROOT,
    logLevel: 'silent',
    server: { middlewareMode: true },
    appType: 'custom',
  });
  const originalFetch = globalThis.fetch;

  t.after(async () => {
    globalThis.fetch = originalFetch;
    await vite.close();
    dom.window.close();
  });

  const [
    React,
    { MemoryRouter },
    { cleanup, fireEvent, render, screen, waitFor },
    { default: AdminLoginPage },
    { default: ManyListScreen },
    { default: OneScreenEditorPage },
  ] = await Promise.all([
    import('react'),
    import('react-router-dom'),
    import('@testing-library/react'),
    vite.ssrLoadModule('/src/features/admin/auth/AdminLoginPage.jsx'),
    vite.ssrLoadModule('/src/features/admin/content/ManyListScreen.jsx'),
    vite.ssrLoadModule('/src/features/admin/content/OneScreenEditorPage.jsx'),
  ]);

  // 1. Login form: show/hide password toggle + submit shows server 401 error
  globalThis.fetch = async () => ({
    ok: false,
    status: 401,
    json: async () => ({ error: 'Invalid email or password.' }),
  });

  render(
    React.createElement(
      MemoryRouter,
      null,
      React.createElement(AdminLoginPage, { currentUser: null }),
    ),
  );

  const emailInput = screen.getByLabelText(/Email Address/i);
  const passwordInput = screen.getByLabelText(/^Password/i);
  assert.equal(passwordInput.getAttribute('type'), 'password');

  fireEvent.click(screen.getByRole('button', { name: /show password/i }));
  assert.equal(passwordInput.getAttribute('type'), 'text');

  fireEvent.change(emailInput, { target: { value: 'staff@puriwushu.org' } });
  fireEvent.change(passwordInput, { target: { value: 'WrongPassword#2026' } });
  fireEvent.click(screen.getByRole('button', { name: /^Sign In$/i }));

  const loginAlert = await screen.findByRole('alert');
  assert.match(loginAlert.textContent, /Invalid email or password\./i);
  cleanup();

  // 2. Permission-hidden buttons: writer with only news.view never sees Add/Edit/Hide/Delete
  const sampleItems = [{ _id: 'n_1', title: 'District Selection Trials', isHidden: false }];
  render(
    React.createElement(ManyListScreen, {
      title: 'News',
      word: 'news',
      currentUser: { id: 'u_reader', isPlatformAdmin: false, permissions: ['news.view'] },
      items: sampleItems,
      columns: [{ key: 'title', label: 'Headline' }],
      total: 1,
    }),
  );

  assert.equal(screen.queryByRole('button', { name: /\+ Add New/i }), null);
  assert.equal(screen.queryByRole('button', { name: 'Edit' }), null);
  assert.equal(screen.queryByRole('button', { name: 'Hide' }), null);
  assert.equal(screen.queryByRole('button', { name: 'Delete' }), null);
  cleanup();

  // Authorized user sees Hide + Delete and clicking Delete opens confirmation modal
  let toggledId = null;
  render(
    React.createElement(ManyListScreen, {
      title: 'News',
      word: 'news',
      currentUser: {
        id: 'u_editor',
        isPlatformAdmin: false,
        permissions: ['news.view', 'news.create', 'news.hide', 'news.delete'],
      },
      items: sampleItems,
      columns: [{ key: 'title', label: 'Headline' }],
      total: 1,
      onToggleVisibility: (item) => {
        toggledId = item._id;
      },
      onDeleteItem: async () => {},
    }),
  );

  fireEvent.click(screen.getByRole('button', { name: 'Hide' }));
  assert.equal(toggledId, 'n_1');
  fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
  assert.ok(screen.getByText(/Confirm Permanent Delete/i));
  assert.ok(screen.getByRole('button', { name: /Delete Permanently/i }));
  cleanup();

  // 3. CMS form displays the server's error response when saving fails
  globalThis.fetch = async (_url, options = {}) => {
    if (!options.method || options.method === 'GET') {
      return {
        ok: true,
        status: 200,
        json: async () => ({ content: { hero: { heroHeadingPrimary: 'Initial Title' } } }),
      };
    }
    return {
      ok: false,
      status: 400,
      json: async () => ({ error: 'Unsupported field(s) for home: broken.' }),
    };
  };

  render(
    React.createElement(OneScreenEditorPage, {
      config: {
        word: 'home',
        title: 'Home Content',
        fields: [{ path: 'hero.heroHeadingPrimary', label: 'Primary Heading' }],
      },
      currentUser: {
        id: 'u_home',
        isPlatformAdmin: false,
        permissions: ['home.view', 'home.edit'],
      },
    }),
  );

  const headingField = await screen.findByLabelText(/Primary Heading/i);
  fireEvent.change(headingField, { target: { value: 'Updated Title' } });
  fireEvent.click(screen.getByRole('button', { name: /Save Changes/i }));

  await waitFor(() => {
    const alertBox = screen.getByRole('alert');
    assert.match(alertBox.textContent, /Unsupported field\(s\) for home: broken\./i);
  });
  cleanup();
});
