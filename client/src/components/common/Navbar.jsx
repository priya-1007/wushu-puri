import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { getNavbarData } from '../../services/siteService';
import HeaderAnnouncementBar from './HeaderAnnouncementBar';

/**
 * Sticky public navigation bar with optional header message, theme toggle, share button, and mobile drawer.
 */
export default function Navbar() {
  const { pathname } = useLocation();
  const navData = getNavbarData();

  const [isDark, setIsDark] = useState(
    () => localStorage.getItem('pwa-theme') === 'dark'
  );
  const [copied, setCopied] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('pwa-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const handleShare = async () => {
    const shareData = {
      title: document.title,
      text: `${navData.associationNameInNavbar} — The Spirit of Wushu. The Pride of Puri.`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // User dismissed native share dialog
    }
  };

  const isMoreActive = navData.moreLinks.some((item) => pathname.startsWith(item.destination));

  const navLinkClass = ({ isActive }) =>
    isActive
      ? 'shrink-0 font-label text-label-lg text-temple-gold border-b-2 border-temple-gold pb-1'
      : 'shrink-0 font-label text-label-lg text-on-dark-muted hover:text-on-deep-dark-teal transition-colors duration-state-change';

  return (
    <header className="sticky top-0 z-50 bg-deep-dark-teal dark:bg-surface-dark-elevated text-on-deep-dark-teal border-b border-outline-dark transition-colors duration-state-change">
      <HeaderAnnouncementBar
        label={navData.announcement.label}
        message={navData.announcement.message}
        show={navData.announcement.showHeaderMessage}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-page-margin h-20 flex items-center justify-between gap-gutter-md lg:gap-gutter-lg">
        <Link to="/" className="flex items-center gap-gutter-sm sm:gap-gutter-md min-w-0">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border-2 border-temple-gold bg-deep-dark-teal shrink-0">
            <img
              src={navData.associationLogo}
              alt={navData.associationLogoAlt}
              className="w-full h-full object-cover scale-[1.45]"
            />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-headline text-label-sm sm:text-label-lg leading-tight text-on-deep-dark-teal tracking-wide uppercase">
              {navData.associationNameInNavbar}
            </span>
            <span className="font-mono text-mono-sm text-temple-gold uppercase">
              {navData.associationLocationSubtext}
            </span>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {navData.primaryLinks.map((item) => (
            <NavLink
              key={item.id}
              to={item.destination}
              end={item.destination === '/'}
              className={navLinkClass}
            >
              {item.label}
            </NavLink>
          ))}

          {navData.moreLinks.length > 0 ? (
            <div className="relative group shrink-0">
              <button
                type="button"
                aria-haspopup="true"
                className={`inline-flex items-center gap-1 font-label text-label-lg transition-colors duration-state-change py-2 ${
                  isMoreActive
                    ? 'text-temple-gold border-b-2 border-temple-gold'
                    : 'text-on-dark-muted hover:text-on-deep-dark-teal'
                }`}
              >
                <span>More</span>
                <span
                  className="material-symbols-outlined text-body-lg transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-150 absolute right-0 top-full pt-1 w-48 z-50">
                <div className="rounded-xl bg-deep-dark-teal dark:bg-surface-dark-elevated border border-temple-gold/50 shadow-xl py-2 flex flex-col">
                  {navData.moreLinks.map((sub) => (
                    <NavLink
                      key={sub.id}
                      to={sub.destination}
                      className={({ isActive }) =>
                        `px-4 py-2 font-label text-label-md transition-colors ${
                          isActive
                            ? 'text-temple-gold bg-surface-dark-elevated/80'
                            : 'text-on-dark-muted hover:text-temple-gold hover:bg-surface-dark-elevated/60'
                        }`
                      }
                    >
                      {sub.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={handleShare}
            aria-label={copied ? 'Link copied' : 'Share this page'}
            title={copied ? 'Link copied' : 'Share'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-dark-elevated border border-outline-dark text-temple-gold hover:border-temple-gold transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {copied ? 'check' : 'share'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            aria-label="Toggle light and dark mode"
            aria-pressed={isDark}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-dark-elevated border border-outline-dark text-temple-gold hover:border-temple-gold transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
          {navData.joinUs.show ? (
            <Link
              to={navData.joinUs.destination}
              className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-temple-gold text-on-temple-gold font-label text-label-lg transition-opacity duration-state-change hover:opacity-90"
            >
              {navData.joinUs.label}
            </Link>
          ) : null}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-dark-elevated border border-outline-dark text-temple-gold hover:border-temple-gold transition-colors"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-outline-dark bg-deep-dark-teal dark:bg-surface-dark-elevated px-4 py-4 flex flex-col gap-2"
        >
          {[...navData.primaryLinks, ...navData.moreLinks].map((item) => (
            <NavLink
              key={item.id}
              to={item.destination}
              end={item.destination === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `px-3 py-2 rounded font-label text-label-lg ${
                  isActive
                    ? 'bg-surface-dark-elevated text-temple-gold'
                    : 'text-on-dark-muted hover:text-on-deep-dark-teal'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          {navData.joinUs.show ? (
            <Link
              to={navData.joinUs.destination}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center px-gutter-lg py-2.5 rounded bg-temple-gold text-on-temple-gold font-label text-label-lg"
            >
              {navData.joinUs.label}
            </Link>
          ) : null}
        </nav>
      ) : null}
    </header>
  );
}
