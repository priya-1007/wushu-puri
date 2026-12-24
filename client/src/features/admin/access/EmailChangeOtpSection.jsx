import { useEffect, useState } from 'react';
import {
  requestUserEmailChangeOtp,
  verifyUserEmailChangeOtp,
} from '../../../services/adminAccessService';

/**
 * Platform-Admin-only OTP email verification widget for changing a staff user's registered email.
 */
export default function EmailChangeOtpSection({
  userId,
  currentEmail,
  existingEmails = [],
  onEmailUpdated,
  onNotify,
}) {
  const [newEmail, setNewEmail] = useState('');
  const [otpSentTo, setOtpSentTo] = useState('');
  const [otp, setOtp] = useState('');
  const [cooldown, setCooldown] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const t = setTimeout(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const handleSendOtp = async () => {
    setError('');
    const normalized = newEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
      setError('Enter a valid new email address.');
      return;
    }
    if (normalized === String(currentEmail || '').toLowerCase()) {
      setError('New email must be different from the current email.');
      return;
    }
    if (existingEmails.includes(normalized)) {
      setError('This email address is already registered to another account.');
      return;
    }

    setBusy(true);
    try {
      const res = await requestUserEmailChangeOtp(userId, normalized);
      setOtpSentTo(normalized);
      setCooldown(res.resendAfterSeconds || 60);
      onNotify?.('success', res.message || `Verification code sent to ${normalized}.`);
    } catch (err) {
      setError(err.message || 'Could not send verification code.');
      onNotify?.('error', err.message || 'Could not send verification code.');
    } finally {
      setBusy(false);
    }
  };

  const handleVerifyOtp = async () => {
    setError('');
    if (!/^\d{6}$/.test(otp.trim())) {
      setError('Enter the 6-digit verification code sent to the new email.');
      return;
    }
    setBusy(true);
    try {
      const res = await verifyUserEmailChangeOtp(userId, {
        newEmail: otpSentTo,
        otp: otp.trim(),
      });
      onNotify?.('success', res.message || 'Email verified successfully.');
      setOtp('');
      setOtpSentTo('');
      setNewEmail('');
      await onEmailUpdated?.(res.email);
    } catch (err) {
      setError(err.message || 'Invalid verification code.');
      onNotify?.('error', err.message || 'Invalid verification code.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-xl border border-ocean-teal/30 dark:border-temple-gold/30 bg-sand-ivory/50 dark:bg-surface-dark p-3.5 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-ocean-teal dark:text-temple-gold">
          Platform Admin — Change Email (OTP Verified)
        </span>
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          value={newEmail}
          onChange={(e) => setNewEmail(e.target.value)}
          placeholder="new-email@puriwushu.org"
          className="flex-1 rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated px-3 py-1.5 text-sm"
        />
        <button
          type="button"
          disabled={busy || cooldown > 0}
          onClick={handleSendOtp}
          className="px-3 py-1.5 rounded-lg bg-ocean-teal text-white text-xs font-label font-semibold disabled:opacity-50"
        >
          {cooldown > 0 ? `Resend (${cooldown}s)` : otpSentTo ? 'Resend Code' : 'Send Code'}
        </button>
      </div>

      {otpSentTo && (
        <div className="flex flex-col sm:flex-row gap-2 pt-1">
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder={`6-digit code sent to ${otpSentTo}`}
            className="flex-1 rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated px-3 py-1.5 text-sm font-mono tracking-widest"
          />
          <button
            type="button"
            disabled={busy}
            onClick={handleVerifyOtp}
            className="px-3 py-1.5 rounded-lg bg-temple-gold text-on-temple-gold text-xs font-label font-semibold disabled:opacity-50"
          >
            Verify & Update Email
          </button>
        </div>
      )}

      {error && (
        <p role="alert" className="text-xs text-heritage-red">
          {error}
        </p>
      )}
    </div>
  );
}
