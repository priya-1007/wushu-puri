import { hasAdminPermission } from '../../../services/adminAccessService';
import DeleteConfirmModal from '../content/DeleteConfirmModal';
import UserEditorModal from './UserEditorModal';
import { useUsersDirectory } from './useUsersDirectory';

/**
 * Staff accounts directory enforcing multi-role assignment, instant disable/reactivate, and confirmation before delete.
 */
export default function UsersListPage({ currentUser, onNotify }) {
  const { state, setField, refreshData, saveModal, toggleActive, confirmDelete } =
    useUsersDirectory({ currentUser, onNotify });

  const canCreate = hasAdminPermission(currentUser, 'users.create');
  const canEdit = hasAdminPermission(currentUser, 'users.edit');
  const canHide = hasAdminPermission(currentUser, 'users.hide');
  const canDelete = hasAdminPermission(currentUser, 'users.delete');

  const existingEmails = state.users
    .map((u) => String(u.email || '').toLowerCase())
    .filter(Boolean);

  const filtered = state.users.filter((u) => {
    if (!currentUser?.isPlatformAdmin && u.isPlatformAdmin) return false;
    if (state.statusFilter === 'active' && !u.isActive) return false;
    if (state.statusFilter === 'disabled' && u.isActive) return false;
    const q = state.query.trim().toLowerCase();
    if (!q) return true;
    return `${u.displayName} ${u.email}`.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-2xl font-bold">Users</h1>
          <p className="text-sm text-on-surface-variant dark:text-on-dark-muted">
            Create staff accounts, assign one or more custom roles, or deactivate and reactivate
            access immediately.
          </p>
        </div>
        {canCreate && (
          <button
            type="button"
            onClick={() => setField('modalState', { mode: 'create', user: null })}
            className="px-4 py-2 rounded-lg bg-ocean-teal text-white text-sm font-label font-semibold hover:opacity-90"
          >
            + Create User
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={state.query}
          onChange={(e) => setField('query', e.target.value)}
          placeholder="Search name or email..."
          className="w-full max-w-xs rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated px-3.5 py-2 text-sm text-on-surface dark:text-on-dark"
        />
        <select
          value={state.statusFilter}
          onChange={(e) => setField('statusFilter', e.target.value)}
          className="rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated px-3 py-2 text-sm text-on-surface dark:text-on-dark"
        >
          <option value="all">All Statuses</option>
          <option value="active">Active Only</option>
          <option value="disabled">Deactivated Only</option>
        </select>
      </div>

      {state.error && (
        <div
          role="alert"
          className="rounded-lg bg-heritage-red/10 border border-heritage-red/30 p-3 text-sm text-heritage-red"
        >
          {state.error}
        </div>
      )}

      {state.loading ? (
        <p className="text-sm text-on-surface-variant dark:text-on-dark-muted">Loading users...</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated">
          <table className="w-full text-left text-sm">
            <thead className="bg-sand-ivory dark:bg-surface-dark border-b border-outline dark:border-outline-dark text-xs uppercase font-mono">
              <tr>
                <th className="px-4 py-3">Name & Email</th>
                <th className="px-4 py-3">Roles</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline dark:divide-outline-dark">
              {filtered.map((user) => {
                const isSelf = user.id === currentUser?.id;
                const lockedPlatformAdmin = Boolean(user.isPlatformAdmin);
                return (
                  <tr key={user.id}>
                    <td className="px-4 py-3">
                      <span className="font-medium block">{user.displayName}</span>
                      <span className="text-xs text-on-surface-variant dark:text-on-dark-muted">
                        {user.email}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs">
                      {lockedPlatformAdmin
                        ? 'Platform Admin (Protected)'
                        : (user.roles || []).map((r) => r.name).join(', ') || 'No roles'}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-xs font-mono ${
                          user.isActive
                            ? 'bg-ocean-teal/15 text-ocean-teal dark:text-temple-gold'
                            : 'bg-heritage-red/15 text-heritage-red'
                        }`}
                      >
                        {user.isActive ? 'Active' : 'Deactivated'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right space-x-2 text-xs whitespace-nowrap">
                      {lockedPlatformAdmin ? (
                        <span className="text-on-surface-variant dark:text-on-dark-muted font-mono">
                          CLI Managed Only
                        </span>
                      ) : (
                        <>
                          {canEdit && (
                            <>
                              <button
                                type="button"
                                onClick={() => setField('modalState', { mode: 'edit', user })}
                                className="text-ocean-teal dark:text-temple-gold hover:underline font-medium"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setField('modalState', { mode: 'reset-password', user })
                                }
                                className="text-ocean-teal dark:text-temple-gold hover:underline font-medium"
                              >
                                Reset Password
                              </button>
                            </>
                          )}
                          {canHide && !isSelf && (
                            <button
                              type="button"
                              onClick={() => toggleActive(user)}
                              className="hover:underline font-medium"
                            >
                              {user.isActive ? 'Deactivate' : 'Reactivate'}
                            </button>
                          )}
                          {canDelete && !isSelf && (
                            <button
                              type="button"
                              onClick={() => setField('pendingDelete', user)}
                              className="text-heritage-red hover:underline font-medium"
                            >
                              Delete
                            </button>
                          )}
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {state.modalState && (
        <UserEditorModal
          mode={state.modalState.mode}
          initialUser={state.modalState.user}
          roles={state.roles}
          existingEmails={existingEmails}
          currentUser={currentUser}
          onSave={saveModal}
          onNotify={onNotify}
          onEmailUpdated={refreshData}
          onClose={() => setField('modalState', null)}
        />
      )}

      {state.pendingDelete && (
        <DeleteConfirmModal
          title="Delete Staff Account"
          itemName={`${state.pendingDelete.displayName} (${state.pendingDelete.email})`}
          cascadeWarning="Active sessions for this account will stop working immediately."
          deleting={state.deleting}
          onConfirm={confirmDelete}
          onCancel={() => setField('pendingDelete', null)}
        />
      )}
    </div>
  );
}
