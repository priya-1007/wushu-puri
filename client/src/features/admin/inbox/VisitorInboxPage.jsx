import { useEffect, useState } from 'react';
import { hasAdminPermission } from '../../../services/adminAccessService';
import { deleteVisitorInboxItem, fetchVisitorInbox } from '../../../services/adminCmsService';
import DeleteConfirmModal from '../content/DeleteConfirmModal';

/**
 * Strictly read-only Visitor Inbox supporting search, 20/page pagination, view modal, and delete.
 * Administrators can never edit visitor messages.
 */
export default function VisitorInboxPage({ word, title, subtitle, currentUser, onNotify }) {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const canDelete = hasAdminPermission(currentUser, `${word}.delete`);
  const isEnquiries = word === 'enquiries';

  useEffect(() => {
    let active = true;
    fetchVisitorInbox(word, { page, q: query })
      .then((data) => {
        if (!active) return;
        setItems(data.items || []);
        setTotal(data.total || 0);
        setTotalPages(data.totalPages || 1);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load inbox.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [word, page, query]);

  const reload = async () => {
    const data = await fetchVisitorInbox(word, { page, q: query });
    setItems(data.items || []);
    setTotal(data.total || 0);
    setTotalPages(data.totalPages || 1);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteVisitorInboxItem(word, deleteTarget._id);
      setDeleteTarget(null);
      if (selectedItem?._id === deleteTarget._id) setSelectedItem(null);
      onNotify?.('success', 'Submission deleted successfully.');
      await reload();
    } catch (err) {
      const msg = err.message || 'Could not delete submission.';
      setError(msg);
      onNotify?.('error', msg);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-headline text-2xl font-bold">{title}</h1>
        <p className="text-sm text-on-surface-variant dark:text-on-dark-muted">{subtitle}</p>
        <p className="mt-1 inline-block px-2.5 py-0.5 rounded bg-sand-ivory dark:bg-surface-dark border border-outline dark:border-outline-dark font-mono text-[11px]">
          Read-only visitor submissions ({total} total)
        </p>
      </div>

      <input
        type="search"
        value={query}
        onChange={(e) => {
          setPage(1);
          setQuery(e.target.value);
        }}
        placeholder="Search by sender, email, topic, or message..."
        className="w-full max-w-sm rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated px-3.5 py-2 text-sm"
      />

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
              {items.map((item) => (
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
              {items.length === 0 && (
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

      {totalPages > 1 && (
        <div className="flex items-center justify-between text-xs">
          <span>
            Page {page} of {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-3 py-1 rounded border border-outline dark:border-outline-dark disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-3 py-1 rounded border border-outline dark:border-outline-dark disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {selectedItem && (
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
                {isEnquiries ? selectedItem.senderName : selectedItem.askerName} (
                {isEnquiries ? selectedItem.senderEmail : selectedItem.askerEmail})
              </p>
              {isEnquiries && selectedItem.senderPhone && (
                <p>
                  <strong>Phone:</strong> {selectedItem.senderPhone}
                </p>
              )}
              <p>
                <strong>Topic:</strong> {isEnquiries ? selectedItem.topic : selectedItem.category}
              </p>
              <div className="rounded-lg bg-sand-ivory/60 dark:bg-surface-dark border border-outline dark:border-outline-dark p-3 whitespace-pre-wrap text-sm">
                {isEnquiries ? selectedItem.message : selectedItem.questionText}
              </div>
            </div>
          </div>
        </div>
      )}

      {deleteTarget && (
        <DeleteConfirmModal
          itemName={isEnquiries ? deleteTarget.senderName : deleteTarget.askerName}
          deleting={deleting}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
