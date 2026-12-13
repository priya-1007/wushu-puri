import { useEffect, useState } from 'react';
import { getImageUrl } from '../../../services/mediaService';

/**
 * Interactive dojo facility & training photograph carousel inside DojoDetailModal.
 */
export default function DojoFacilityGallerySlider({ items = [] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (items.length <= 1 || paused) return undefined;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 4000);
    return () => clearInterval(id);
  }, [items.length, paused]);

  if (!items.length) return null;

  const safeIndex = index % items.length;
  const active = items[safeIndex];

  const goTo = (nextIdx) => {
    setIndex((nextIdx + items.length) % items.length);
  };

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="flex items-center justify-between gap-2 mb-gutter-sm">
        <h4 className="font-headline text-title-md text-on-surface dark:text-on-dark flex items-center gap-2">
          <span
            className="material-symbols-outlined text-ocean-teal dark:text-temple-gold"
            aria-hidden="true"
          >
            photo_library
          </span>
          Facility &amp; Dojo Photographs
        </h4>
        <span className="font-mono text-mono-sm text-ocean-teal dark:text-temple-gold">
          {safeIndex + 1} / {items.length}
        </span>
      </div>

      <div className="relative rounded-xl overflow-hidden border border-outline dark:border-outline-dark bg-deep-dark-teal h-52 sm:h-64 cine-frame cine-sweep cine-gold-border">
        <img
          src={getImageUrl(active.mediaThumbnail)}
          alt={active.galleryItemTitle}
          className="w-full h-full object-cover"
        />
        {items.length > 1 ? (
          <>
            <button
              type="button"
              onClick={() => goTo(safeIndex - 1)}
              aria-label="Previous dojo photo"
              className="z-10 absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-deep-dark-teal/85 text-on-deep-dark-teal border border-temple-gold/60 hover:bg-temple-gold hover:text-on-temple-gold flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_left
              </span>
            </button>
            <button
              type="button"
              onClick={() => goTo(safeIndex + 1)}
              aria-label="Next dojo photo"
              className="z-10 absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-deep-dark-teal/85 text-on-deep-dark-teal border border-temple-gold/60 hover:bg-temple-gold hover:text-on-temple-gold flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </>
        ) : null}

        <div className="z-10 absolute inset-x-0 bottom-0 px-gutter-md py-2 bg-gradient-to-t from-deep-dark-teal/95 to-transparent text-on-deep-dark-teal">
          <p className="font-body text-body-sm text-on-deep-dark-teal">
            {active.galleryItemTitle}
          </p>
        </div>
      </div>

      {items.length > 1 ? (
        <div className="mt-2 flex items-center gap-2 overflow-x-auto pb-1">
          {items.map((item, idx) => (
            <button
              key={item.id || idx}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`View photo ${idx + 1}: ${item.galleryItemTitle}`}
              className={`w-16 h-12 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                idx === safeIndex
                  ? 'border-temple-gold opacity-100'
                  : 'border-transparent opacity-60 hover:opacity-90'
              }`}
            >
              <img
                src={getImageUrl(item.mediaThumbnail)}
                alt={item.galleryItemTitle}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
