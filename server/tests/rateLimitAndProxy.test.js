import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import bcrypt from 'bcryptjs';
import { createApp } from '../src/app.js';
import { createLoginIpThrottle } from '../src/middleware/loginThrottle.js';
import { createIpRateLimiter } from '../src/middleware/rateLimiter.js';
import { createAuthSessionService } from '../src/services/authSessionService.js';

const startThrottleServer = async ({ trustProxy = false } = {}) => {
  const hash = await bcrypt.hash('ValidAdmin#2026', 4);
  const users = [
    {
      _id: 'pa_1',
      email: 'pa@puriwushu.org',
      displayName: 'Platform Admin',
      passwordHash: hash,
      isPlatformAdmin: true,
      isActive: true,
      tokenVersion: 0,
      permissions: ['news.view'],
    },
  ];

  const recordedDelays = [];
  const loginLimiter = createLoginIpThrottle({
    maxFailedBeforeLock: 5,
    windowMs: 15 * 60 * 1000,
    delayFn: async (ms) => {
      recordedDelays.push(ms);
    },
  });
  const forgotRequestLimiter = createIpRateLimiter({
    maxRequests: 5,
    windowMs: 15 * 60 * 1000,
  });

  const authSessionService = createAuthSessionService({
    tokenSecret: 'rate-limit-test-secret-0123456789abc',
    findUserForLogin: async (email) => users.find((u) => u.email === email) || null,
    loadLiveUserById: async (uid) => {
      const u = users.find((x) => x._id === uid);
      return u ? { ...u, id: u._id } : null;
    },
    touchLastLogin: async () => {},
  });

  const forgotPasswordService = {
    requestResetOtp: async () => ({ ok: true, status: 200, message: 'Sent.' }),
    verifyResetOtp: async () => ({ ok: true, status: 200 }),
    completeReset: async () => ({ ok: true, status: 200 }),
  };

  const app = createApp({
    clientUrl: 'http://localhost:5173',
    trustProxy,
    authSessionService,
    loginLimiter,
    forgotRequestLimiter,
    forgotPasswordService,
  });

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  return {
    baseUrl: `http://127.0.0.1:${server.address().port}`,
    recordedDelays,
    close: () =>
      new Promise((resolve, reject) => server.close((err) => (err ? reject(err) : resolve()))),
  };
};

test('Fix 3: trustProxy=false ignores X-Forwarded-For spoofing, stranger cannot lock PA, and login/forgot use separate counters', async (t) => {
  const ctx = await startThrottleServer({ trustProxy: false });
  t.after(ctx.close);

  // Stranger tries 5 wrong passwords on a random email, even rotating X-Forwarded-For (ignored when trustProxy=false)
  for (let i = 0; i < 5; i += 1) {
    const res = await fetch(`${ctx.baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-forwarded-for': `203.0.113.${i + 10}` },
      body: JSON.stringify({ email: 'stranger@puriwushu.org', password: 'WrongPassword#1' }),
    });
    assert.equal(res.status, 401);
  }

  // 6th wrong attempt for stranger@puriwushu.org is still blocked (spoofed header did not bypass IP counter!)
  const sixthStranger = await fetch(`${ctx.baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.99' },
    body: JSON.stringify({ email: 'stranger@puriwushu.org', password: 'WrongPassword#1' }),
  });
  assert.equal(sixthStranger.status, 429);

  // Forgot-password has its own counter, separate from login
  const forgotRes = await fetch(`${ctx.baseUrl}/api/auth/forgot-password/request`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email: 'pa@puriwushu.org' }),
  });
  assert.equal(forgotRes.status, 200);

  // Platform Admin with correct password is NOT locked out on same IP after stranger's 6 wrong tries
  const paLoginRes = await fetch(`${ctx.baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email: 'pa@puriwushu.org', password: 'ValidAdmin#2026' }),
  });
  assert.equal(paLoginRes.status, 200);
});

test('Fix 3: trustProxy=true isolates distinct X-Forwarded-For clients and slows down targeted account across IPs', async (t) => {
  const ctx = await startThrottleServer({ trustProxy: true });
  t.after(ctx.close);

  for (let i = 0; i < 3; i += 1) {
    const res = await fetch(`${ctx.baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-forwarded-for': `198.51.100.${i + 1}` },
      body: JSON.stringify({ email: 'pa@puriwushu.org', password: 'WrongPassword#1' }),
    });
    assert.equal(res.status, 401);
  }
  // Per-account slowdown triggered across distinct IPs
  assert.deepEqual(ctx.recordedDelays, [250, 500]);

  // Distinct X-Forwarded-For IPs still have independent counters and valid login works
  const paRes = await fetch(`${ctx.baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-forwarded-for': '198.51.100.50' },
    body: JSON.stringify({ email: 'pa@puriwushu.org', password: 'ValidAdmin#2026' }),
  });
  assert.equal(paRes.status, 200);
});

test('createIpRateLimiter evicts expired and oldest entries to stay within maxKeys', () => {
  let now = 1_000_000;
  const limiter = createIpRateLimiter({
    maxRequests: 5,
    windowMs: 1000,
    maxKeys: 3,
    nowFn: () => now,
  });
  const makeRes = () => ({
    set() {},
    status() {
      return { json() {} };
    },
  });

  for (let i = 1; i <= 6; i += 1) {
    limiter({ ip: `10.0.0.${i}` }, makeRes(), () => {});
  }
  assert.ok(limiter.size() <= 3);

  now += 5000;
  limiter({ ip: '10.0.0.99' }, makeRes(), () => {});
  assert.ok(limiter.size() <= 3);
});
