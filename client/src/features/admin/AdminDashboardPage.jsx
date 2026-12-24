import { useState } from 'react';
import { Link } from 'react-router-dom';
import { buildDashboardWorkspace } from './dashboardWorkspaceConfig';

/**
 * Structured two-column Admin Dashboard organizing permitted CMS pages, visitor inboxes, and team controls cleanly.
 */
export default function AdminDashboardPage({ currentUser, navGroups = [] }) {
  const [quickFilter, setQuickFilter] = useState('');
  const { totalAccessibleModules, contentClusters, operationsItems } = buildDashboardWorkspace(
    navGroups,
    quickFilter,
  );

  const roleSummary = currentUser?.isPlatformAdmin
    ? 'Platform Admin'
    : (currentUser?.roles || []).map((r) => r.name).join(', ') || 'Staff Member';

  const permissionSummary = currentUser?.isPlatformAdmin
    ? 'Full Platform Control'
    : `${(currentUser?.permissions || []).length} Granted`;

  const inboxItems = operationsItems.filter((item) => item.to.startsWith('/admin/inboxes/'));
  const governanceItems = operationsItems.filter((item) => !item.to.startsWith('/admin/inboxes/'));

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-md bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-ocean-teal/15 dark:bg-temple-gold/15 text-ocean-teal dark:text-temple-gold font-mono text-[11px] uppercase tracking-wider font-semibold">
              Admin Home
            </span>
            <span className="px-2 py-0.5 rounded bg-sand-ivory dark:bg-surface-dark border border-outline dark:border-outline-dark font-mono text-[11px] text-on-surface-variant dark:text-on-dark-muted">
              {roleSummary}
            </span>
          </div>
          <h1 className="font-headline text-2xl font-bold mt-2">
            Welcome, {currentUser?.displayName || 'Administrator'}
          </h1>
          <p className="text-sm text-on-surface-variant dark:text-on-dark-muted mt-0.5">
            Puri District Wushu Association — CMS control center &amp; role workspace.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <input
            type="search"
            value={quickFilter}
            onChange={(e) => setQuickFilter(e.target.value)}
            placeholder="Find module or page..."
            aria-label="Filter dashboard modules"
            className="w-full sm:w-56 rounded border border-outline dark:border-outline-dark bg-sand-ivory/50 dark:bg-surface-dark px-3 py-2 text-sm text-on-surface dark:text-on-dark focus:outline-none focus:ring-2 focus:ring-ocean-teal dark:focus:ring-temple-gold"
          />
          <Link
            to="/admin/my-account"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-outline dark:border-outline-dark bg-sand-ivory/60 dark:bg-surface-dark text-xs font-label font-semibold hover:border-ocean-teal dark:hover:border-temple-gold"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              account_circle
            </span>
            <span>My Account</span>
          </Link>
        </div>
      </div>

      {/* Compact Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-md bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark border-l-4 border-l-ocean-teal p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded bg-ocean-teal/15 text-ocean-teal dark:text-temple-gold flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              shield_person
            </span>
          </div>
          <div className="min-w-0">
            <span className="text-[11px] font-mono uppercase tracking-wider text-on-surface-variant dark:text-on-dark-muted block">
              Access Role
            </span>
            <p className="font-headline text-base font-bold truncate">{roleSummary}</p>
          </div>
        </div>

        <div className="rounded-md bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark border-l-4 border-l-temple-gold p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded bg-temple-gold/15 text-temple-gold flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              widgets
            </span>
          </div>
          <div className="min-w-0">
            <span className="text-[11px] font-mono uppercase tracking-wider text-on-surface-variant dark:text-on-dark-muted block">
              Accessible Modules
            </span>
            <p className="font-headline text-base font-bold">{totalAccessibleModules} Active</p>
          </div>
        </div>

        <div className="rounded-md bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark border-l-4 border-l-ocean-teal p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded bg-ocean-teal/15 text-ocean-teal dark:text-temple-gold flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              verified_user
            </span>
          </div>
          <div className="min-w-0">
            <span className="text-[11px] font-mono uppercase tracking-wider text-on-surface-variant dark:text-on-dark-muted block">
              Permissions
            </span>
            <p className="font-headline text-base font-bold truncate">{permissionSummary}</p>
          </div>
        </div>
      </div>

      {/* Main Two-Column Structured Workspace */}
      {totalAccessibleModules === 0 ? (
        <div className="rounded-md border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated p-6 text-sm text-on-surface-variant dark:text-on-dark-muted">
          No CMS or management permissions are currently assigned to your roles. Visit{' '}
          <Link to="/admin/my-account" className="text-ocean-teal dark:text-temple-gold underline">
            My Account
          </Link>{' '}
          to review your account details or contact your administrator.
        </div>
      ) : contentClusters.length === 0 && operationsItems.length === 0 ? (
        <div className="rounded-md border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated p-8 text-center space-y-2">
          <p className="font-headline text-base font-semibold">No matching modules found</p>
          <button
            type="button"
            onClick={() => setQuickFilter('')}
            className="px-3 py-1.5 rounded bg-ocean-teal text-white text-xs font-label"
          >
            Clear Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Website Page Sections */}
          <div className="xl:col-span-8 space-y-5">
            {contentClusters.map((cluster) => (
              <section
                key={cluster.key}
                className="rounded-md bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark overflow-hidden"
              >
                <div className="px-4 py-3 bg-sand-ivory/70 dark:bg-surface-dark border-b border-outline dark:border-outline-dark flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="material-symbols-outlined text-lg text-ocean-teal dark:text-temple-gold shrink-0"
                      aria-hidden="true"
                    >
                      {cluster.icon}
                    </span>
                    <div className="min-w-0">
                      <h2 className="font-headline text-sm font-bold truncate">{cluster.title}</h2>
                      <p className="text-[11px] text-on-surface-variant dark:text-on-dark-muted truncate">
                        {cluster.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark font-mono text-[11px] shrink-0">
                    {cluster.items.length}
                  </span>
                </div>

                <div className="p-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {cluster.items.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="group rounded border border-outline/80 dark:border-outline-dark bg-sand-ivory/30 dark:bg-surface-dark/70 px-3.5 py-2.5 flex items-center justify-between gap-3 hover:border-ocean-teal dark:hover:border-temple-gold hover:bg-sand-ivory/80 dark:hover:bg-surface-dark transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="material-symbols-outlined text-[18px] text-ocean-teal dark:text-temple-gold shrink-0"
                          aria-hidden="true"
                        >
                          {item.icon}
                        </span>
                        <div className="min-w-0">
                          <span className="block font-label text-sm font-semibold group-hover:text-ocean-teal dark:group-hover:text-temple-gold truncate">
                            {item.label}
                          </span>
                          <span className="block font-mono text-[10px] uppercase text-on-surface-variant dark:text-on-dark-muted">
                            {item.kind}
                          </span>
                        </div>
                      </div>
                      <span
                        className="material-symbols-outlined text-base text-on-surface-variant dark:text-on-dark-muted group-hover:translate-x-0.5 group-hover:text-ocean-teal dark:group-hover:text-temple-gold transition-transform shrink-0"
                        aria-hidden="true"
                      >
                        chevron_right
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Right Operations Column: Inboxes + Users/Roles + Settings */}
          <div className="xl:col-span-4 space-y-5">
            {inboxItems.length > 0 && (
              <section className="rounded-md bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark overflow-hidden">
                <div className="px-4 py-3 bg-sand-ivory/70 dark:bg-surface-dark border-b border-outline dark:border-outline-dark flex items-center gap-2">
                  <span
                    className="material-symbols-outlined text-lg text-ocean-teal dark:text-temple-gold"
                    aria-hidden="true"
                  >
                    mark_email_unread
                  </span>
                  <h2 className="font-headline text-sm font-bold">Visitor Messages</h2>
                </div>
                <div className="p-3 space-y-2">
                  {inboxItems.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="group rounded border border-outline/80 dark:border-outline-dark bg-sand-ivory/30 dark:bg-surface-dark/70 px-3.5 py-2.5 flex items-center justify-between gap-2.5 hover:border-ocean-teal dark:hover:border-temple-gold transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="material-symbols-outlined text-[18px] text-ocean-teal dark:text-temple-gold shrink-0"
                          aria-hidden="true"
                        >
                          {item.icon}
                        </span>
                        <div className="min-w-0">
                          <span className="block font-label text-sm font-semibold truncate group-hover:text-ocean-teal dark:group-hover:text-temple-gold">
                            {item.label}
                          </span>
                          <span className="block font-mono text-[10px] uppercase text-on-surface-variant dark:text-on-dark-muted">
                            {item.kind}
                          </span>
                        </div>
                      </div>
                      <span
                        className="material-symbols-outlined text-base text-on-surface-variant dark:text-on-dark-muted group-hover:text-ocean-teal dark:group-hover:text-temple-gold shrink-0"
                        aria-hidden="true"
                      >
                        chevron_right
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {governanceItems.length > 0 && (
              <section className="rounded-md bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark overflow-hidden">
                <div className="px-4 py-3 bg-sand-ivory/70 dark:bg-surface-dark border-b border-outline dark:border-outline-dark flex items-center gap-2">
                  <span
                    className="material-symbols-outlined text-lg text-ocean-teal dark:text-temple-gold"
                    aria-hidden="true"
                  >
                    admin_panel_settings
                  </span>
                  <h2 className="font-headline text-sm font-bold">
                    {currentUser?.isPlatformAdmin ? 'Access & Platform' : 'Access Management'}
                  </h2>
                </div>
                <div className="p-3 space-y-2">
                  {governanceItems.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="group rounded border border-outline/80 dark:border-outline-dark bg-sand-ivory/30 dark:bg-surface-dark/70 px-3.5 py-2.5 flex items-center justify-between gap-2.5 hover:border-ocean-teal dark:hover:border-temple-gold transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="material-symbols-outlined text-[18px] text-ocean-teal dark:text-temple-gold shrink-0"
                          aria-hidden="true"
                        >
                          {item.icon}
                        </span>
                        <div className="min-w-0">
                          <span className="block font-label text-sm font-semibold truncate group-hover:text-ocean-teal dark:group-hover:text-temple-gold">
                            {item.label}
                          </span>
                          <span className="block font-mono text-[10px] uppercase text-on-surface-variant dark:text-on-dark-muted">
                            {item.kind}
                          </span>
                        </div>
                      </div>
                      <span
                        className="material-symbols-outlined text-base text-on-surface-variant dark:text-on-dark-muted group-hover:text-ocean-teal dark:group-hover:text-temple-gold shrink-0"
                        aria-hidden="true"
                      >
                        chevron_right
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <section className="rounded-md bg-deep-dark-teal text-on-deep-dark-teal border border-outline-dark p-4 space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-temple-gold">
                Media &amp; Account Status
              </p>
              <p className="text-xs text-on-dark-muted leading-relaxed">
                All CMS photo uploads optimize automatically to WebP on Cloudinary. Password, active
                page permissions, and session controls live in your Account panel.
              </p>
              <Link
                to="/admin/my-account"
                className="inline-flex items-center gap-1.5 text-xs font-label font-semibold text-temple-gold hover:underline pt-1"
              >
                <span>Open My Account &amp; Permissions</span>
                <span className="material-symbols-outlined text-sm" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
