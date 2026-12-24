import { useState } from 'react';
import {
  changeOwnAdminPassword,
  validateStrongAdminPassword,
} from '../../../services/adminAuthService';
import { ACTION_LABELS, groupGrantedPermissionsByCard } from '../access/permissionGrouping';
import PasswordField from './PasswordField';

/**
 * Personal account workspace automatically available to every authenticated admin user.
 */
export default function MyAccountPage({ currentUser, onLogout, onNotify }) {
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
      onNotify?.('success', 'Password changed successfully.');
    } catch (err) {
      const msg = err.message || 'Could not update password.';
      setError(msg);
      onNotify?.('error', msg);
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
          <PasswordField
            id="my-account-current-password"
            label="Current Password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
          <PasswordField
            id="my-account-new-password"
            label="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            autoComplete="new-password"
            required
          />
          <PasswordField
            id="my-account-confirm-password"
            label="Confirm New Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            autoComplete="new-password"
            required
          />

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

      <section className="rounded-xl bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-headline text-lg font-semibold">
            Active Permissions ({(currentUser?.permissions || []).length})
          </h2>
          <span className="text-xs text-on-surface-variant dark:text-on-dark-muted">
            Organized per website page &amp; module
          </span>
        </div>

        {(() => {
          const permissionCards = groupGrantedPermissionsByCard(
            currentUser?.permissions || [],
            currentUser?.isPlatformAdmin,
          );
          if (permissionCards.length === 0) {
            return (
              <p className="text-sm text-on-surface-variant dark:text-on-dark-muted">
                No module permissions are currently assigned to your account.
              </p>
            );
          }
          return (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {permissionCards.map((card) => (
                <article
                  key={card.word}
                  className="rounded-xl border border-outline dark:border-outline-dark bg-sand-ivory/40 dark:bg-surface-dark p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-ocean-teal dark:text-temple-gold">
                        {card.groupTitle}
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-surface dark:bg-surface-dark-elevated border border-outline/70 dark:border-outline-dark font-mono text-[10px] text-on-surface-variant dark:text-on-dark-muted shrink-0">
                        {card.word}
                      </span>
                    </div>
                    <h3 className="font-headline text-sm font-bold mt-1">{card.title}</h3>
                    <p className="text-xs text-on-surface-variant dark:text-on-dark-muted mt-0.5">
                      {card.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-outline/60 dark:border-outline-dark">
                    {card.actions.map((action) => (
                      <span
                        key={`${card.word}.${action}`}
                        className="px-2 py-0.5 rounded-md border border-ocean-teal/40 dark:border-temple-gold/40 bg-ocean-teal/10 dark:bg-temple-gold/10 text-ocean-teal dark:text-temple-gold font-label text-[11px] font-medium"
                      >
                        {ACTION_LABELS[action] || action}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          );
        })()}
      </section>
    </div>
  );
}
