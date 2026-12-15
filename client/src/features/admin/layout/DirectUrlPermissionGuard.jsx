import { Link } from 'react-router-dom';
import { hasAdminPermission } from '../../../services/adminAccessService';

/**
 * Direct-URL authorization guard rendering exact denied message when permission is lacking.
 */
export default function DirectUrlPermissionGuard({
  currentUser,
  permission,
  requirePlatformAdmin = false,
  children,
}) {
  const allowed = requirePlatformAdmin
    ? Boolean(currentUser?.isPlatformAdmin)
    : hasAdminPermission(currentUser, permission);

  if (!allowed) {
    return (
      <div className="max-w-xl rounded-xl border border-heritage-red/30 bg-surface dark:bg-surface-dark-elevated p-6 space-y-3">
        <h1 className="font-headline text-xl font-bold text-heritage-red">
          You don't have permission to view this page.
        </h1>
        <p className="text-sm text-on-surface-variant dark:text-on-dark-muted">
          Your current roles do not include access to this screen. Return to My Account or contact
          an administrator if you need additional access.
        </p>
        <Link
          to="/admin/my-account"
          className="inline-block px-4 py-2 rounded-lg bg-ocean-teal text-white text-xs font-label font-semibold"
        >
          Go to My Account
        </Link>
      </div>
    );
  }

  return children;
}
