import { hasAdminPermission } from '../../../services/adminAccessService';

/**
 * Shared layout for single-record CMS screens (No list screen, order, or Hide/Delete).
 */
export default function OneScreenFormLayout({
  title,
  subtitle,
  word,
  currentUser,
  saving = false,
  error = '',
  statusMessage = '',
  onSubmit,
  children,
}) {
  const canEdit = hasAdminPermission(currentUser, `${word}.edit`);

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="font-headline text-2xl font-bold">{title}</h1>
        {subtitle && (
          <p className="text-sm text-on-surface-variant dark:text-on-dark-muted">{subtitle}</p>
        )}
        {!canEdit && (
          <p className="mt-2 inline-block px-3 py-1 rounded-md bg-sand-ivory dark:bg-surface-dark border border-outline dark:border-outline-dark text-xs font-mono">
            View-only mode ({word}.edit permission required to save changes)
          </p>
        )}
      </div>

      <form onSubmit={onSubmit} className="space-y-5">
        {children}

        {error && (
          <div
            role="alert"
            className="rounded-lg bg-heritage-red/10 border border-heritage-red/30 p-3 text-sm text-heritage-red"
          >
            {error}
          </div>
        )}
        {statusMessage && (
          <div
            role="status"
            className="rounded-lg bg-ocean-teal/10 border border-ocean-teal/30 p-3 text-sm text-ocean-teal dark:text-temple-gold"
          >
            {statusMessage}
          </div>
        )}

        {canEdit && (
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-lg bg-ocean-teal text-white text-sm font-label font-semibold hover:opacity-90 disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        )}
      </form>
    </div>
  );
}
