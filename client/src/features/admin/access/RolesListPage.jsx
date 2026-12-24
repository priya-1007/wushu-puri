import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  deleteAdminRole,
  fetchAdminRoles,
  hasAdminPermission,
} from '../../../services/adminAccessService';

/**
 * Dynamic Roles directory listing custom database roles, user counts, and safe delete prompt.
 */
export default function RolesListPage({ currentUser, onNotify }) {
  const [roles, setRoles] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pendingDelete, setPendingDelete] = useState(null);

  const loadRoles = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchAdminRoles();
      setRoles(data.roles || []);
    } catch (err) {
      setError(err.message || 'Unable to load roles.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetchAdminRoles()
      .then((data) => {
        if (active) setRoles(data.roles || []);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load roles.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const canCreate = hasAdminPermission(currentUser, 'roles.create');
  const canEdit = hasAdminPermission(currentUser, 'roles.edit');
  const canDelete = hasAdminPermission(currentUser, 'roles.delete');

  const handleRequestDelete = async (role) => {
    setError('');
    try {
      await deleteAdminRole(role.id, { confirm: false });
      await loadRoles();
    } catch (err) {
      if (err.statusCode === 409) {
        setPendingDelete({ role, message: err.message });
      } else {
        setError(err.message || 'Could not delete role.');
      }
    }
  };

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return;
    try {
      await deleteAdminRole(pendingDelete.role.id, { confirm: true });
      setPendingDelete(null);
      onNotify?.('success', 'Role deleted successfully.');
      await loadRoles();
    } catch (err) {
      const msg = err.message || 'Could not delete role.';
      setError(msg);
      onNotify?.('error', msg);
      setPendingDelete(null);
    }
  };

  const filtered = roles.filter((r) => {
    const normalizedName = String(r.name || '')
      .trim()
      .toLowerCase()
      .replace(/[\s_-]+/g, ' ');
    if (normalizedName === 'platform admin') return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return `${r.name} ${r.description}`.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-2xl font-bold">Roles</h1>
          <p className="text-sm text-on-surface-variant dark:text-on-dark-muted">
            Create custom roles with any name and choose screen permissions cleanly.
          </p>
        </div>
        {canCreate && (
          <Link
            to="/admin/roles/new"
            className="px-4 py-2 rounded-lg bg-ocean-teal text-white text-sm font-label font-semibold hover:opacity-90"
          >
            + Create Role
          </Link>
        )}
      </div>

      <div className="flex items-center gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search roles by name or description..."
          className="w-full max-w-sm rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated px-3.5 py-2 text-sm"
        />
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg bg-heritage-red/10 border border-heritage-red/30 p-3 text-sm text-heritage-red"
        >
          {error}
        </div>
      )}

      {pendingDelete && (
        <div className="rounded-xl border border-heritage-red/40 bg-surface dark:bg-surface-dark-elevated p-4 space-y-3">
          <p className="font-label text-sm font-semibold text-heritage-red">
            {pendingDelete.message}
          </p>
          <p className="text-xs text-on-surface-variant dark:text-on-dark-muted">
            User accounts will remain intact and lose only permissions exclusive to{' '}
            <strong>{pendingDelete.role.name}</strong>.
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleConfirmDelete}
              className="px-3.5 py-1.5 rounded-lg bg-heritage-red text-white text-xs font-label font-semibold"
            >
              Remove Role from Users & Delete
            </button>
            <button
              type="button"
              onClick={() => setPendingDelete(null)}
              className="px-3.5 py-1.5 rounded-lg border border-outline dark:border-outline-dark text-xs font-label"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <p className="text-sm text-on-surface-variant dark:text-on-dark-muted">Loading roles...</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated">
          <table className="w-full text-left text-sm">
            <thead className="bg-sand-ivory dark:bg-surface-dark border-b border-outline dark:border-outline-dark text-xs uppercase font-mono">
              <tr>
                <th className="px-4 py-3">Role Name</th>
                <th className="px-4 py-3">Description</th>
                <th className="px-4 py-3">Permissions</th>
                <th className="px-4 py-3">Assigned Users</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline dark:divide-outline-dark">
              {filtered.map((role) => (
                <tr key={role.id}>
                  <td className="px-4 py-3 font-medium">{role.name}</td>
                  <td className="px-4 py-3 text-on-surface-variant dark:text-on-dark-muted">
                    {role.description || '—'}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">{role.permissions.length}</td>
                  <td className="px-4 py-3 font-mono text-xs">{role.assignedUsersCount ?? 0}</td>
                  <td className="px-4 py-3 text-right space-x-2">
                    {canEdit && (
                      <Link
                        to={`/admin/roles/${role.id}`}
                        className="text-ocean-teal dark:text-temple-gold hover:underline font-medium text-xs"
                      >
                        Edit
                      </Link>
                    )}
                    {canDelete && (
                      <button
                        type="button"
                        onClick={() => handleRequestDelete(role)}
                        className="text-heritage-red hover:underline font-medium text-xs"
                      >
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-6 text-center text-on-surface-variant dark:text-on-dark-muted"
                  >
                    No matching roles found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
