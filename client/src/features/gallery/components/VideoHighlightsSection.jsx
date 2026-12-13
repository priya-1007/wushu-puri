import { useEffect, useState } from 'react';
import { getImageUrl } from '../../../services/mediaService';

/**
 * Dark-teal Video Highlights carousel displaying 3 highlight cards per slide.
 */
export default function VideoHighlightsSection({ videos = [], onSelectVideo }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const slides = [];
  for (let i = 0; i < videos.length; i += 3) {
    slides.push(videos.slice(i, i + 3));
  }
  const totalSlides = slides.length || 1;
  const currentSlide = Math.min(slideIndex, totalSlides - 1);

  useEffect(() => {
    if (totalSlides <= 1 || paused) return undefined;
    const id = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % totalSlides);
    }, 5200);
    return () => clearInterval(id);
  }, [totalSlides, paused]);

  return (
    <section
      id="video-highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="bg-gradient-to-br from-deep-dark-teal via-ocean-teal to-deep-dark-teal dark:from-surface-dark dark:via-surface-dark-elevated dark:to-surface-dark text-on-deep-dark-teal py-section transition-colors duration-state-change"
    >
      <div className="max-w-7xl mx-auto px-page-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <h2 className="font-headline text-headline-lg text-on-deep-dark-teal">
              Video Highlights
            </h2>
          </div>

          <div className="flex items-center gap-gutter-md">
            <span className="font-body text-body-sm text-sand-ivory dark:text-on-dark-muted">
              Championship finals &amp; Taolu demonstrations
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides)
                }
                aria-label="Previous video highlights"
                className="w-9 h-9 rounded-full bg-surface-dark-elevated border border-outline-dark text-temple-gold hover:border-temple-gold hover:bg-temple-gold hover:text-on-temple-gold flex items-center justify-center transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_left
                </span>
              </button>
              <button
                type="button"
                onClick={() => setSlideIndex((prev) => (prev + 1) % totalSlides)}
                aria-label="Next video highlights"
                className="w-9 h-9 rounded-full bg-surface-dark-elevated border border-outline-dark text-temple-gold hover:border-temple-gold hover:bg-temple-gold hover:text-on-temple-gold flex items-center justify-center transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {slides.map((group, gIdx) => (
              <div
                key={`vid-slide-${gIdx}`}
                className="w-full shrink-0 grid grid-cols-1 md:grid-cols-3 gap-gutter-lg"
              >
                {group.map((vid) => {
                  const globalIdx = videos.findIndex((item) => item.id === vid.id);
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => onSelectVideo?.(globalIdx)}
                      data-reveal-item
                      className="text-left motion-card bg-surface-dark-elevated rounded-xl overflow-hidden border border-outline-dark hover:border-temple-gold group"
                    >
                      <div className="relative h-52 overflow-hidden cine-frame cine-gallery-tile cine-sweep">
                        <img
                          src={getImageUrl(vid.photographFile)}
                          alt={vid.alternativeText || vid.mediaTitle}
                          className="w-full h-full object-cover opacity-80"
                        />
                        <div className="z-10 absolute inset-0 flex items-center justify-center">
                          <span className="w-14 h-14 rounded-full bg-temple-gold text-on-temple-gold flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                            <span
                              className="material-symbols-outlined text-headline-md"
                              style={{ fontVariationSettings: "'FILL' 1" }}
                              aria-hidden="true"
                            >
                              play_arrow
                            </span>
                          </span>
                        </div>
                      </div>
                      <div className="p-gutter-md">
                        <h3 className="font-headline text-title-md text-on-deep-dark-teal">
                          {vid.mediaTitle}
                        </h3>
                        <span className="font-mono text-mono-sm text-temple-gold">
                          {vid.durationLabel || vid.mediaCredit}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {totalSlides > 1 && (
          <div
            className="flex items-center justify-center gap-2 mt-gutter-lg"
            role="tablist"
            aria-label="Video highlight slides"
          >
            {slides.map((_, idx) => (
              <button
                key={`vid-dot-${idx}`}
                type="button"
                onClick={() => setSlideIndex(idx)}
                aria-label={`Video slide ${idx + 1}`}
                aria-selected={idx === currentSlide}
                className={`h-2 rounded-full transition-all ${
                  idx === currentSlide
                    ? 'w-6 bg-temple-gold'
                    : 'w-2.5 bg-on-dark-muted/40 hover:bg-temple-gold/70'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
