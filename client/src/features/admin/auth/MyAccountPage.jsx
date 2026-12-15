import { useState } from 'react';
import {
  changeOwnAdminPassword,
  validateStrongAdminPassword,
} from '../../../services/adminAuthService';

/**
 * Personal account workspace automatically available to every authenticated admin user.
 */
export default function MyAccountPage({ currentUser, onLogout }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    const complexityError = validateStrongAdminPassword(newPassword);
    if (complexityError) {
      setError(complexityError);
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('New password and confirmation do not match.');
      return;
    }

    setIsSaving(true);
    try {
      await changeOwnAdminPassword({ currentPassword, newPassword });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setSuccess('Password updated cleanly. All other active sessions were signed out.');
    } catch (err) {
      setError(err.message || 'Could not update password.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-2xl font-bold">My Account</h1>
          <p className="font-body text-sm text-on-surface-variant dark:text-on-dark-muted">
            Manage your personal credentials and inspect your granted permissions.
          </p>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="px-4 py-2 rounded-lg border border-outline dark:border-outline-dark text-sm font-label hover:bg-sand-ivory dark:hover:bg-surface-dark"
        >
          Sign Out
        </button>
      </div>

      <section className="rounded-xl bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark p-6 space-y-3">
        <h2 className="font-headline text-lg font-semibold">Profile Summary</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="block text-xs text-on-surface-variant dark:text-on-dark-muted">
              Display Name
            </span>
            <span className="font-medium">{currentUser?.displayName}</span>
          </div>
          <div>
            <span className="block text-xs text-on-surface-variant dark:text-on-dark-muted">
              Email Address
            </span>
            <span className="font-medium">{currentUser?.email}</span>
          </div>
          <div>
            <span className="block text-xs text-on-surface-variant dark:text-on-dark-muted">
              Account Access Mode
            </span>
            <span className="font-medium">
              {currentUser?.isPlatformAdmin
                ? 'Platform Admin (Full Access + Website Settings)'
                : (currentUser?.roles || []).map((r) => r.name).join(', ') || 'No roles assigned'}
            </span>
          </div>
          <div>
            <span className="block text-xs text-on-surface-variant dark:text-on-dark-muted">
              Session Security
            </span>
            <span className="font-medium">30 min inactivity / 8 hour max lifetime</span>
          </div>
        </div>
      </section>

      <section className="rounded-xl bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark p-6 space-y-4">
        <h2 className="font-headline text-lg font-semibold">Change Password</h2>
        <p className="text-xs text-on-surface-variant dark:text-on-dark-muted">
          Use at least 12 characters mixing uppercase, lowercase, a digit, and a symbol.
        </p>

        <form
          onSubmit={handlePasswordSubmit}
          className="grid grid-cols-1 gap-4 max-w-md"
          noValidate
        >
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-label">Current Password</span>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/40 dark:bg-surface-dark px-3 py-2"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-label">New Password</span>
            <input
              type="password"
              required
              autoComplete="new-password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/40 dark:bg-surface-dark px-3 py-2"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-label">Confirm New Password</span>
            <input
              type="password"
              required
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/40 dark:bg-surface-dark px-3 py-2"
            />
          </label>

          {error && (
            <p role="alert" className="text-sm text-heritage-red">
              {error}
            </p>
          )}
          {success && (
            <p role="status" className="text-sm text-ocean-teal dark:text-temple-gold">
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={isSaving}
            className="w-fit px-5 py-2 rounded-lg bg-ocean-teal text-white text-sm font-label font-semibold hover:opacity-90 disabled:opacity-60"
          >
            {isSaving ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </section>

      <section className="rounded-xl bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark p-6 space-y-3">
        <h2 className="font-headline text-lg font-semibold">
          Active Permissions ({(currentUser?.permissions || []).length})
        </h2>
        <div className="flex flex-wrap gap-2">
          {(currentUser?.permissions || []).map((code) => (
            <span
              key={code}
              className="px-2.5 py-1 rounded-md bg-sand-ivory dark:bg-surface-dark border border-outline dark:border-outline-dark font-mono text-xs"
            >
              {code}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
