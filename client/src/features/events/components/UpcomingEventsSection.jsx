import Button from '../../../components/common/Button';

/**
 * Featured Upcoming Competition card paired beside the Event Calendar widget.
 */
export default function UpcomingEventsSection({ events = [], onSelectEvent }) {
  const championships = events.filter((ev) => ev.eventType === 'Championship');
  const featured = championships[0] || events[0];

  if (!featured) return null;

  return (
    <div className="lg:col-span-7 flex flex-col gap-gutter-lg h-full">
      <article className="bg-surface dark:bg-surface-dark-elevated rounded-xl overflow-hidden shadow-md border border-outline dark:border-outline-dark flex flex-col md:flex-row items-stretch flex-1 h-full">
        <img
          src={featured.poster}
          alt={featured.eventName}
          className="w-full md:w-72 h-60 md:h-auto object-cover shrink-0"
        />
        <div className="p-gutter-xl flex flex-col justify-between gap-gutter-md flex-1">
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
              <span className="px-gutter-sm py-0.5 rounded bg-gold-tint text-on-temple-gold font-label text-label-md">
                {featured.eventType}
              </span>
              <span className="font-mono text-mono-sm text-heritage-red dark:text-temple-gold">
                {featured.displayDate}
              </span>
            </div>

            <h3 className="font-headline text-headline-md text-on-surface dark:text-on-dark mt-1">
              {featured.eventName}
            </h3>

            <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted mt-1">
              {featured.shortSummary}
            </p>

            <p className="font-body text-body-sm text-on-surface-variant dark:text-on-dark-muted flex items-center gap-1 mt-1">
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                location_on
              </span>
              {featured.venueName}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            {featured.registrationLink ? (
              <Button to={featured.registrationLink} variant="primary" icon="arrow_forward">
                Register Athlete
              </Button>
            ) : null}
            <Button
              onClick={() => onSelectEvent?.(featured.id)}
              variant="outlineTeal"
              icon="event_note"
            >
              Schedule &amp; Sub-events
            </Button>
          </div>
        </div>
      </article>
    </div>
  );
}
