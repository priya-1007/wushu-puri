import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const buildNavItemClass = ({ isActive }) =>
  `flex items-center justify-between px-3 py-2 rounded-lg text-sm font-label transition-colors ${
    isActive
      ? 'bg-ocean-teal text-white'
      : 'text-on-surface dark:text-on-dark hover:bg-sand-ivory dark:hover:bg-surface-dark'
  }`;

/**
 * Responsive Admin Panel sidebar & shell filtering navigation links strictly by user permissions.
 */
export default function AdminLayoutShell({ currentUser, navGroups = [], onLogout, children }) {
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
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen bg-sand-ivory/60 dark:bg-surface-dark text-on-surface dark:text-on-dark flex flex-col lg:flex-row">
      <aside className="hidden lg:flex lg:w-64 lg:flex-col bg-surface dark:bg-surface-dark-elevated border-r border-outline dark:border-outline-dark shrink-0">
        <div className="p-5 border-b border-outline dark:border-outline-dark">
          <p className="font-mono text-[11px] uppercase tracking-wider text-ocean-teal dark:text-temple-gold">
            Puri Wushu CMS
          </p>
          <p className="font-headline font-bold text-base mt-0.5 truncate">
            {currentUser?.displayName || 'Admin Staff'}
          </p>
        </div>
        {renderNavContent()}
        <div className="p-4 border-t border-outline dark:border-outline-dark space-y-2">
          <Link
            to="/"
            className="block w-full text-center px-3 py-2 rounded-lg border border-outline dark:border-outline-dark text-xs font-label hover:bg-sand-ivory dark:hover:bg-surface-dark"
          >
            View Public Website
          </Link>
          <button
            type="button"
            onClick={onLogout}
            className="w-full px-3 py-2 rounded-lg bg-heritage-red/10 text-heritage-red text-xs font-label font-semibold hover:bg-heritage-red/20"
          >
            Sign Out
          </button>
        </div>
      </aside>

      <header className="lg:hidden flex items-center justify-between px-4 py-3 bg-surface dark:bg-surface-dark-elevated border-b border-outline dark:border-outline-dark">
        <div>
          <p className="font-headline font-bold text-sm">Puri Wushu CMS</p>
          <p className="text-xs text-on-surface-variant dark:text-on-dark-muted">
            {currentUser?.displayName}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="px-3 py-1.5 rounded-lg border border-outline dark:border-outline-dark text-xs font-label"
        >
          {mobileMenuOpen ? 'Close Menu' : 'Menu'}
        </button>
      </header>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface dark:bg-surface-dark-elevated border-b border-outline dark:border-outline-dark">
          {renderNavContent()}
        </div>
      )}

      <main className="flex-1 p-5 sm:p-8 overflow-x-hidden">{children}</main>
    </div>
  );
}
