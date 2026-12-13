/**
 * Automatically calculated medal counters & competition-level breakdown cards.
 */
export default function MedalStatsSummary({ stats }) {
  if (!stats) return null;

  return (
    <div className="flex flex-col gap-gutter-md">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
        <div className="motion-card bg-deep-dark-teal/95 rounded-xl px-2 py-gutter-md border border-temple-gold text-center flex flex-col items-center gap-gutter-xs">
          <span
            className="material-symbols-outlined text-headline-md text-temple-gold"
            aria-hidden="true"
          >
            emoji_events
          </span>
          <span className="font-display text-headline-md text-on-deep-dark-teal tabular-nums">
            {stats.totalMedals}
          </span>
          <span className="font-label text-label-md text-temple-gold uppercase">
            Total Medals
          </span>
        </div>

        <div className="motion-card bg-surface-dark-elevated/95 rounded-xl px-2 py-gutter-md border border-temple-gold text-center flex flex-col items-center gap-gutter-xs">
          <span
            className="material-symbols-outlined text-headline-md text-temple-gold"
            aria-hidden="true"
          >
            workspace_premium
          </span>
          <span className="font-display text-headline-md text-on-deep-dark-teal tabular-nums">
            {stats.byMedalType.Gold}
          </span>
          <span className="font-label text-label-md text-temple-gold uppercase">
            Gold
          </span>
        </div>

        <div className="motion-card bg-surface-dark-elevated/95 rounded-xl px-2 py-gutter-md border border-outline-dark text-center flex flex-col items-center gap-gutter-xs">
          <span
            className="material-symbols-outlined text-headline-md text-on-dark-muted"
            aria-hidden="true"
          >
            workspace_premium
          </span>
          <span className="font-display text-headline-md text-on-deep-dark-teal tabular-nums">
            {stats.byMedalType.Silver}
          </span>
          <span className="font-label text-label-md text-on-dark-muted uppercase">
            Silver
          </span>
        </div>

        <div className="motion-card bg-surface-dark-elevated/95 rounded-xl px-2 py-gutter-md border border-outline-dark text-center flex flex-col items-center gap-gutter-xs">
          <span
            className="material-symbols-outlined text-headline-md text-heritage-red"
            aria-hidden="true"
          >
            workspace_premium
          </span>
          <span className="font-display text-headline-md text-on-deep-dark-teal tabular-nums">
            {stats.byMedalType.Bronze}
          </span>
          <span className="font-label text-label-md text-on-dark-muted uppercase">
            Bronze
          </span>
        </div>
      </div>

      <div className="motion-card bg-surface-dark-elevated/95 rounded-xl p-gutter-md border border-outline-dark grid grid-cols-3 gap-gutter-sm text-center">
        <div className="flex flex-col">
          <span className="font-display text-title-lg text-on-deep-dark-teal tabular-nums">
            {stats.byLevel.State}
          </span>
          <span className="font-mono text-mono-sm text-on-dark-muted uppercase">
            State Medals
          </span>
        </div>
        <div className="flex flex-col border-x border-outline-dark">
          <span className="font-display text-title-lg text-on-deep-dark-teal tabular-nums">
            {stats.byLevel.National}
          </span>
          <span className="font-mono text-mono-sm text-temple-gold uppercase">
            National Medals
          </span>
        </div>
        <div className="flex flex-col">
          <span className="font-display text-title-lg text-on-deep-dark-teal tabular-nums">
            {stats.byLevel.International}
          </span>
          <span className="font-mono text-mono-sm text-on-dark-muted uppercase">
            International
          </span>
        </div>
      </div>
    </div>
  );
}
