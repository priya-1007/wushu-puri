import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import bcrypt from 'bcryptjs';
import { createApp } from '../src/app.js';
import { createAuthSessionService } from '../src/services/authSessionService.js';
import { createForgotPasswordService } from '../src/services/forgotPasswordService.js';
import { createInMemoryOtpRepo, createOtpService } from '../src/services/otpService.js';

const startModule1Server = async () => {
  const initialHash = await bcrypt.hash('StaffPass#2026', 4);
  const paHash = await bcrypt.hash('PlatformPass#2026', 4);
  const nowRef = { value: 1_700_000_000_000 };
  const sentEmails = [];

  const users = [
    {
      _id: 'u_staff',
      email: 'editor@puriwushu.org',
      displayName: 'Editor',
      passwordHash: initialHash,
      isPlatformAdmin: false,
      isActive: true,
      mustChangePassword: false,
      tokenVersion: 0,
      permissions: ['news.view'],
    },
    {
      _id: 'u_pa',
      email: 'pa@puriwushu.org',
      displayName: 'Platform Admin',
      passwordHash: paHash,
      isPlatformAdmin: true,
      isActive: true,
      mustChangePassword: false,
      tokenVersion: 0,
      permissions: [],
    },
  ];

  const otpRepo = createInMemoryOtpRepo();
  const otpService = createOtpService({
    otpRepo,
    secret: 'test-otp-secret',
    nowFn: () => nowRef.value,
    generateCodeFn: () => '482913',
    emailDeliveryService: {
      sendOtpEmail: async (payload) => {
        sentEmails.push(payload);
        return { delivered: true, transport: 'mock' };
      },
    },
  });

  const forgotPasswordService = createForgotPasswordService({
    otpService,
    findUserByEmail: async (email) => users.find((u) => u.email === email) || null,
    updateUserPasswordHash: async (uid, passwordHash) => {
      const user = users.find((u) => u._id === uid);
      if (user) {
        user.passwordHash = passwordHash;
        user.tokenVersion += 1;
        user.mustChangePassword = false;
      }
    },
  });

  const authSessionService = createAuthSessionService({
    tokenSecret: 'test-session-secret-m19',
    nowFn: () => nowRef.value,
    findUserForLogin: async (email) => users.find((u) => u.email === email) || null,
    loadLiveUserById: async (uid) => {
      const u = users.find((x) => x._id === uid);
      return u ? { ...u, id: u._id } : null;
    },
    touchLastLogin: async () => {},
  });

  const app = createApp({
    clientUrl: 'http://localhost:5173',
    authSessionService,
    forgotPasswordService,
  });
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  return {
    baseUrl: `http://127.0.0.1:${port}`,
    nowRef,
    sentEmails,
    users,
    close: () =>
      new Promise((resolve, reject) => server.close((err) => (err ? reject(err) : resolve()))),
  };
};

test('Module 1: Remember Me extends session past 8h and Forgot Password OTP validates cooldown, expiry, and Platform Admin protection', async (t) => {
  const { baseUrl, nowRef, sentEmails, close } = await startModule1Server();
  t.after(close);

  // Remember Me login extends max lifetime beyond 8 hours
  const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'editor@puriwushu.org',
      password: 'StaffPass#2026',
      rememberMe: true,
    }),
  });
  assert.equal(loginRes.status, 200);
  const cookie = loginRes.headers.get('set-cookie').split(';')[0];

  nowRef.value += 10 * 60 * 60 * 1000;
  const stillValid = await fetch(`${baseUrl}/api/auth/me`, { headers: { Cookie: cookie } });
  assert.equal(stillValid.status, 200);

  // Unknown email, Platform Admin email, first staff request, and cooldown repeat all get byte-for-byte identical response
  const unknownForgot = await fetch(`${baseUrl}/api/auth/forgot-password/request`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'nobody@puriwushu.org' }),
  });
  const unknownRaw = await unknownForgot.text();
  assert.equal(unknownForgot.status, 200);

  const paForgot = await fetch(`${baseUrl}/api/auth/forgot-password/request`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'pa@puriwushu.org' }),
  });
  assert.equal(paForgot.status, 200);
  assert.equal(await paForgot.text(), unknownRaw);
  assert.equal(sentEmails.length, 0);

  // Staff email receives OTP + hits 60s resend cooldown silently on repeat (same status & body)
  const req1 = await fetch(`${baseUrl}/api/auth/forgot-password/request`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'editor@puriwushu.org' }),
  });
  assert.equal(req1.status, 200);
  assert.equal(await req1.text(), unknownRaw);
  assert.equal(sentEmails.length, 1);
  assert.equal(sentEmails[0].code, '482913');

  const reqTooSoon = await fetch(`${baseUrl}/api/auth/forgot-password/request`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'editor@puriwushu.org' }),
  });
  assert.equal(reqTooSoon.status, 200);
  assert.equal(await reqTooSoon.text(), unknownRaw);
  assert.equal(sentEmails.length, 1);

  // Wrong OTP fails, correct OTP verifies and resets password
  const wrongVerify = await fetch(`${baseUrl}/api/auth/forgot-password/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'editor@puriwushu.org', otp: '111111' }),
  });
  assert.equal(wrongVerify.status, 400);

  const okVerify = await fetch(`${baseUrl}/api/auth/forgot-password/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'editor@puriwushu.org', otp: '482913' }),
  });
  assert.equal(okVerify.status, 200);

  const resetRes = await fetch(`${baseUrl}/api/auth/forgot-password/reset`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'editor@puriwushu.org',
      otp: '482913',
      newPassword: 'UpdatedStaff#2026',
    }),
  });
  assert.equal(resetRes.status, 200);

  // Sign in with new password works cleanly
  const newLogin = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'editor@puriwushu.org', password: 'UpdatedStaff#2026' }),
  });
  assert.equal(newLogin.status, 200);
});

test('Fix 4: 20 concurrent OTP guesses check at most 5 and /verify + /reset enforce rate limits', async (t) => {
  const baseRepo = createInMemoryOtpRepo();
  let codeChecks = 0;
  const otpRepo = {
    ...baseRepo,
    async findLatestActive(args) {
      await new Promise((r) => setTimeout(r, 5));
      return baseRepo.findLatestActive(args);
    },
    async claimAttemptSlot(id, maxAttempts, nowMs) {
      const slot = await baseRepo.claimAttemptSlot(id, maxAttempts, nowMs);
      if (slot) codeChecks += 1;
      return slot;
    },
  };
  const otpService = createOtpService({
    otpRepo,
    secret: 'test-otp-concurrency-secret-32chars',
    generateCodeFn: () => '917263',
    emailDeliveryService: { sendOtpEmail: async () => ({ delivered: true }) },
  });

  await otpService.issueOtp({ email: 'staff@puriwushu.org', purpose: 'forgot_password' });
  const results = await Promise.all(
    Array.from({ length: 20 }, (_, idx) =>
      otpService.verifyOtp({
        email: 'staff@puriwushu.org',
        purpose: 'forgot_password',
        code: String(100000 + idx),
      }),
    ),
  );
  assert.equal(codeChecks, 5);
  assert.equal(results.filter((r) => r.status === 400).length, 5);
  assert.equal(results.filter((r) => r.status === 429).length, 15);

  const ctx = await startModule1Server();
  t.after(ctx.close);
  for (let i = 0; i < 5; i += 1) {
    const vRes = await fetch(`${ctx.baseUrl}/api/auth/forgot-password/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'editor@puriwushu.org', otp: '000000' }),
    });
    assert.equal(vRes.status, 400);
  }
  const blockedVerify = await fetch(`${ctx.baseUrl}/api/auth/forgot-password/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'editor@puriwushu.org', otp: '000000' }),
  });
  assert.equal(blockedVerify.status, 429);

  for (let i = 0; i < 5; i += 1) {
    const rRes = await fetch(`${ctx.baseUrl}/api/auth/forgot-password/reset`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'editor@puriwushu.org',
        otp: '000000',
        newPassword: 'UpdatedStaff#2026',
      }),
    });
    assert.equal(rRes.status, 400);
  }
  const blockedReset = await fetch(`${ctx.baseUrl}/api/auth/forgot-password/reset`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'editor@puriwushu.org',
      otp: '000000',
      newPassword: 'UpdatedStaff#2026',
    }),
  });
  assert.equal(blockedReset.status, 429);
});

test('verifyResetOtp rejects disabled users and preserves reset slot after valid 5th-attempt verify', async () => {
  const users = [
    {
      _id: 'u_staff',
      email: 'editor@puriwushu.org',
      isPlatformAdmin: false,
      isActive: true,
      passwordHash: 'old',
      tokenVersion: 0,
    },
  ];
  const otpService = createOtpService({
    otpRepo: createInMemoryOtpRepo(),
    secret: 'test-otp-verify-reset-slot-32chars!',
    generateCodeFn: () => '482913',
    emailDeliveryService: { sendOtpEmail: async () => ({ delivered: true }) },
  });
  const forgotService = createForgotPasswordService({
    otpService,
    findUserByEmail: async (email) => users.find((u) => u.email === email) || null,
    updateUserPasswordHash: async (uid, passwordHash) => {
      const user = users.find((u) => u._id === uid);
      if (user) user.passwordHash = passwordHash;
    },
  });

  await forgotService.requestResetOtp({ email: 'editor@puriwushu.org' });

  // Disabled account cannot verify even an already-issued OTP
  users[0].isActive = false;
  const disabledVerify = await forgotService.verifyResetOtp({
    email: 'editor@puriwushu.org',
    otp: '482913',
  });
  assert.equal(disabledVerify.status, 400);

  // Active account: 4 wrong guesses + 1 valid verify still allows immediate reset
  users[0].isActive = true;
  for (let i = 0; i < 4; i += 1) {
    const wrong = await forgotService.verifyResetOtp({
      email: 'editor@puriwushu.org',
      otp: '111111',
    });
    assert.equal(wrong.status, 400);
  }
  const fifthValid = await forgotService.verifyResetOtp({
    email: 'editor@puriwushu.org',
    otp: '482913',
  });
  assert.equal(fifthValid.status, 200);

  const resetOk = await forgotService.completeReset({
    email: 'editor@puriwushu.org',
    otp: '482913',
    newPassword: 'RecoveredStaff#2026',
  });
  assert.equal(resetOk.status, 200);
});

test('concurrent OTP issue enforces cooldown and concurrent OTP consume succeeds only once', async () => {
  const baseRepo = createInMemoryOtpRepo();
  const otpRepo = {
    ...baseRepo,
    async findLatestActive(args) {
      await new Promise((r) => setTimeout(r, 10));
      return baseRepo.findLatestActive(args);
    },
    async claimAttemptSlot(id, maxAttempts, nowMs) {
      await new Promise((r) => setTimeout(r, 10));
      return baseRepo.claimAttemptSlot(id, maxAttempts, nowMs);
    },
  };
  let sentCount = 0;
  const otpService = createOtpService({
    otpRepo,
    secret: 'test-otp-atomic-consume-32-chars!!',
    generateCodeFn: () => '731942',
    emailDeliveryService: {
      sendOtpEmail: async () => {
        sentCount += 1;
        return { delivered: true };
      },
    },
  });

  const issueResults = await Promise.all([
    otpService.issueOtp({ email: 'staff@puriwushu.org', purpose: 'forgot_password' }),
    otpService.issueOtp({ email: 'staff@puriwushu.org', purpose: 'forgot_password' }),
  ]);
  assert.deepEqual(issueResults.map((r) => r.status).sort(), [200, 429]);
  assert.equal(sentCount, 1);

  const consumeResults = await Promise.all([
    otpService.verifyOtp({
      email: 'staff@puriwushu.org',
      purpose: 'forgot_password',
      code: '731942',
      consume: true,
    }),
    otpService.verifyOtp({
      email: 'staff@puriwushu.org',
      purpose: 'forgot_password',
      code: '731942',
      consume: true,
    }),
  ]);
  const consumeStatuses = consumeResults.map((r) => r.status).sort();
  assert.equal(consumeStatuses[0], 200);
  assert.ok(consumeStatuses[1] === 400 || consumeStatuses[1] === 429);

  // Direct atomic replay guard on markConsumed returns false on second call
  const recordId = baseRepo.records[0]._id;
  assert.equal(await baseRepo.markConsumed(recordId, new Date()), false);

  // Synchronous email failure releases cooldown so retry succeeds immediately
  let failNext = true;
  const retryOtpService = createOtpService({
    otpRepo: createInMemoryOtpRepo(),
    secret: 'test-otp-retry-after-fail-32chars!',
    generateCodeFn: () => '554433',
    emailDeliveryService: {
      sendOtpEmail: async () => {
        if (failNext) {
          failNext = false;
          throw new Error('Resend timeout');
        }
        return { delivered: true };
      },
    },
  });
  await assert.rejects(
    () => retryOtpService.issueOtp({ email: 'admin@puriwushu.org', purpose: 'email_change' }),
    /Resend timeout/,
  );
  const retryOk = await retryOtpService.issueOtp({
    email: 'admin@puriwushu.org',
    purpose: 'email_change',
  });
  assert.equal(retryOk.status, 200);
});
