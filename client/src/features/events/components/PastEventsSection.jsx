import { useEffect, useState } from 'react';
import SectionHeading from '../../../components/common/SectionHeading';
import { getImageUrl } from '../../../services/mediaService';

/**
 * Past Events & Highlights interactive multi-card slider (Deep Dark Teal).
 */
export default function PastEventsSection({
  slides = [],
  onOpenGallery,
  onSelectEvent,
}) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = slides.length;

  useEffect(() => {
    if (total <= 1 || paused) return undefined;
    const id = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, 4000);
    return () => clearInterval(id);
  }, [total, paused]);

  if (!total) return null;

  const goTo = (idx) => setCurrent((idx + total) % total);

  return (
    <section className="bg-deep-dark-teal dark:bg-surface-dark text-on-deep-dark-teal py-section transition-colors duration-state-change">
      <div className="max-w-7xl mx-auto px-page-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <SectionHeading dark eyebrow="Archive" title="Past Events & Highlights" />

          <button
            type="button"
            onClick={onOpenGallery}
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-temple-gold hover:opacity-85 transition-opacity self-start md:self-auto"
          >
            <span>View Full Gallery</span>
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>

        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="overflow-hidden rounded-xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {slides.map((group, slideIdx) => (
                <div
                  key={slideIdx}
                  className="w-full shrink-0 grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch"
                >
                  {group.map((ev) => (
                    <article
                      key={ev.id}
                      onClick={() => onSelectEvent?.(ev.id)}
                      className="group motion-card bg-surface-dark-elevated rounded-xl overflow-hidden border border-outline-dark hover:border-temple-gold flex flex-col h-full cursor-pointer"
                    >
                      <div className="cine-frame cine-sweep">
                        <img
                          src={getImageUrl(ev.poster)}
                          alt={ev.eventName}
                          className="w-full h-48 object-cover"
                        />
                      </div>
                      <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                        <span className="font-mono text-mono-sm text-temple-gold">
                          {ev.displayDate}
                        </span>
                        <h3 className="font-headline text-title-lg text-on-deep-dark-teal">
                          {ev.eventName}
                        </h3>
                        <p className="font-body text-body-sm text-on-dark-muted">
                          {ev.shortSummary}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {total > 1 ? (
            <div className="mt-gutter-lg flex items-center justify-center gap-gutter-md">
              <button
                type="button"
                onClick={() => goTo(current - 1)}
                aria-label="Previous past events"
                className="w-9 h-9 rounded-full bg-surface-dark-elevated text-temple-gold border border-temple-gold/60 flex items-center justify-center hover:bg-temple-gold hover:text-on-temple-gold transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_left
                </span>
              </button>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-dark-elevated border border-outline-dark">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Past events slide ${i + 1}`}
                    onClick={() => goTo(i)}
                    className={`h-2.5 rounded-full transition-all ${
                      i === current ? 'w-6 bg-temple-gold' : 'w-2.5 bg-on-dark-muted/50'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => goTo(current + 1)}
                aria-label="Next past events"
                className="w-9 h-9 rounded-full bg-surface-dark-elevated text-temple-gold border border-temple-gold/60 flex items-center justify-center hover:bg-temple-gold hover:text-on-temple-gold transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
