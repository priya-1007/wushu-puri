import Button from '../../../components/common/Button';
import SiteImage from '../../../components/common/SiteImage';

/**
 * Featured Upcoming Competition card paired beside the Event Calendar widget.
 */
export default function UpcomingEventsSection({ events = [], onSelectEvent }) {
  const championships = events.filter((ev) => ev.eventType === 'Championship');
  const featured =
    championships.find((ev) => ev.eventStatus !== 'Cancelled') ||
    events.find((ev) => ev.eventStatus !== 'Cancelled') ||
    championships[0] ||
    events[0];

  if (!featured) return null;

  return (
    <div className="lg:col-span-7 flex flex-col gap-gutter-lg h-full">
      <article className="group motion-card cine-gold-border bg-surface dark:bg-surface-dark-elevated rounded-xl overflow-hidden shadow-md border border-outline dark:border-outline-dark hover:border-temple-gold flex flex-col md:flex-row items-stretch flex-1 h-full">
        <div className="w-full md:w-64 h-60 md:h-auto shrink-0 cine-frame cine-sweep">
          <SiteImage
            imagePath={featured.poster}
            alt={featured.eventName}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-gutter-xl flex flex-col justify-center gap-gutter-lg flex-1">
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-gutter-sm py-0.5 rounded bg-gold-tint text-on-temple-gold font-label text-label-md">
                  {featured.eventType}
                </span>
                {featured.eventStatus === 'Cancelled' ? (
                  <span className="px-gutter-sm py-0.5 rounded bg-red-tint text-heritage-red font-label text-label-sm uppercase">
                    {featured.statusBadge || 'Cancelled'}
                  </span>
                ) : featured.statusBadge ? (
                  <span className="px-gutter-sm py-0.5 rounded bg-teal-tint text-deep-dark-teal font-label text-label-sm">
                    {featured.statusBadge}
                  </span>
                ) : null}
              </div>
              <span className="font-mono text-mono-sm text-heritage-red dark:text-temple-gold">
                {featured.displayDate}
              </span>
            </div>

            <h3 className="font-headline text-headline-md text-on-surface dark:text-on-dark mt-1">
              {featured.eventName}
            </h3>

            <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted">
              {featured.shortSummary}
            </p>

            <div className="flex flex-col gap-1.5 pt-2 border-t border-outline dark:border-outline-dark font-body text-body-sm text-on-surface-variant dark:text-on-dark-muted">
              <p className="flex items-center gap-1.5">
                <span
                  className="material-symbols-outlined text-body-md text-ocean-teal dark:text-temple-gold"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <span>{featured.venueName}</span>
              </p>
              {featured.startTime ? (
                <p className="flex items-center gap-1.5">
                  <span
                    className="material-symbols-outlined text-body-md text-ocean-teal dark:text-temple-gold"
                    aria-hidden="true"
                  >
                    schedule
                  </span>
                  <span>
                    {featured.startTime}
                    {featured.endTime ? ` – ${featured.endTime}` : ''}
                    {featured.eventLevel ? ` • ${featured.eventLevel} Level` : ''}
                  </span>
                </p>
              ) : null}
              {featured.registrationInformation ? (
                <p className="flex items-start gap-1.5">
                  <span
                    className="material-symbols-outlined text-body-md text-ocean-teal dark:text-temple-gold shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    info
                  </span>
                  <span>{featured.registrationInformation}</span>
                </p>
              ) : null}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            {featured.registrationLink ? (
              <Button
                to={featured.registrationLink}
                variant="primary"
                icon="arrow_forward"
                className="whitespace-nowrap"
              >
                Register Athlete
              </Button>
            ) : null}
            <Button
              onClick={() => onSelectEvent?.(featured.id)}
              variant="outlineTeal"
              icon="event_note"
              className="whitespace-nowrap"
            >
              Schedule &amp; Sub-events
            </Button>
          </div>
        </div>
      </article>
    </div>
  );
}
