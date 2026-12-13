import { useEffect, useState } from 'react';
import SectionHeading from '../../../components/common/SectionHeading';
import { getHomeTestimonialsSlides } from '../../../services/homeService';
import { getImageUrl } from '../../../services/mediaService';

const TAG_CLASSES = {
  teal: 'text-ocean-teal dark:text-temple-gold',
  red: 'text-heritage-red dark:text-temple-gold',
  gold: 'text-temple-gold',
};

/**
 * Section 06: Athlete, Parent & Coach Testimonials interactive carousel.
 */
export default function TestimonialsSection() {
  const slides = getHomeTestimonialsSlides();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = slides.length;

  useEffect(() => {
    if (total <= 1 || paused) return undefined;
    const id = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(id);
  }, [total, paused]);

  if (!total) return null;

  const goTo = (idx) => setCurrent((idx + total) % total);

  return (
    <section className="bg-surface dark:bg-surface-dark-elevated py-section border-t border-outline dark:border-outline-dark transition-colors duration-state-change">
      <div className="max-w-7xl mx-auto px-page-margin">
        <SectionHeading
          align="center"
          eyebrow="Community Voices"
          title="What Our Athletes & Parents Say"
          subtitle="Stories of discipline, confidence, and championship growth across Puri district dojos."
          className="mb-gutter-xl"
        />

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
                  className="w-full shrink-0 grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch"
                >
                  {group.map((item) => (
                    <article
                      key={item.id}
                      className={`motion-card rounded-xl p-gutter-xl shadow-md border flex flex-col justify-between gap-gutter-lg h-full ${
                        item.darkCard
                          ? 'bg-deep-dark-teal dark:bg-surface-dark-elevated text-on-deep-dark-teal border-outline-dark hover:border-temple-gold'
                          : 'bg-surface dark:bg-surface-dark-elevated border-outline dark:border-outline-dark hover:border-temple-gold'
                      }`}
                    >
                      <div className="flex flex-col gap-gutter-md">
                        <div className="flex items-center justify-between">
                          <span
                            className="material-symbols-outlined text-headline-lg text-temple-gold"
                            aria-hidden="true"
                          >
                            format_quote
                          </span>
                          <span
                            className={`font-mono text-mono-sm uppercase ${
                              TAG_CLASSES[item.tagVariant] || TAG_CLASSES.teal
                            }`}
                          >
                            {item.tag}
                          </span>
                        </div>
                        <p
                          className={`font-body text-body-md text-pretty ${
                            item.darkCard
                              ? 'text-on-deep-dark-teal'
                              : 'text-on-surface dark:text-on-dark'
                          }`}
                        >
                          {item.testimonialText}
                        </p>
                      </div>

                      <div
                        className={`pt-gutter-md border-t flex items-center gap-gutter-md ${
                          item.darkCard
                            ? 'border-outline-dark'
                            : 'border-outline dark:border-outline-dark'
                        }`}
                      >
                        {item.profilePhotograph ? (
                          <img
                            src={getImageUrl(item.profilePhotograph)}
                            alt={item.contextLine || item.roleLabel}
                            className="cine-portrait w-12 h-12 rounded-full object-cover border-2 border-temple-gold shrink-0"
                          />
                        ) : null}
                        <div>
                          <h3
                            className={`font-headline text-title-md ${
                              item.darkCard
                                ? 'text-on-deep-dark-teal'
                                : 'text-on-surface dark:text-on-dark'
                            }`}
                          >
                            {item.personDisplayName}
                          </h3>
                          <span
                            className={`font-body text-body-sm ${
                              item.darkCard
                                ? 'text-on-dark-muted'
                                : 'text-on-surface-variant dark:text-on-dark-muted'
                            }`}
                          >
                            {item.contextLine || item.roleLabel}
                          </span>
                        </div>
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
                aria-label="Previous testimonials"
                className="w-9 h-9 rounded-full bg-deep-dark-teal text-temple-gold border border-temple-gold/60 flex items-center justify-center hover:bg-temple-gold hover:text-on-temple-gold hover:scale-105 active:scale-95 transition-all"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_left
                </span>
              </button>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-deep-dark-teal border border-outline-dark">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Testimonials slide ${i + 1}`}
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
                aria-label="Next testimonials"
                className="w-9 h-9 rounded-full bg-deep-dark-teal text-temple-gold border border-temple-gold/60 flex items-center justify-center hover:bg-temple-gold hover:text-on-temple-gold hover:scale-105 active:scale-95 transition-all"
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
