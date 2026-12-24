import { useState } from 'react';
import {
  changeOwnAdminPassword,
  validateStrongAdminPassword,
} from '../../../services/adminAuthService';
import PasswordField from './PasswordField';

/**
 * Blocking first-time password change dialog shown immediately when mustChangePassword is true.
 */
export default function FirstLoginPasswordModal({ currentUser, onPasswordChanged, onLogout }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (!currentPassword) {
      setError('Enter your initial temporary password.');
      return;
    }
    const complexityError = validateStrongAdminPassword(newPassword);
    if (complexityError) {
      setError(complexityError);
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('New password and confirmation do not match.');
      return;
    }

    setSaving(true);
    try {
      const res = await changeOwnAdminPassword({ currentPassword, newPassword });
      onPasswordChanged?.(res.user || { ...currentUser, mustChangePassword: false });
    } catch (err) {
      setError(err.message || 'Could not update your password.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="first-login-password-title"
      className="fixed inset-0 z-50 bg-deep-dark-teal/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="w-full max-w-md rounded-2xl bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark shadow-2xl p-6 space-y-4 text-on-surface dark:text-on-dark">
        <div>
          <span className="inline-block px-2.5 py-0.5 rounded bg-temple-gold/20 text-temple-gold font-mono text-[11px] uppercase">
            First-Time Security Check
          </span>
          <h2 id="first-login-password-title" className="font-headline text-xl font-bold mt-2">
            Create Your New Password
          </h2>
          <p className="text-xs text-on-surface-variant dark:text-on-dark-muted mt-1">
            Welcome, <strong>{currentUser?.displayName}</strong>. You must replace your temporary
            initial password before accessing the Admin Dashboard.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
          <PasswordField
            id="first-login-temp-pw"
            label="Initial / Temporary Password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
          <PasswordField
            id="first-login-new-pw"
            label="New Personal Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            autoComplete="new-password"
            required
            helperText="Minimum 12 characters with uppercase, lowercase, number, and symbol."
          />
          <PasswordField
            id="first-login-confirm-pw"
            label="Confirm New Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            autoComplete="new-password"
            required
          />

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-heritage-red/40 bg-heritage-red/10 px-3 py-2 text-xs text-heritage-red"
            >
              {error}
            </div>
          )}

          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={onLogout}
              className="px-3.5 py-2 rounded-lg border border-outline dark:border-outline-dark text-xs font-label hover:bg-sand-ivory dark:hover:bg-surface-dark"
            >
              Sign Out
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-lg bg-ocean-teal text-white text-sm font-label font-semibold hover:opacity-90 disabled:opacity-60"
            >
              {saving ? 'Updating...' : 'Save Password & Continue'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
