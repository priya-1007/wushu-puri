import { useEffect, useState } from 'react';
import {
  createAdminUser,
  deleteAdminUser,
  fetchAdminRoles,
  fetchAdminUsers,
  hasAdminPermission,
  resetAdminUserPassword,
  toggleAdminUserActive,
  updateAdminUser,
} from '../../../services/adminAccessService';
import UserEditorModal from './UserEditorModal';

/**
 * Staff accounts directory enforcing multi-role assignment, instant disable, and Platform Admin lock badges.
 */
export default function UsersListPage({ currentUser }) {
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalState, setModalState] = useState(null);

  const refreshData = async () => {
    try {
      const [usersRes, rolesRes] = await Promise.all([
        fetchAdminUsers(),
        hasAdminPermission(currentUser, 'roles.view')
          ? fetchAdminRoles()
          : Promise.resolve({ roles: [] }),
      ]);
      setUsers(usersRes.users || []);
      setRoles(rolesRes.roles || []);
    } catch (err) {
      setError(err.message || 'Unable to load staff accounts.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchAdminUsers(),
      hasAdminPermission(currentUser, 'roles.view')
        ? fetchAdminRoles()
        : Promise.resolve({ roles: [] }),
    ])
      .then(([usersRes, rolesRes]) => {
        if (!active) return;
        setUsers(usersRes.users || []);
        setRoles(rolesRes.roles || []);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load staff accounts.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [currentUser]);

  const canCreate = hasAdminPermission(currentUser, 'users.create');
  const canEdit = hasAdminPermission(currentUser, 'users.edit');
  const canHide = hasAdminPermission(currentUser, 'users.hide');
  const canDelete = hasAdminPermission(currentUser, 'users.delete');

  const handleSaveModal = async (payload) => {
    if (!modalState) return;
    if (modalState.mode === 'create') {
      await createAdminUser(payload);
    } else if (modalState.mode === 'edit') {
      await updateAdminUser(modalState.user.id, {
        displayName: payload.displayName,
        email: payload.email,
        roleIds: payload.roleIds,
      });
    } else if (modalState.mode === 'reset-password') {
      await resetAdminUserPassword(modalState.user.id, payload.password);
    }
    setModalState(null);
    await refreshData();
  };

  const handleToggleActive = async (target) => {
    setError('');
    try {
      await toggleAdminUserActive(target.id, !target.isActive);
      await refreshData();
    } catch (err) {
      setError(err.message || 'Could not update account status.');
    }
  };

  const handleDelete = async (target) => {
    setError('');
    try {
      await deleteAdminUser(target.id);
      await refreshData();
    } catch (err) {
      setError(err.message || 'Could not delete account.');
    }
  };

  const filtered = users.filter((u) => {
    if (statusFilter === 'active' && !u.isActive) return false;
    if (statusFilter === 'disabled' && u.isActive) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return `${u.displayName} ${u.email}`.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-2xl font-bold">Users</h1>
          <p className="text-sm text-on-surface-variant dark:text-on-dark-muted">
            Create staff accounts, assign one or more custom roles, or deactivate access
            immediately.
          </p>
        </div>
        {canCreate && (
          <button
            type="button"
            onClick={() => setModalState({ mode: 'create', user: null })}
            className="px-4 py-2 rounded-lg bg-ocean-teal text-white text-sm font-label font-semibold hover:opacity-90"
          >
            + Create User
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name or email..."
          className="w-full max-w-xs rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated px-3.5 py-2 text-sm"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated px-3 py-2 text-sm"
        >
          <option value="all">All Statuses</option>
          <option value="active">Active Only</option>
          <option value="disabled">Disabled Only</option>
        </select>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg bg-heritage-red/10 border border-heritage-red/30 p-3 text-sm text-heritage-red"
        >
          {error}
        </div>
      )}

      {loading ? (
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
                        {user.isActive ? 'Active' : 'Disabled'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right space-x-2 text-xs">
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
                                onClick={() => setModalState({ mode: 'edit', user })}
                                className="text-ocean-teal dark:text-temple-gold hover:underline font-medium"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => setModalState({ mode: 'reset-password', user })}
                                className="text-ocean-teal dark:text-temple-gold hover:underline font-medium"
                              >
                                Reset Password
                              </button>
                            </>
                          )}
                          {canHide && !isSelf && (
                            <button
                              type="button"
                              onClick={() => handleToggleActive(user)}
                              className="hover:underline font-medium"
                            >
                              {user.isActive ? 'Disable' : 'Enable'}
                            </button>
                          )}
                          {canDelete && !isSelf && (
                            <button
                              type="button"
                              onClick={() => handleDelete(user)}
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

      {modalState && (
        <UserEditorModal
          mode={modalState.mode}
          initialUser={modalState.user}
          roles={roles}
          currentUser={currentUser}
          onSave={handleSaveModal}
          onClose={() => setModalState(null)}
        />
      )}
    </div>
  );
}
