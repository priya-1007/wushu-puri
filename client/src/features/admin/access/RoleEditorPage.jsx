import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  createAdminRole,
  fetchAdminRoleById,
  fetchPermissionCatalog,
  hasAdminPermission,
  updateAdminRole,
} from '../../../services/adminAccessService';

const MATRIX_COLUMNS = ['view', 'create', 'edit', 'hide', 'delete'];

/**
 * Custom Role create/edit screen displaying the strict PERMISSIONS_PURI Screen x Action Matrix.
 */
export default function RoleEditorPage({ currentUser }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = !id;

  const [screens, setScreens] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedPermissions, setSelectedPermissions] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      try {
        const catalogRes = await fetchPermissionCatalog();
        if (active) setScreens(catalogRes.screens || []);
        if (!isNew) {
          const roleRes = await fetchAdminRoleById(id);
          if (active && roleRes.role) {
            setName(roleRes.role.name || '');
            setDescription(roleRes.role.description || '');
            setSelectedPermissions(new Set(roleRes.role.permissions || []));
          }
        }
      } catch (err) {
        if (active) setError(err.message || 'Unable to load permission matrix.');
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [id, isNew]);

  const toggleCode = (code) => {
    if (!hasAdminPermission(currentUser, code)) return;
    setSelectedPermissions((prev) => {
      const next = new Set(prev);
      if (next.has(code)) next.delete(code);
      else next.add(code);
      return next;
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSaving(true);
    try {
      const payload = {
        name: name.trim(),
        description: description.trim(),
        permissions: Array.from(selectedPermissions),
      };
      if (isNew) {
        await createAdminRole(payload);
      } else {
        await updateAdminRole(id, payload);
      }
      navigate('/admin/roles', { replace: true });
    } catch (err) {
      setError(err.message || 'Failed to save role.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <p className="text-sm text-on-surface-variant dark:text-on-dark-muted">Loading matrix...</p>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-2xl font-bold">
            {isNew ? 'Create Custom Role' : `Edit Role: ${name}`}
          </h1>
          <p className="text-xs text-on-surface-variant dark:text-on-dark-muted">
            Select exact screen permissions. My Account is included automatically; Website Settings
            is reserved for Platform Admin.
          </p>
        </div>
        <Link
          to="/admin/roles"
          className="text-sm text-ocean-teal dark:text-temple-gold hover:underline"
        >
          Back to Roles
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="rounded-xl bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-label font-medium">Role Name *</span>
            <input
              type="text"
              required
              minLength={2}
              maxLength={60}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Media Volunteer or News Editor"
              className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/40 dark:bg-surface-dark px-3 py-2"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-label font-medium">Description</span>
            <input
              type="text"
              maxLength={300}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short summary of staff responsibilities"
              className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/40 dark:bg-surface-dark px-3 py-2"
            />
          </label>
        </div>

        <div className="overflow-x-auto rounded-xl border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated">
          <table className="w-full text-sm">
            <thead className="bg-sand-ivory dark:bg-surface-dark border-b border-outline dark:border-outline-dark font-mono text-xs uppercase">
              <tr>
                <th className="px-4 py-3 text-left">Screen Word</th>
                <th className="px-4 py-3 text-left">Type</th>
                {MATRIX_COLUMNS.map((col) => (
                  <th key={col} className="px-3 py-3 text-center">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline dark:divide-outline-dark">
              {screens.map(({ word, category, actions }) => (
                <tr key={word}>
                  <td className="px-4 py-2.5 font-mono text-xs font-medium">{word}</td>
                  <td className="px-4 py-2.5 text-xs text-on-surface-variant dark:text-on-dark-muted">
                    {category}
                  </td>
                  {MATRIX_COLUMNS.map((action) => {
                    const supported = actions.includes(action);
                    if (!supported) {
                      return (
                        <td
                          key={action}
                          className="px-3 py-2.5 text-center text-on-surface-variant/40 dark:text-on-dark-muted/30"
                        >
                          —
                        </td>
                      );
                    }
                    const code = `${word}.${action}`;
                    const allowedToGrant = hasAdminPermission(currentUser, code);
                    return (
                      <td key={action} className="px-3 py-2.5 text-center">
                        <input
                          type="checkbox"
                          aria-label={code}
                          checked={selectedPermissions.has(code)}
                          disabled={!allowedToGrant}
                          title={
                            allowedToGrant ? code : 'You cannot grant a permission you do not hold.'
                          }
                          onChange={() => toggleCode(code)}
                          className="h-4 w-4 accent-ocean-teal disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                        />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {error && (
          <p role="alert" className="text-sm text-heritage-red">
            {error}
          </p>
        )}

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-lg bg-ocean-teal text-white text-sm font-label font-semibold hover:opacity-90 disabled:opacity-60"
          >
            {saving ? 'Saving...' : isNew ? 'Create Role' : 'Save Role Changes'}
          </button>
          <Link
            to="/admin/roles"
            className="px-5 py-2.5 rounded-lg border border-outline dark:border-outline-dark text-sm font-label"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
