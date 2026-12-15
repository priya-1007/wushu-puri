import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import bcrypt from 'bcryptjs';
import { createApp } from '../src/app.js';
import { createLoginIpThrottle } from '../src/middleware/loginThrottle.js';
import { createAuthSessionService } from '../src/services/authSessionService.js';

const startTask02Server = async () => {
  const initialHash = await bcrypt.hash('OldStrong#2026', 4);
  const users = [
    {
      _id: 'u1',
      email: 'pa@puriwushu.org',
      displayName: 'Platform Admin',
      passwordHash: initialHash,
      isPlatformAdmin: true,
      isActive: true,
      tokenVersion: 0,
    },
  ];

  const nowRef = { value: 1_700_000_000_000 };
  const authSessionService = createAuthSessionService({
    tokenSecret: 'test-session-secret-0123456789',
    nowFn: () => nowRef.value,
    findUserForLogin: async (email) => users.find((u) => u.email === email) || null,
    findUserByIdWithHash: async (uid) => users.find((u) => String(u._id) === String(uid)) || null,
    loadLiveUserById: async (uid) => {
      const user = users.find((u) => String(u._id) === String(uid));
      return user ? { ...user, id: String(user._id), permissions: ['news.view'] } : null;
    },
    bumpUserTokenVersion: async (uid) => {
      const user = users.find((u) => String(u._id) === String(uid));
      if (user) user.tokenVersion += 1;
    },
    touchLastLogin: async () => {},
    updateUserPasswordHash: async (uid, passwordHash) => {
      const user = users.find((u) => String(u._id) === String(uid));
      if (user) {
        user.passwordHash = passwordHash;
        user.tokenVersion += 1;
      }
    },
  });

  const loginLimiter = createLoginIpThrottle({
    maxFailedBeforeLock: 5,
    windowMs: 15 * 60 * 1000,
    nowFn: () => nowRef.value,
    delayFn: async () => {},
  });

  const app = createApp({ clientUrl: 'http://localhost:5173', authSessionService, loginLimiter });
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  return {
    baseUrl: `http://127.0.0.1:${port}`,
    users,
    close: () =>
      new Promise((resolve, reject) => server.close((err) => (err ? reject(err) : resolve()))),
  };
};

test('login throttle blocks after 5 failed IP attempts and never exposes email enumeration', async (t) => {
  const { baseUrl, close } = await startTask02Server();
  t.after(close);

  for (let i = 0; i < 5; i += 1) {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'pa@puriwushu.org', password: 'WrongPassword#1' }),
    });
    assert.equal(res.status, 401);
    assert.equal((await res.json()).error, 'Invalid email or password.');
  }

  const sixthRes = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'pa@puriwushu.org', password: 'OldStrong#2026' }),
  });
  assert.equal(sixthRes.status, 429);
});

test('POST /api/auth/change-password validates complexity, blocks reuse, and invalidates older sessions', async (t) => {
  const { baseUrl, close } = await startTask02Server();
  t.after(close);

  const loginA = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'pa@puriwushu.org', password: 'OldStrong#2026' }),
  });
  const cookieA = loginA.headers.get('set-cookie').split(';')[0];

  const loginB = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'pa@puriwushu.org', password: 'OldStrong#2026' }),
  });
  const cookieB = loginB.headers.get('set-cookie').split(';')[0];

  const weakRes = await fetch(`${baseUrl}/api/auth/change-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookieA },
    body: JSON.stringify({ currentPassword: 'OldStrong#2026', newPassword: 'weak' }),
  });
  assert.equal(weakRes.status, 400);

  const reuseRes = await fetch(`${baseUrl}/api/auth/change-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookieA },
    body: JSON.stringify({ currentPassword: 'OldStrong#2026', newPassword: 'OldStrong#2026' }),
  });
  assert.equal(reuseRes.status, 400);

  const okRes = await fetch(`${baseUrl}/api/auth/change-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookieA },
    body: JSON.stringify({ currentPassword: 'OldStrong#2026', newPassword: 'NewBetterPass#2027' }),
  });
  assert.equal(okRes.status, 200);
  const rotatedCookieA = okRes.headers.get('set-cookie').split(';')[0];

  // Other browser session cookieB must immediately fail
  const staleRes = await fetch(`${baseUrl}/api/auth/me`, { headers: { Cookie: cookieB } });
  assert.equal(staleRes.status, 401);

  // Rotated session continues smoothly
  const freshRes = await fetch(`${baseUrl}/api/auth/me`, { headers: { Cookie: rotatedCookieA } });
  assert.equal(freshRes.status, 200);
});
