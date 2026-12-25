import { useState } from 'react';
import { hasAdminPermission } from '../../../services/adminAccessService';
import DeleteConfirmModal from './DeleteConfirmModal';

/**
 * Reusable Many-screen table supporting search, All/Shown/Hidden filters, 20/page pagination,
 * permission-gated Add/Edit/Hide/Delete buttons, and cascading delete confirmation.
 */
export default function ManyListScreen({
  title,
  subtitle,
  word,
  currentUser,
  items = [],
  columns = [],
  total = 0,
  page = 1,
  totalPages = 1,
  query = '',
  status = 'all',
  loading = false,
  error = '',
  cascadeWarning = '',
  onChangeQuery,
  onChangeStatus,
  onChangePage,
  onCreateNew,
  onEditItem,
  onToggleVisibility,
  onDeleteItem,
  getItemLabel = (item) => item.title || item.headline || item.name || 'this record',
}) {
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const canCreate = hasAdminPermission(currentUser, `${word}.create`);
  const canEdit = hasAdminPermission(currentUser, `${word}.edit`);
  const canHide = hasAdminPermission(currentUser, `${word}.hide`);
  const canDelete = hasAdminPermission(currentUser, `${word}.delete`);

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await onDeleteItem(deleteTarget);
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-2xl font-bold">{title}</h1>
          {subtitle && (
            <p className="text-sm text-on-surface-variant dark:text-on-dark-muted">{subtitle}</p>
          )}
        </div>
        {canCreate && (
          <button
            type="button"
            onClick={onCreateNew}
            className="px-4 py-2 rounded-lg bg-ocean-teal text-white text-sm font-label font-semibold hover:opacity-90"
          >
            + Add New
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => onChangeQuery(e.target.value)}
          placeholder={`Search ${title.toLowerCase()}...`}
          className="w-full max-w-xs rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated px-3.5 py-2 text-sm"
        />
        <select
          value={status}
          onChange={(e) => onChangeStatus(e.target.value)}
          aria-label="Visibility status filter"
          className="rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated px-3 py-2 text-sm"
        >
          <option value="all">All ({total})</option>
          <option value="shown">Shown Only</option>
          <option value="hidden">Hidden Only</option>
        </select>
      </div>

      {canCreate && !canHide && (
        <p className="rounded-lg border border-temple-gold/40 bg-temple-gold/10 px-3.5 py-2 text-xs text-on-surface dark:text-on-dark">
          Note: New items you add start hidden (Waiting to be shown) until an admin with Hide / Show
          makes them visible.
        </p>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-lg bg-heritage-red/10 border border-heritage-red/30 p-3 text-sm text-heritage-red"
        >
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-sm text-on-surface-variant dark:text-on-dark-muted">
          Loading records...
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated">
          <table className="w-full text-left text-sm">
            <thead className="bg-sand-ivory dark:bg-surface-dark border-b border-outline dark:border-outline-dark text-xs uppercase font-mono">
              <tr>
                {columns.map((col) => (
                  <th key={col.key} className="px-4 py-3">
                    {col.label}
                  </th>
                ))}
                <th className="px-4 py-3">Visibility</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline dark:divide-outline-dark">
              {items.map((item) => (
                <tr key={item._id || item.id}>
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3">
                      {col.render ? col.render(item) : item[col.key] || '—'}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-xs font-mono ${
                        item.isHidden
                          ? 'bg-heritage-red/15 text-heritage-red'
                          : 'bg-ocean-teal/15 text-ocean-teal dark:text-temple-gold'
                      }`}
                    >
                      {item.isHidden ? 'Waiting to be shown' : 'Shown'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right space-x-2 text-xs whitespace-nowrap">
                    {canEdit && (
                      <button
                        type="button"
                        onClick={() => onEditItem(item)}
                        className="text-ocean-teal dark:text-temple-gold hover:underline font-medium"
                      >
                        Edit
                      </button>
                    )}
                    {canHide && (
                      <button
                        type="button"
                        onClick={() => onToggleVisibility(item)}
                        className="hover:underline font-medium"
                      >
                        {item.isHidden ? 'Show' : 'Hide'}
                      </button>
                    )}
                    {canDelete && (
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(item)}
                        className="text-heritage-red hover:underline font-medium"
                      >
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td
                    colSpan={columns.length + 2}
                    className="px-4 py-6 text-center text-on-surface-variant dark:text-on-dark-muted"
                  >
                    No records match your current search or filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between text-xs">
          <span>
            Page {page} of {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => onChangePage(page - 1)}
              className="px-3 py-1 rounded border border-outline dark:border-outline-dark disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => onChangePage(page + 1)}
              className="px-3 py-1 rounded border border-outline dark:border-outline-dark disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {deleteTarget && (
        <DeleteConfirmModal
          itemName={getItemLabel(deleteTarget)}
          cascadeWarning={cascadeWarning}
          deleting={deleting}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
