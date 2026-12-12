import { Link } from 'react-router-dom';
import { getLiveUpdates } from '../../../services/siteService';

/**
 * Scrolling Live Updates announcement bar at the top of the Homepage content.
 */
export default function LiveUpdatesTicker() {
  const updates = getLiveUpdates();
  if (!updates.length) return null;

  const repeatedItems = [
    ...updates.map((item, idx) => ({ ...item, key: `a-${item.id || idx}`, hidden: false })),
    ...updates.map((item, idx) => ({ ...item, key: `b-${item.id || idx}`, hidden: true })),
  ];

  return (
    <div className="max-w-7xl mx-auto px-page-margin mb-gutter-xl">
      <div
        className="live-ticker rounded-xl bg-deep-dark-teal dark:bg-surface-dark-elevated text-on-deep-dark-teal border border-temple-gold/50 px-3 py-2 flex items-center gap-gutter-md overflow-hidden shadow-sm"
        aria-label="Live association updates and notices"
      >
        <span className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-temple-gold text-on-temple-gold font-label text-label-md uppercase tracking-wide">
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
            campaign
          </span>
          Live Updates
        </span>

        <div className="flex-1 overflow-hidden">
          <div className="live-ticker-track items-center gap-8">
            {repeatedItems.map((item) => (
              <Link
                key={item.key}
                to={item.to}
                aria-hidden={item.hidden || undefined}
                tabIndex={item.hidden ? -1 : undefined}
                className="inline-flex items-center gap-2 font-body text-body-md text-on-deep-dark-teal hover:text-temple-gold whitespace-nowrap transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-temple-gold shrink-0" />
                <span>{item.text}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
