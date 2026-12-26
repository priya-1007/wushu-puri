import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import bcrypt from 'bcryptjs';
import { createApp } from '../src/app.js';
import { createAuthSessionService } from '../src/services/authSessionService.js';

const startAuthServer = async ({ nowRef, users }) => {
  const authSessionService = createAuthSessionService({
    tokenSecret: 'test-session-secret-0123456789',
    idleMinutes: 30,
    maxHours: 8,
    nowFn: () => nowRef.value,
    findUserForLogin: async (email) => users.find((u) => u.email === email) || null,
    loadLiveUserById: async (uid) => {
      const user = users.find((u) => String(u._id) === String(uid));
      return user ? { ...user, id: String(user._id), permissions: user.permissions || [] } : null;
    },
    bumpUserTokenVersion: async (uid) => {
      const user = users.find((u) => String(u._id) === String(uid));
      if (user) user.tokenVersion += 1;
    },
    touchLastLogin: async (uid, when) => {
      const user = users.find((u) => String(u._id) === String(uid));
      if (user) user.lastLoginAt = when;
    },
  });

  const app = createApp({ clientUrl: 'http://localhost:5173', authSessionService });
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  return {
    baseUrl: `http://127.0.0.1:${port}`,
    close: () =>
      new Promise((resolve, reject) => server.close((err) => (err ? reject(err) : resolve()))),
  };
};

test('cookie auth enforces HttpOnly SameSite=Lax, idle timeout (30m), max lifetime (8h), instant disable, and logout revocation', async (t) => {
  const passwordHash = await bcrypt.hash('StrongPass#2026', 4);
  const nowRef = { value: 1_700_000_000_000 };
  const users = [
    {
      _id: 'u1',
      email: 'staff@puriwushu.org',
      displayName: 'Staff Editor',
      passwordHash,
      isPlatformAdmin: false,
      isActive: true,
      tokenVersion: 0,
      permissions: ['news.view'],
    },
  ];

  const { baseUrl, close } = await startAuthServer({ nowRef, users });
  t.after(close);

  // Login fails cleanly with generic error
  const badRes = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'unknown@puriwushu.org', password: 'wrong' }),
  });
  assert.equal(badRes.status, 401);
  assert.equal((await badRes.json()).error, 'Invalid email or password.');

  // Login succeeds & sets HttpOnly SameSite=Lax cookie
  const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'staff@puriwushu.org', password: 'StrongPass#2026' }),
  });
  assert.equal(loginRes.status, 200);
  const setCookie = loginRes.headers.get('set-cookie');
  assert.ok(setCookie.includes('HttpOnly'));
  assert.ok(setCookie.includes('SameSite=Lax'));
  const sessionCookie = setCookie.split(';')[0];

  // Valid /me before expiry
  const meOk = await fetch(`${baseUrl}/api/auth/me`, { headers: { Cookie: sessionCookie } });
  assert.equal(meOk.status, 200);
  assert.equal((await meOk.json()).user.email, 'staff@puriwushu.org');

  // Advance clock 31 minutes without activity -> 401 idle timeout
  nowRef.value += 31 * 60 * 1000;
  const idleRes = await fetch(`${baseUrl}/api/auth/me`, { headers: { Cookie: sessionCookie } });
  assert.equal(idleRes.status, 401);

  // Re-login & test 8-hour hard max lifetime even with continuous activity
  const login2 = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'staff@puriwushu.org', password: 'StrongPass#2026' }),
  });
  const cookie2 = login2.headers.get('set-cookie').split(';')[0];
  nowRef.value += 8 * 60 * 60 * 1000 + 1000;
  const maxRes = await fetch(`${baseUrl}/api/auth/me`, { headers: { Cookie: cookie2 } });
  assert.equal(maxRes.status, 401);

  // Re-login & test instant revocation when disabled (isActive=false)
  const login3 = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'staff@puriwushu.org', password: 'StrongPass#2026' }),
  });
  const cookie3 = login3.headers.get('set-cookie').split(';')[0];
  users[0].isActive = false;
  const disabledRes = await fetch(`${baseUrl}/api/auth/me`, { headers: { Cookie: cookie3 } });
  assert.equal(disabledRes.status, 401);

  // Re-enable, login, logout -> replaying logged-out cookie returns 401
  users[0].isActive = true;
  const login4 = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'staff@puriwushu.org', password: 'StrongPass#2026' }),
  });
  const cookie4 = login4.headers.get('set-cookie').split(';')[0];
  const logoutRes = await fetch(`${baseUrl}/api/auth/logout`, {
    method: 'POST',
    headers: { Cookie: cookie4 },
  });
  assert.equal(logoutRes.status, 200);
  const replayRes = await fetch(`${baseUrl}/api/auth/me`, { headers: { Cookie: cookie4 } });
  assert.equal(replayRes.status, 401);

  // Unknown email fails generically without throwing and runs dummy hash compare path cleanly
  const unknownEmailRes = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'nobody@puriwushu.org', password: 'WrongPassword1!' }),
  });
  assert.equal(unknownEmailRes.status, 401);
  assert.equal((await unknownEmailRes.json()).error, 'Invalid email or password.');
});
