import crypto from 'node:crypto';
import { parseEnvConfig } from '../config/env.js';
import { EmailOtpModel } from '../models/EmailOtpModel.js';
import { logger } from '../utils/logger.js';
import { createEmailDeliveryService } from './emailDeliveryService.js';

export const OTP_EXPIRY_MINUTES = 10;
export const OTP_RESEND_COOLDOWN_SECONDS = 60;
export const OTP_MAX_ATTEMPTS = 5;

const hashOtpCode = (code, secret) => {
  if (!secret || typeof secret !== 'string' || !secret.trim()) {
    throw new Error('OTP hashing secret is required.');
  }
  return crypto.createHmac('sha256', secret).update(String(code)).digest('hex');
};

const safeEqualHex = (hexA, hexB) => {
  const bufA = Buffer.from(String(hexA || ''), 'utf8');
  const bufB = Buffer.from(String(hexB || ''), 'utf8');
  return bufA.length === bufB.length && crypto.timingSafeEqual(bufA, bufB);
};

const defaultOtpRepo = {
  async findLatestActive({ email, purpose, targetUserId = null }) {
    const query = { email, purpose, consumedAt: null };
    if (targetUserId) query.targetUserId = targetUserId;
    return EmailOtpModel.findOne(query).sort({ createdAt: -1 }).lean();
  },
  async invalidatePrevious({ email, purpose, targetUserId = null }) {
    const query = { email, purpose, consumedAt: null };
    if (targetUserId) query.targetUserId = targetUserId;
    await EmailOtpModel.updateMany(query, { $set: { consumedAt: new Date() } });
  },
  async createRecord(doc) {
    const created = await EmailOtpModel.create(doc);
    return { ...doc, _id: created._id, id: String(created._id) };
  },
  async claimAttemptSlot(id, maxAttempts = OTP_MAX_ATTEMPTS, nowMs = Date.now()) {
    return EmailOtpModel.findOneAndUpdate(
      {
        _id: id,
        consumedAt: null,
        attempts: { $lt: maxAttempts },
        expiresAt: { $gt: new Date(nowMs) },
      },
      { $inc: { attempts: 1 } },
      { returnDocument: 'after' },
    ).lean();
  },
  async releaseAttemptSlot(id) {
    await EmailOtpModel.updateOne({ _id: id, attempts: { $gt: 0 } }, { $inc: { attempts: -1 } });
  },
  async markConsumed(id, when) {
    const updated = await EmailOtpModel.findOneAndUpdate(
      { _id: id, consumedAt: null },
      { $set: { consumedAt: when } },
      { returnDocument: 'after' },
    ).lean();
    return Boolean(updated);
  },
};

export function createInMemoryOtpRepo() {
  const records = [];
  let seq = 1;
  return {
    records,
    async findLatestActive({ email, purpose, targetUserId = null }) {
      const matched = records.filter(
        (r) =>
          r.email === email &&
          r.purpose === purpose &&
          r.consumedAt === null &&
          (!targetUserId || String(r.targetUserId) === String(targetUserId)),
      );
      return matched.length ? matched[matched.length - 1] : null;
    },
    async invalidatePrevious({ email, purpose, targetUserId = null }) {
      for (const rec of records) {
        if (
          rec.email === email &&
          rec.purpose === purpose &&
          rec.consumedAt === null &&
          (!targetUserId || String(rec.targetUserId) === String(targetUserId))
        ) {
          rec.consumedAt = new Date();
        }
      }
    },
    async createRecord(doc) {
      const row = { ...doc, _id: `otp_${seq++}` };
      records.push(row);
      return row;
    },
    async claimAttemptSlot(id, maxAttempts = OTP_MAX_ATTEMPTS, nowMs = Date.now()) {
      const row = records.find(
        (r) =>
          String(r._id) === String(id) &&
          r.consumedAt === null &&
          r.attempts < maxAttempts &&
          new Date(r.expiresAt).getTime() > nowMs,
      );
      if (!row) return null;
      row.attempts += 1;
      return { ...row };
    },
    async releaseAttemptSlot(id) {
      const row = records.find((r) => String(r._id) === String(id));
      if (row && row.attempts > 0) row.attempts -= 1;
    },
    async markConsumed(id, when) {
      const row = records.find((r) => String(r._id) === String(id) && r.consumedAt === null);
      if (!row) return false;
      row.consumedAt = when;
      return true;
    },
  };
}

/**
 * Generates, emails, verifies, and consumes 6-digit OTP verification codes with expiry and attempt limits.
 */
export function createOtpService({
  otpRepo = defaultOtpRepo,
  emailDeliveryService = createEmailDeliveryService(),
  secret = parseEnvConfig().authTokenSecret,
  nowFn = () => Date.now(),
  generateCodeFn = () => String(crypto.randomInt(100000, 1000000)),
} = {}) {
  const requireSecret = () => {
    if (!secret || typeof secret !== 'string' || !secret.trim()) {
      throw new Error('AUTH_TOKEN_SECRET is required for OTP verification.');
    }
    return secret;
  };
  const issueLocks = new Map();
  const withIssueLock = async (key, task) => {
    const prev = issueLocks.get(key) || Promise.resolve();
    const run = prev.then(task, task);
    const guard = run.catch(() => {});
    issueLocks.set(key, guard);
    try {
      return await run;
    } finally {
      if (issueLocks.get(key) === guard) {
        issueLocks.delete(key);
      }
    }
  };
  const issueOtp = async ({
    email,
    purpose,
    targetUserId = null,
    newEmail = null,
    awaitEmail = true,
  }) => {
    const activeSecret = requireSecret();
    const normalizedEmail = String(email || '')
      .trim()
      .toLowerCase();
    const lockKey = `${normalizedEmail}::${purpose}::${targetUserId || ''}`;
    return withIssueLock(lockKey, async () => {
      const nowMs = nowFn();

      const latest = await otpRepo.findLatestActive({
        email: normalizedEmail,
        purpose,
        targetUserId,
      });
      if (
        latest &&
        latest.resendAvailableAt &&
        new Date(latest.resendAvailableAt).getTime() > nowMs
      ) {
        const retryAfterSeconds = Math.ceil(
          (new Date(latest.resendAvailableAt).getTime() - nowMs) / 1000,
        );
        return {
          ok: false,
          status: 429,
          retryAfterSeconds,
          error: `Please wait ${retryAfterSeconds} seconds before requesting a new code.`,
        };
      }

      await otpRepo.invalidatePrevious({ email: normalizedEmail, purpose, targetUserId });

      const code = String(generateCodeFn());
      const expiresAt = new Date(nowMs + OTP_EXPIRY_MINUTES * 60 * 1000);
      const resendAvailableAt = new Date(nowMs + OTP_RESEND_COOLDOWN_SECONDS * 1000);

      const created = await otpRepo.createRecord({
        email: normalizedEmail,
        purpose,
        targetUserId,
        newEmail: newEmail ? String(newEmail).trim().toLowerCase() : null,
        codeHash: hashOtpCode(code, activeSecret),
        expiresAt,
        resendAvailableAt,
        attempts: 0,
        consumedAt: null,
      });

      const deliveryPromise = Promise.resolve(
        emailDeliveryService.sendOtpEmail({
          to: normalizedEmail,
          code,
          purpose,
          expiresMinutes: OTP_EXPIRY_MINUTES,
        }),
      );
      if (awaitEmail) {
        try {
          await deliveryPromise;
        } catch (err) {
          await otpRepo.markConsumed(created._id, new Date(nowFn())).catch(() => {});
          throw err;
        }
      } else {
        void deliveryPromise.catch((err) => {
          logger.error('[auth] Background OTP email delivery failed:', err?.message || err);
        });
      }

      return {
        ok: true,
        status: 200,
        expiresInSeconds: OTP_EXPIRY_MINUTES * 60,
        resendAfterSeconds: OTP_RESEND_COOLDOWN_SECONDS,
      };
    });
  };

  const verifyOtp = async ({ email, purpose, code, targetUserId = null, consume = false }) => {
    const activeSecret = requireSecret();
    const normalizedEmail = String(email || '')
      .trim()
      .toLowerCase();
    const cleanedCode = String(code || '').trim();
    if (!/^\d{6}$/.test(cleanedCode)) {
      return { ok: false, status: 400, error: 'Enter the 6-digit verification code.' };
    }

    const record = await otpRepo.findLatestActive({
      email: normalizedEmail,
      purpose,
      targetUserId,
    });
    if (!record) {
      return { ok: false, status: 400, error: 'Invalid or expired verification code.' };
    }

    const nowMs = nowFn();
    if (new Date(record.expiresAt).getTime() < nowMs) {
      await otpRepo.markConsumed(record._id, new Date(nowMs));
      return {
        ok: false,
        status: 400,
        error: 'Verification code has expired. Request a new code.',
      };
    }

    const claimed = await otpRepo.claimAttemptSlot(record._id, OTP_MAX_ATTEMPTS, nowMs);
    if (!claimed) {
      return {
        ok: false,
        status: 429,
        error: 'Too many invalid attempts. Please request a new verification code.',
      };
    }

    const matches = safeEqualHex(hashOtpCode(cleanedCode, activeSecret), claimed.codeHash);
    if (!matches) {
      return { ok: false, status: 400, error: 'Invalid verification code.' };
    }

    if (consume) {
      const consumed = await otpRepo.markConsumed(claimed._id, new Date(nowMs));
      if (consumed === false) {
        return { ok: false, status: 400, error: 'Invalid or expired verification code.' };
      }
    } else if (typeof otpRepo.releaseAttemptSlot === 'function') {
      await otpRepo.releaseAttemptSlot(claimed._id);
    }

    return { ok: true, status: 200, record: claimed };
  };

  return { issueOtp, verifyOtp };
}
