import { hasAdminPermission } from '../../../services/adminAccessService';
import DeleteConfirmModal from '../content/DeleteConfirmModal';
import { useVisitorInbox } from './useVisitorInbox';

/**
 * Strictly read-only Visitor Inbox supporting search, 20/page pagination, view modal, and delete.
 * Administrators can never edit visitor messages.
 */
export default function VisitorInboxPage({ word, title, subtitle, currentUser, onNotify }) {
  const { state, setQuery, setPage, setSelectedItem, setDeleteTarget, confirmDelete } =
    useVisitorInbox({ word, onNotify });

  const canDelete = hasAdminPermission(currentUser, `${word}.delete`);
  const isEnquiries = word === 'enquiries';

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-headline text-2xl font-bold">{title}</h1>
        <p className="text-sm text-on-surface-variant dark:text-on-dark-muted">{subtitle}</p>
        <p className="mt-1 inline-block px-2.5 py-0.5 rounded bg-sand-ivory dark:bg-surface-dark border border-outline dark:border-outline-dark font-mono text-[11px]">
          Read-only visitor submissions ({state.total} total)
        </p>
      </div>

      <input
        type="search"
        value={state.query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by sender, email, topic, or message..."
        className="w-full max-w-sm rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated px-3.5 py-2 text-sm"
      />

      {state.error && (
        <div
          role="alert"
          className="rounded-lg bg-heritage-red/10 border border-heritage-red/30 p-3 text-sm text-heritage-red"
        >
          {state.error}
        </div>
      )}

      {state.loading ? (
        <p className="text-sm text-on-surface-variant dark:text-on-dark-muted">
          Loading submissions...
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated">
          <table className="w-full text-left text-sm">
            <thead className="bg-sand-ivory dark:bg-surface-dark border-b border-outline dark:border-outline-dark text-xs uppercase font-mono">
              <tr>
                <th className="px-4 py-3">Sender</th>
                <th className="px-4 py-3">Topic / Category</th>
                <th className="px-4 py-3">Received</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline dark:divide-outline-dark">
              {state.items.map((item) => (
                <tr key={item._id}>
                  <td className="px-4 py-3">
                    <span className="font-medium block">
                      {isEnquiries ? item.senderName : item.askerName}
                    </span>
                    <span className="text-xs text-on-surface-variant dark:text-on-dark-muted">
                      {isEnquiries ? item.senderEmail : item.askerEmail}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs">{isEnquiries ? item.topic : item.category}</td>
                  <td className="px-4 py-3 font-mono text-xs">
                    {item.createdAt ? String(item.createdAt).slice(0, 10) : '—'}
                  </td>
                  <td className="px-4 py-3 text-right space-x-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className="text-ocean-teal dark:text-temple-gold hover:underline font-medium"
                    >
                      View
                    </button>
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
              {state.items.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-6 text-center text-on-surface-variant dark:text-on-dark-muted"
                  >
                    No visitor messages yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {state.totalPages > 1 && (
        <div className="flex items-center justify-between text-xs">
          <span>
            Page {state.page} of {state.totalPages}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={state.page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-3 py-1 rounded border border-outline dark:border-outline-dark disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={state.page >= state.totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-3 py-1 rounded border border-outline dark:border-outline-dark disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {state.selectedItem && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-lg font-bold">Original Visitor Submission</h2>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="text-xs hover:underline"
              >
                Close
              </button>
            </div>
            <div className="space-y-2 text-sm">
              <p>
                <strong>From:</strong>{' '}
                {isEnquiries ? state.selectedItem.senderName : state.selectedItem.askerName} (
                {isEnquiries ? state.selectedItem.senderEmail : state.selectedItem.askerEmail})
              </p>
              {isEnquiries && state.selectedItem.senderPhone && (
                <p>
                  <strong>Phone:</strong> {state.selectedItem.senderPhone}
                </p>
              )}
              <p>
                <strong>Topic:</strong>{' '}
                {isEnquiries ? state.selectedItem.topic : state.selectedItem.category}
              </p>
              <div className="rounded-lg bg-sand-ivory/60 dark:bg-surface-dark border border-outline dark:border-outline-dark p-3 whitespace-pre-wrap text-sm">
                {isEnquiries ? state.selectedItem.message : state.selectedItem.questionText}
              </div>
            </div>
          </div>
        </div>
      )}

      {state.deleteTarget && (
        <DeleteConfirmModal
          itemName={isEnquiries ? state.deleteTarget.senderName : state.deleteTarget.askerName}
          deleting={state.deleting}
          onConfirm={confirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
