import { useEffect, useState } from 'react';
import { fetchAuditLogs } from '../../../services/adminCmsService';

const MODULE_OPTIONS = [
  { value: 'all', label: 'All Modules' },
  { value: 'auth', label: 'Authentication' },
  { value: 'cms', label: 'Website Content' },
  { value: 'users', label: 'Users' },
  { value: 'roles', label: 'Roles' },
  { value: 'inboxes', label: 'Visitor Inboxes' },
  { value: 'settings', label: 'Website Settings' },
  { value: 'uploads', label: 'Media Uploads' },
];

const OUTCOME_OPTIONS = [
  { value: 'all', label: 'All Outcomes' },
  { value: 'Success', label: 'Success' },
  { value: 'Denied', label: 'Denied' },
  { value: 'Failed', label: 'Failed' },
];

const OUTCOME_STYLES = {
  Success: 'bg-ocean-teal/15 text-ocean-teal dark:bg-temple-gold/15 dark:text-temple-gold',
  Denied: 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
  Failed: 'bg-heritage-red/15 text-heritage-red',
};

const formatTimestamp = (iso) => {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return String(iso);
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
};

/**
 * Platform-Admin-only read-only Audit Log viewer for reviewing staff mutations, logins, and denied attempts.
 */
export default function PlatformAuditLogPage() {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [moduleFilter, setModuleFilter] = useState('all');
  const [outcomeFilter, setOutcomeFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    fetchAuditLogs({
      page,
      module: moduleFilter,
      outcome: outcomeFilter,
      q: query,
    })
      .then((data) => {
        if (!active) return;
        setItems(data.items || []);
        setTotal(data.total || 0);
        setTotalPages(data.totalPages || 1);
        setError('');
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load audit log entries.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [page, moduleFilter, outcomeFilter, query, refreshKey]);

  const handleRefresh = () => {
    setLoading(true);
    setError('');
    setRefreshKey((k) => k + 1);
  };

  return (
    <div className="space-y-5 max-w-6xl">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-headline text-2xl font-bold">Audit Log</h1>
          <p className="text-sm text-on-surface-variant dark:text-on-dark-muted">
            Platform-Admin activity trail covering sign-ins, content changes, user/role edits,
            uploads, settings, and denied requests.
          </p>
        </div>
        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading}
          className="px-4 py-2 rounded-lg border border-outline dark:border-outline-dark text-xs font-label font-semibold hover:bg-sand-ivory dark:hover:bg-surface-dark disabled:opacity-50"
        >
          {loading ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setPage(1);
            setQuery(e.target.value);
          }}
          placeholder="Search by actor email, action, or summary..."
          aria-label="Search audit log"
          className="rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated px-3.5 py-2 text-sm"
        />

        <select
          value={moduleFilter}
          onChange={(e) => {
            setPage(1);
            setModuleFilter(e.target.value);
          }}
          aria-label="Filter by module"
          className="rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated px-3.5 py-2 text-sm"
        >
          {MODULE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <select
          value={outcomeFilter}
          onChange={(e) => {
            setPage(1);
            setOutcomeFilter(e.target.value);
          }}
          aria-label="Filter by outcome"
          className="rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated px-3.5 py-2 text-sm"
        >
          {OUTCOME_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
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

      <div className="overflow-x-auto rounded-xl border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated">
        <table className="w-full text-left text-sm">
          <thead className="bg-sand-ivory dark:bg-surface-dark border-b border-outline dark:border-outline-dark text-xs uppercase font-mono">
            <tr>
              <th className="px-4 py-3">When</th>
              <th className="px-4 py-3">Actor</th>
              <th className="px-4 py-3">Action & Details</th>
              <th className="px-4 py-3">Outcome</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline dark:divide-outline-dark">
            {items.map((item) => (
              <tr key={item._id || `${item.createdAt}-${item.path}-${item.action}`}>
                <td className="px-4 py-3 font-mono text-xs whitespace-nowrap">
                  {formatTimestamp(item.createdAt)}
                </td>
                <td className="px-4 py-3">
                  <span className="font-medium block">
                    {item.actorName || item.actorEmail || 'Anonymous / System'}
                  </span>
                  {item.actorEmail && (
                    <span className="text-xs text-on-surface-variant dark:text-on-dark-muted">
                      {item.actorEmail}
                    </span>
                  )}
                  {item.actorIsPlatformAdmin && (
                    <span className="mt-0.5 inline-block px-2 py-0.5 rounded bg-temple-gold/15 text-temple-gold font-mono text-[10px] uppercase">
                      Platform Admin
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <span className="inline-block px-2 py-0.5 rounded bg-sand-ivory dark:bg-surface-dark font-mono text-[11px] mr-2">
                    {item.action}
                  </span>
                  <span className="text-xs text-on-surface-variant dark:text-on-dark-muted">
                    {item.summary}
                  </span>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      OUTCOME_STYLES[item.outcome] || ''
                    }`}
                  >
                    {item.outcome} ({item.statusCode})
                  </span>
                </td>
              </tr>
            ))}
            {!loading && items.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-6 text-center text-on-surface-variant dark:text-on-dark-muted"
                >
                  No audit log entries match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between text-xs text-on-surface-variant dark:text-on-dark-muted">
        <span>
          Showing page {page} of {totalPages} ({total} events)
        </span>
        <div className="space-x-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-3 py-1.5 rounded-lg border border-outline dark:border-outline-dark disabled:opacity-40"
          >
            Previous
          </button>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="px-3 py-1.5 rounded-lg border border-outline dark:border-outline-dark disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
