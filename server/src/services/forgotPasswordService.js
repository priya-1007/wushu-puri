import bcrypt from 'bcryptjs';
import { AdminUserModel } from '../models/AdminUserModel.js';
import { logger } from '../utils/logger.js';
import { BCRYPT_ROUNDS, validateStrongPassword } from './authSessionService.js';
import { createOtpService } from './otpService.js';

const GENERIC_REQUEST_MESSAGE =
  'If an active staff account is registered with this email, a 6-digit verification code has been sent.';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Handles staff Forgot Password OTP requests, verification, and password replacement.
 */
export function createForgotPasswordService({
  otpService = createOtpService(),
  findUserByEmail = (email) => AdminUserModel.findOne({ email }).select('+passwordHash').lean(),
  updateUserPasswordHash = (userId, passwordHash) =>
    AdminUserModel.updateOne(
      { _id: userId },
      { $set: { passwordHash, mustChangePassword: false }, $inc: { tokenVersion: 1 } },
    ),
} = {}) {
  const requestResetOtp = async ({ email } = {}) => {
    const normalizedEmail = String(email || '')
      .trim()
      .toLowerCase();
    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      return { ok: false, status: 400, error: 'Enter a valid email address.' };
    }

    const user = await findUserByEmail(normalizedEmail);
    if (!user || user.isActive === false || user.isPlatformAdmin) {
      logger.info('[auth] Forgot-password OTP ignored for unknown, inactive, or protected email.');
      return { ok: true, status: 200, message: GENERIC_REQUEST_MESSAGE };
    }

    const issued = await otpService.issueOtp({
      email: normalizedEmail,
      purpose: 'forgot_password',
      targetUserId: user._id || user.id,
      awaitEmail: false,
    });
    if (!issued.ok) {
      logger.info(
        `[auth] Forgot-password OTP suppressed during cooldown (${issued.retryAfterSeconds || 60}s remaining).`,
      );
      return { ok: true, status: 200, message: GENERIC_REQUEST_MESSAGE };
    }

    return {
      ok: true,
      status: 200,
      message: GENERIC_REQUEST_MESSAGE,
    };
  };

  const verifyResetOtp = async ({ email, otp } = {}) => {
    const normalizedEmail = String(email || '')
      .trim()
      .toLowerCase();
    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      return { ok: false, status: 400, error: 'Enter a valid email address.' };
    }
    const user = await findUserByEmail(normalizedEmail);
    if (!user || user.isActive === false || user.isPlatformAdmin) {
      return { ok: false, status: 400, error: 'Invalid or expired verification code.' };
    }
    const verification = await otpService.verifyOtp({
      email: normalizedEmail,
      purpose: 'forgot_password',
      code: otp,
      targetUserId: user._id || user.id,
      consume: false,
    });
    if (!verification.ok) {
      return verification;
    }
    return { ok: true, status: 200, message: 'Verification code confirmed.' };
  };

  const completeReset = async ({ email, otp, newPassword } = {}) => {
    const normalizedEmail = String(email || '')
      .trim()
      .toLowerCase();
    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      return { ok: false, status: 400, error: 'Enter a valid email address.' };
    }

    const passwordErr = validateStrongPassword(newPassword);
    if (passwordErr) {
      return { ok: false, status: 400, error: passwordErr };
    }

    const user = await findUserByEmail(normalizedEmail);
    if (!user || user.isActive === false || user.isPlatformAdmin) {
      return { ok: false, status: 400, error: 'Invalid or expired verification code.' };
    }

    const verification = await otpService.verifyOtp({
      email: normalizedEmail,
      purpose: 'forgot_password',
      code: otp,
      targetUserId: user._id || user.id,
      consume: true,
    });
    if (!verification.ok) {
      return verification;
    }

    const passwordHash = await bcrypt.hash(newPassword, BCRYPT_ROUNDS);
    await updateUserPasswordHash(user._id || user.id, passwordHash);

    return { ok: true, status: 200, message: 'Password reset successfully. You can now sign in.' };
  };

  return { requestResetOtp, verifyResetOtp, completeReset };
}
