/**
 * Confirmation dialog explicitly warning administrators about cascading effects before deleting.
 */
export default function DeleteConfirmModal({
  title = 'Confirm Permanent Delete',
  itemName,
  cascadeWarning = '',
  deleting = false,
  onConfirm,
  onCancel,
}) {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark p-6 space-y-4">
        <h2 className="font-headline text-lg font-bold text-heritage-red">{title}</h2>
        <p className="text-sm">
          Are you sure you want to permanently delete <strong>{itemName}</strong>? This cannot be
          undone.
        </p>
        {cascadeWarning && (
          <div className="rounded-lg bg-heritage-red/10 border border-heritage-red/30 p-3 text-xs text-heritage-red">
            {cascadeWarning}
          </div>
        )}
        <div className="flex justify-end gap-2">
          <button
            type="button"
            disabled={deleting}
            onClick={onCancel}
            className="px-4 py-2 rounded-lg border border-outline dark:border-outline-dark text-xs font-label"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={deleting}
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg bg-heritage-red text-white text-xs font-label font-semibold disabled:opacity-60"
          >
            {deleting ? 'Deleting...' : 'Delete Permanently'}
          </button>
        </div>
      </div>
    </div>
  );
}
