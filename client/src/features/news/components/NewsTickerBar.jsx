/**
 * Scrolling headline ticker on the News page; clicking any headline opens the article modal.
 */
export default function NewsTickerBar({ articles = [], onSelectArticle }) {
  if (!articles.length) return null;

  const repeated = [
    ...articles.map((a) => ({ ...a, key: `a-${a.id}`, hidden: false })),
    ...articles.map((a) => ({ ...a, key: `b-${a.id}`, hidden: true })),
  ];

  return (
    <div
      className="live-ticker mb-gutter-lg rounded-xl bg-deep-dark-teal dark:bg-surface-dark-elevated text-on-deep-dark-teal border border-temple-gold/50 px-3 py-2 flex items-center gap-gutter-md overflow-hidden shadow-sm"
      aria-label="Latest news headlines"
    >
      <span className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-temple-gold text-on-temple-gold font-label text-label-md uppercase tracking-wide">
        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
          campaign
        </span>
        Latest
      </span>

      <div className="flex-1 overflow-hidden">
        <div className="live-ticker-track items-center gap-8">
          {repeated.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => onSelectArticle?.(item.id)}
              aria-hidden={item.hidden || undefined}
              tabIndex={item.hidden ? -1 : undefined}
              className="inline-flex items-center gap-2 font-body text-body-md text-on-deep-dark-teal hover:text-temple-gold whitespace-nowrap transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-temple-gold shrink-0" />
              <span>{item.headline}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
