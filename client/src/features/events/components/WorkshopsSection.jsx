import Button from '../../../components/common/Button';
import SectionHeading from '../../../components/common/SectionHeading';
import SiteImage from '../../../components/common/SiteImage';

/**
 * Workshops, Training Camps & Seminars section (Sand Ivory background).
 */
export default function WorkshopsSection({ events = [], onSelectEvent }) {
  const workshops = events.filter(
    (ev) =>
      ev.eventType === 'Training Camp' || ev.eventType === 'Workshop' || ev.eventType === 'Seminar',
  );
  if (!workshops.length) return null;

  return (
    <section className="bg-sand-ivory dark:bg-surface-dark-elevated py-section border-y border-outline dark:border-outline-dark transition-colors duration-state-change">
      <div className="max-w-7xl mx-auto px-page-margin">
        <SectionHeading
          eyebrow="Skill Development"
          title="Workshops & Training Camps"
          className="mb-gutter-xl"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
          {workshops.map((ev) => (
            <article
              key={ev.id}
              className="group motion-card bg-surface dark:bg-surface-dark rounded-xl overflow-hidden shadow-sm border border-outline dark:border-outline-dark hover:border-temple-gold flex flex-col h-full"
            >
              <div className="cine-frame cine-sweep">
                <SiteImage
                  imagePath={ev.poster}
                  alt={ev.eventName}
                  className="w-full h-60 object-cover"
                />
              </div>
              <div className="p-gutter-xl flex flex-col justify-between gap-gutter-md flex-1">
                <div>
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span
                      className={`font-mono text-mono-sm uppercase ${
                        ev.eventStatus === 'Cancelled'
                          ? 'text-heritage-red dark:text-temple-gold'
                          : 'text-ocean-teal dark:text-temple-gold'
                      }`}
                    >
                      {ev.displayDate}
                    </span>
                    {ev.eventStatus === 'Cancelled' ? (
                      <span className="px-2.5 py-0.5 rounded-full bg-red-tint text-heritage-red font-label text-label-md uppercase">
                        {ev.statusBadge}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="font-headline text-headline-md text-on-surface dark:text-on-dark mt-1">
                    {ev.eventName}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted mt-2">
                    {ev.shortSummary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-gutter-sm">
                  {ev.registrationLink ? (
                    <Button
                      to={ev.registrationLink}
                      icon="arrow_forward"
                      className="bg-deep-dark-teal dark:bg-temple-gold text-on-deep-dark-teal dark:text-on-temple-gold"
                    >
                      {ev.eventType === 'Workshop' ? 'Apply as Official' : 'Enquire for Camp'}
                    </Button>
                  ) : null}
                  <Button onClick={() => onSelectEvent?.(ev.id)} variant="outlineTeal">
                    {ev.eventStatus === 'Cancelled' ? 'Status & Details' : 'Event Details'}
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
