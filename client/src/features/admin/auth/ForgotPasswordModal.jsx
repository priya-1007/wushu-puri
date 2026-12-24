import { useEffect, useState } from 'react';
import {
  completePasswordResetWithOtp,
  requestPasswordResetOtp,
  validateStrongAdminPassword,
  verifyPasswordResetOtp,
} from '../../../services/adminAuthService';
import PasswordField from './PasswordField';

/**
 * Multi-step Forgot Password flow supporting Email OTP delivery, 60s resend cooldown, verification, and reset.
 */
export default function ForgotPasswordModal({
  initialEmail = '',
  onClose,
  onResetSuccess,
  onNotify,
}) {
  const [step, setStep] = useState('email');
  const [email, setEmail] = useState(initialEmail);
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [cooldown, setCooldown] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const timer = setTimeout(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const handleRequestOtp = async (event) => {
    event?.preventDefault();
    setError('');
    setStatusMessage('');
    const normalized = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
      setError('Enter a valid registered email address.');
      return;
    }

    setBusy(true);
    try {
      const res = await requestPasswordResetOtp({ email: normalized });
      const msg =
        res.message || 'Verification code sent. Check your inbox (expires in 10 minutes).';
      setStatusMessage(msg);
      onNotify?.('success', 'Verification code sent to your email.');
      setCooldown(res.resendAfterSeconds || 60);
      setStep('verify');
    } catch (err) {
      const msg = err.message || 'Could not send verification code.';
      setError(msg);
      onNotify?.('error', msg);
      if (err.statusCode === 429) {
        setStep('verify');
      }
    } finally {
      setBusy(false);
    }
  };

  const handleVerifyOtp = async (event) => {
    event.preventDefault();
    setError('');
    setStatusMessage('');
    if (!/^\d{6}$/.test(otp.trim())) {
      setError('Enter the 6-digit verification code.');
      return;
    }

    setBusy(true);
    try {
      const res = await verifyPasswordResetOtp({
        email: email.trim().toLowerCase(),
        otp: otp.trim(),
      });
      setStatusMessage(res.message || 'Code verified. Create your new password.');
      onNotify?.('success', 'Verification code confirmed.');
      setStep('reset');
    } catch (err) {
      const msg = err.message || 'Invalid verification code.';
      setError(msg);
      onNotify?.('error', msg);
    } finally {
      setBusy(false);
    }
  };

  const handleCompleteReset = async (event) => {
    event.preventDefault();
    setError('');
    setStatusMessage('');
    const strengthErr = validateStrongAdminPassword(newPassword);
    if (strengthErr) {
      setError(strengthErr);
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('New password and confirmation do not match.');
      return;
    }

    setBusy(true);
    try {
      const res = await completePasswordResetWithOtp({
        email: email.trim().toLowerCase(),
        otp: otp.trim(),
        newPassword,
      });
      const msg = res.message || 'Password reset successfully. Sign in with your new password.';
      onNotify?.('success', 'Password changed successfully.');
      onResetSuccess?.(msg, email.trim().toLowerCase());
      onClose?.();
    } catch (err) {
      const msg = err.message || 'Could not reset password.';
      setError(msg);
      onNotify?.('error', msg);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="forgot-password-title"
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
    >
      <div className="w-full max-w-md rounded-2xl bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark shadow-xl p-6 space-y-4 text-on-surface dark:text-on-dark">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-ocean-teal dark:text-temple-gold">
              Account Recovery
            </p>
            <h2 id="forgot-password-title" className="font-headline text-xl font-bold mt-0.5">
              Forgot Password
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close forgot password dialog"
            className="text-xs font-label text-on-surface-variant dark:text-on-dark-muted hover:text-heritage-red"
          >
            Close
          </button>
        </div>

        <p className="text-xs text-on-surface-variant dark:text-on-dark-muted">
          Staff accounts reset via email OTP verification. Platform Admin recovery runs via the
          server CLI tool (<code className="font-mono">npm run reset:admin-password</code>).
        </p>

        {statusMessage && (
          <div
            role="status"
            className="rounded-lg border border-ocean-teal/40 dark:border-temple-gold/40 bg-ocean-teal/10 dark:bg-temple-gold/10 px-3 py-2 text-xs text-ocean-teal dark:text-temple-gold"
          >
            {statusMessage}
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-lg border border-heritage-red/40 bg-heritage-red/10 px-3 py-2 text-xs text-heritage-red"
          >
            {error}
          </div>
        )}

        {step === 'email' && (
          <form onSubmit={handleRequestOtp} className="space-y-4" noValidate>
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-label font-medium">Registered Email Address</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="staff@puriwushu.org"
                className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/50 dark:bg-surface-dark px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-teal dark:focus:ring-temple-gold"
              />
            </label>
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-lg bg-ocean-teal text-white font-label text-sm font-semibold py-2.5 hover:opacity-90 disabled:opacity-60"
            >
              {busy ? 'Sending Code...' : 'Send Verification Code'}
            </button>
          </form>
        )}

        {step === 'verify' && (
          <form onSubmit={handleVerifyOtp} className="space-y-4" noValidate>
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-label font-medium">6-Digit Verification Code</span>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="Enter 6-digit code"
                className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/50 dark:bg-surface-dark px-3.5 py-2.5 text-sm tracking-widest font-mono focus:outline-none focus:ring-2 focus:ring-ocean-teal dark:focus:ring-temple-gold"
              />
            </label>
            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => setStep('email')}
                className="text-on-surface-variant dark:text-on-dark-muted hover:underline"
              >
                Change email
              </button>
              <button
                type="button"
                disabled={busy || cooldown > 0}
                onClick={handleRequestOtp}
                className="text-ocean-teal dark:text-temple-gold hover:underline disabled:opacity-50"
              >
                {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend Code'}
              </button>
            </div>
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-lg bg-ocean-teal text-white font-label text-sm font-semibold py-2.5 hover:opacity-90 disabled:opacity-60"
            >
              {busy ? 'Verifying...' : 'Verify Code'}
            </button>
          </form>
        )}

        {step === 'reset' && (
          <form onSubmit={handleCompleteReset} className="space-y-4" noValidate>
            <PasswordField
              id="forgot-new-password"
              label="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              autoComplete="new-password"
              required
              helperText="At least 12 characters with uppercase, lowercase, number, and symbol."
            />
            <PasswordField
              id="forgot-confirm-password"
              label="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              required
            />
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-lg bg-ocean-teal text-white font-label text-sm font-semibold py-2.5 hover:opacity-90 disabled:opacity-60"
            >
              {busy ? 'Resetting Password...' : 'Set New Password'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
