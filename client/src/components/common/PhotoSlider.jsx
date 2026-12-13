import { useEffect, useState } from 'react';
import { getImageUrl } from '../../services/mediaService';

/**
 * Reusable auto-advancing photo slider with arrow and dot controls.
 */
export default function PhotoSlider({
  slides = [],
  intervalMs = 4000,
  borderClass = 'border-surface dark:border-outline-dark',
  className = '',
}) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = slides.length;

  useEffect(() => {
    if (total <= 1 || paused) return undefined;
    const id = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, intervalMs);
    return () => clearInterval(id);
  }, [total, paused, intervalMs]);

  if (!total) return null;

  const goTo = (idx) => setCurrent((idx + total) % total);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`group cine-frame cine-sweep cine-gold-border relative rounded-xl overflow-hidden shadow-md border ${borderClass} bg-deep-dark-teal ${className}`.trim()}
    >
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div key={slide.src || index} className="w-full shrink-0 relative">
            <img
              src={getImageUrl(slide.src)}
              alt={slide.alt}
              className="w-full h-80 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
        ))}
      </div>

      {total > 1 ? (
        <>
          <button
            type="button"
            onClick={() => goTo(current - 1)}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-deep-dark-teal/85 text-temple-gold border border-temple-gold/60 flex items-center justify-center hover:bg-temple-gold hover:text-on-temple-gold hover:scale-105 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              chevron_left
            </span>
          </button>
          <button
            type="button"
            onClick={() => goTo(current + 1)}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-deep-dark-teal/85 text-temple-gold border border-temple-gold/60 flex items-center justify-center hover:bg-temple-gold hover:text-on-temple-gold hover:scale-105 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              chevron_right
            </span>
          </button>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-deep-dark-teal/80 border border-outline-dark">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => goTo(i)}
                className={`h-2.5 rounded-full transition-all ${
                  i === current ? 'w-6 bg-temple-gold' : 'w-2.5 bg-on-dark-muted/50'
                }`}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
