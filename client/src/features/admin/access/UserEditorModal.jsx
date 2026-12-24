import { useState } from 'react';
import { canAssignPermissionsSubset } from '../../../services/adminAccessService';
import { validateStrongAdminPassword } from '../../../services/adminAuthService';
import PasswordField from '../auth/PasswordField';
import EmailChangeOtpSection from './EmailChangeOtpSection';

const isReservedPlatformRoleName = (name) =>
  String(name || '')
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, ' ') === 'platform admin';

/**
 * Modal form for creating or editing non-Platform-Admin users with duplicate-email prevention and OTP email change.
 */
export default function UserEditorModal({
  mode,
  initialUser,
  roles = [],
  existingEmails = [],
  currentUser,
  onSave,
  onEmailUpdated,
  onNotify,
  onClose,
}) {
  const [displayName, setDisplayName] = useState(initialUser?.displayName || '');
  const [email, setEmail] = useState(initialUser?.email || '');
  const [password, setPassword] = useState('');
  const [selectedRoleIds, setSelectedRoleIds] = useState(
    new Set((initialUser?.roles || []).map((r) => r.id)),
  );
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const visibleRoles = roles.filter((role) => !isReservedPlatformRoleName(role.name));

  const toggleRole = (role) => {
    if (!canAssignPermissionsSubset(currentUser, role.permissions || [])) return;
    setSelectedRoleIds((prev) => {
      const next = new Set(prev);
      if (next.has(role.id)) next.delete(role.id);
      else next.add(role.id);
      return next;
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    const normalizedEmail = email.trim().toLowerCase();

    if (mode !== 'reset-password') {
      if (!displayName.trim()) {
        setError('Display name is required.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
        setError('Enter a valid email address.');
        return;
      }
      if (mode === 'create' && existingEmails.includes(normalizedEmail)) {
        const msg = 'An account with this email already exists.';
        setError(msg);
        onNotify?.('error', msg);
        return;
      }
    }

    if (mode === 'create' || mode === 'reset-password') {
      const strengthError = validateStrongAdminPassword(password);
      if (strengthError) {
        setError(strengthError);
        return;
      }
    }

    setSaving(true);
    try {
      await onSave({
        displayName: displayName.trim(),
        email: normalizedEmail,
        password,
        roleIds: Array.from(selectedRoleIds),
      });
    } catch (err) {
      setError(err.message || 'Operation failed.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="w-full max-w-lg rounded-2xl bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark p-6 space-y-4 text-on-surface dark:text-on-dark my-auto">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-lg font-bold">
            {mode === 'create'
              ? 'Create Staff User'
              : mode === 'reset-password'
                ? `Reset Password: ${initialUser?.displayName}`
                : `Edit User: ${initialUser?.displayName}`}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-sm text-on-surface-variant dark:text-on-dark-muted hover:underline"
          >
            Close
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {mode !== 'reset-password' && (
            <>
              <label className="flex flex-col gap-1 text-sm">
                <span className="font-label">Display Name *</span>
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/40 dark:bg-surface-dark px-3 py-2"
                />
              </label>

              {mode === 'create' ? (
                <label className="flex flex-col gap-1 text-sm">
                  <span className="font-label">Email Address *</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="staff@puriwushu.org"
                    className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/40 dark:bg-surface-dark px-3 py-2"
                  />
                </label>
              ) : (
                <div className="space-y-2">
                  <label className="flex flex-col gap-1 text-sm">
                    <span className="font-label">Registered Email Address</span>
                    <input
                      type="email"
                      readOnly
                      disabled
                      value={email}
                      className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/20 dark:bg-surface-dark/60 px-3 py-2 text-on-surface-variant dark:text-on-dark-muted cursor-not-allowed"
                    />
                  </label>
                  {currentUser?.isPlatformAdmin && initialUser?.id ? (
                    <EmailChangeOtpSection
                      userId={initialUser.id}
                      currentEmail={email}
                      existingEmails={existingEmails.filter((e) => e !== email.toLowerCase())}
                      onNotify={onNotify}
                      onEmailUpdated={async (updatedEmail) => {
                        setEmail(updatedEmail);
                        await onEmailUpdated?.(updatedEmail);
                      }}
                    />
                  ) : (
                    <p className="text-xs text-on-surface-variant dark:text-on-dark-muted">
                      Only the Platform Admin can change a user&apos;s email address.
                    </p>
                  )}
                </div>
              )}
            </>
          )}

          {(mode === 'create' || mode === 'reset-password') && (
            <PasswordField
              id="user-modal-password"
              label={mode === 'reset-password' ? 'New Temporary Password *' : 'Initial Password *'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              required
              placeholder="Min 12 chars with upper, lower, digit & symbol"
              helperText="User will be required to change this temporary password on first sign-in."
              inputClassName="w-full rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/40 dark:bg-surface-dark pl-3 pr-11 py-2 text-sm text-on-surface dark:text-on-dark focus:outline-none focus:ring-2 focus:ring-ocean-teal dark:focus:ring-temple-gold"
            />
          )}

          {mode !== 'reset-password' && (
            <div className="space-y-2">
              <span className="block font-label text-sm">Assign Roles (Multiple Allowed)</span>
              <div className="max-h-44 overflow-y-auto space-y-1.5 rounded-lg border border-outline dark:border-outline-dark p-3">
                {visibleRoles.map((role) => {
                  const assignable = canAssignPermissionsSubset(
                    currentUser,
                    role.permissions || [],
                  );
                  return (
                    <label
                      key={role.id}
                      className={`flex items-start gap-2.5 text-sm ${
                        assignable ? 'cursor-pointer' : 'opacity-50 cursor-not-allowed'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedRoleIds.has(role.id)}
                        disabled={!assignable}
                        onChange={() => toggleRole(role)}
                        className="mt-0.5 h-4 w-4 accent-ocean-teal"
                      />
                      <span>
                        <strong className="font-medium">{role.name}</strong>
                        <span className="block text-xs text-on-surface-variant dark:text-on-dark-muted">
                          {role.permissions.length} permissions
                          {!assignable ? ' — includes permissions you do not hold' : ''}
                        </span>
                      </span>
                    </label>
                  );
                })}
                {visibleRoles.length === 0 && (
                  <p className="text-xs text-on-surface-variant dark:text-on-dark-muted">
                    No custom roles created yet.
                  </p>
                )}
              </div>
            </div>
          )}

          {error && (
            <p role="alert" className="text-sm text-heritage-red">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-outline dark:border-outline-dark text-sm font-label"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 rounded-lg bg-ocean-teal text-white text-sm font-label font-semibold disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
