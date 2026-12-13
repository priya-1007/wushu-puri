import { useEffect, useState } from 'react';
import SiteImage from '../../../components/common/SiteImage';

/**
 * Large vertical featured action photo slider inside the masonry gallery grid.
 */
export default function FeaturedActionSlider({ slides = [], onOpenAlbum }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = slides.length;
  const safeIdx = total > 0 ? slideIdx % total : 0;
  const current = slides[safeIdx];

  useEffect(() => {
    if (total <= 1 || paused) return undefined;
    const id = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % total);
    }, 4000);
    return () => clearInterval(id);
  }, [paused, total]);

  if (!current) return null;

  const handleStep = (e, delta) => {
    e.stopPropagation();
    setSlideIdx((prev) => (prev + delta + total) % total);
  };

  return (
    <figure
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="md:col-span-5 md:row-span-2 relative rounded-xl overflow-hidden shadow-md border border-outline dark:border-outline-dark cine-gold-border group h-96 md:h-full"
    >
      <button
        type="button"
        onClick={() => onOpenAlbum?.(current.albumId, current.photoIndex)}
        aria-label={`Open ${current.title} in gallery lightbox`}
        className="w-full h-full block text-left"
      >
        <div
          className="flex h-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${safeIdx * 100}%)` }}
        >
          {slides.map((slide) => (
            <div
              key={slide.title}
              className="cine-frame cine-sweep cine-sweep-auto w-full h-full shrink-0 relative"
            >
              <SiteImage
                imagePath={slide.src}
                alt={slide.alt}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </button>

      <button
        type="button"
        onClick={(e) => handleStep(e, -1)}
        aria-label="Previous featured photo"
        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-deep-dark-teal/80 text-on-deep-dark-teal border border-temple-gold/50 flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-temple-gold hover:text-on-temple-gold transition-all"
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          chevron_left
        </span>
      </button>
      <button
        type="button"
        onClick={(e) => handleStep(e, 1)}
        aria-label="Next featured photo"
        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-deep-dark-teal/80 text-on-deep-dark-teal border border-temple-gold/50 flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-temple-gold hover:text-on-temple-gold transition-all"
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          chevron_right
        </span>
      </button>

      <figcaption className="absolute inset-x-0 bottom-0 px-gutter-lg py-gutter-md bg-deep-dark-teal/95 text-on-deep-dark-teal flex items-end justify-between gap-gutter-sm">
        <div>
          <span className="font-mono text-mono-sm text-temple-gold uppercase">{current.tag}</span>
          <p className="font-headline text-title-lg">{current.title}</p>
        </div>
        <div
          className="flex items-center gap-1.5 pb-1"
          role="tablist"
          aria-label="Featured photo slides"
        >
          {slides.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSlideIdx(idx);
              }}
              aria-label={`Slide ${idx + 1}`}
              aria-selected={idx === safeIdx}
              className={`h-2 rounded-full transition-all ${
                idx === safeIdx
                  ? 'w-5 bg-temple-gold'
                  : 'w-2 bg-on-dark-muted/50 hover:bg-temple-gold/80'
              }`}
            />
          ))}
        </div>
      </figcaption>
    </figure>
  );
}
