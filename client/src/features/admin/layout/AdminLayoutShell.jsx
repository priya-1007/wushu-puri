import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const buildNavItemClass = ({ isActive }) =>
  `flex items-center justify-between px-3 py-2 rounded text-sm font-label transition-colors ${
    isActive
      ? 'bg-ocean-teal text-white'
      : 'text-on-surface dark:text-on-dark hover:bg-sand-ivory dark:hover:bg-surface-dark'
  }`;

/**
 * Full-height responsive Admin Panel sidebar & aligned shell with Dark Mode switcher.
 */
export default function AdminLayoutShell({
  currentUser,
  navGroups = [],
  isDark = false,
  onToggleTheme,
  onLogout,
  children,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderNavContent = () => (
    <nav aria-label="Admin CMS navigation" className="flex-1 overflow-y-auto p-4 space-y-5">
      {navGroups.map((group) => (
        <div key={group.heading} className="space-y-1.5">
          <p className="px-3 text-[11px] font-mono uppercase tracking-wider text-on-surface-variant dark:text-on-dark-muted">
            {group.heading}
          </p>
          {group.items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileMenuOpen(false)}
              className={buildNavItemClass}
            >
              <span className="truncate">{item.label}</span>
            </NavLink>
          ))}
        </div>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen bg-sand-ivory/60 dark:bg-surface-dark text-on-surface dark:text-on-dark flex flex-col lg:flex-row transition-colors">
      <aside className="hidden lg:flex lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:flex-col bg-surface dark:bg-surface-dark-elevated border-r border-outline dark:border-outline-dark shrink-0">
        <div className="p-5 border-b border-outline dark:border-outline-dark shrink-0">
          <p className="font-mono text-[11px] uppercase tracking-wider text-ocean-teal dark:text-temple-gold">
            Puri Wushu CMS
          </p>
          <p className="font-headline font-bold text-base mt-0.5 truncate">
            {currentUser?.displayName || 'Admin Staff'}
          </p>
        </div>

        {renderNavContent()}

        <div className="p-4 border-t border-outline dark:border-outline-dark space-y-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded border border-outline dark:border-outline-dark text-xs font-label hover:bg-sand-ivory dark:hover:bg-surface-dark"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
            <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
          <Link
            to="/"
            className="block w-full text-center px-3 py-2 rounded border border-outline dark:border-outline-dark text-xs font-label hover:bg-sand-ivory dark:hover:bg-surface-dark"
          >
            View Public Website
          </Link>
          <button
            type="button"
            onClick={onLogout}
            className="w-full px-3 py-2 rounded bg-heritage-red/10 text-heritage-red text-xs font-label font-semibold hover:bg-heritage-red/20"
          >
            Sign Out
          </button>
        </div>
      </aside>

      <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-surface dark:bg-surface-dark-elevated border-b border-outline dark:border-outline-dark">
        <div className="min-w-0">
          <p className="font-headline font-bold text-sm">Puri Wushu CMS</p>
          <p className="text-xs text-on-surface-variant dark:text-on-dark-muted truncate">
            {currentUser?.displayName}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-2 rounded-lg border border-outline dark:border-outline-dark text-xs"
          >
            <span className="material-symbols-outlined text-[16px] block" aria-hidden="true">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="px-3 py-1.5 rounded-lg border border-outline dark:border-outline-dark text-xs font-label"
          >
            {mobileMenuOpen ? 'Close Menu' : 'Menu'}
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="lg:hidden max-h-[75vh] overflow-y-auto bg-surface dark:bg-surface-dark-elevated border-b border-outline dark:border-outline-dark">
          {renderNavContent()}
          <div className="p-4 border-t border-outline dark:border-outline-dark flex gap-2">
            <Link
              to="/"
              className="flex-1 text-center px-3 py-2 rounded-lg border border-outline dark:border-outline-dark text-xs font-label"
            >
              Public Site
            </Link>
            <button
              type="button"
              onClick={onLogout}
              className="flex-1 px-3 py-2 rounded-lg bg-heritage-red/10 text-heritage-red text-xs font-label font-semibold"
            >
              Sign Out
            </button>
          </div>
        </div>
      )}

      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
        <div className="max-w-7xl mx-auto w-full">{children}</div>
      </main>
    </div>
  );
}
