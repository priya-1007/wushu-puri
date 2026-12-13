import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ModalShell from '../../../components/common/ModalShell';
import { getImageUrl } from '../../../services/mediaService';

/**
 * Multi-photo album lightbox modal with keyboard arrow navigation, credits,
 * thumbnail strip, and related Event cross-link.
 */
export default function AlbumLightboxModal({ album, initialPhotoIndex = 0, onClose }) {
  const photos = album?.photos || [];
  const [photoIdx, setPhotoIdx] = useState(
    Math.min(Math.max(initialPhotoIndex, 0), Math.max(photos.length - 1, 0)),
  );

  useEffect(() => {
    if (!album || photos.length <= 1) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        setPhotoIdx((prev) => (prev - 1 + photos.length) % photos.length);
      } else if (e.key === 'ArrowRight') {
        setPhotoIdx((prev) => (prev + 1) % photos.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [album, photos.length]);

  const currentPhoto = photos[photoIdx];

  return (
    <ModalShell
      isOpen={Boolean(album)}
      onClose={onClose}
      title={album?.albumTitle || ''}
      eyebrow={album ? `${album.albumCategory} • Photo Collection` : undefined}
      icon="photo_library"
      closeLabel="Close gallery popup"
      maxWidthClass="max-w-4xl"
      headerBadge={
        photos.length > 0 ? (
          <span className="font-mono text-mono-sm text-temple-gold">
            {photoIdx + 1} / {photos.length}
          </span>
        ) : null
      }
    >
      {album && (
        <div className="space-y-4">
          <p className="font-body text-body-sm text-on-surface-variant dark:text-on-dark-muted">
            {album.albumDescription}
          </p>

          <div className="bg-sand-ivory dark:bg-surface-dark-elevated px-4 py-2.5 rounded-xl border border-outline dark:border-outline-dark flex flex-wrap items-center justify-between gap-2 text-body-sm">
            <span className="font-mono text-mono-sm text-ocean-teal dark:text-temple-gold">
              {album.albumDate}
            </span>
            {album.relatedEvent && (
              <Link
                to={`/events?event=${album.relatedEvent.id}`}
                onClick={onClose}
                className="font-label text-label-md text-heritage-red dark:text-temple-gold hover:underline"
              >
                {album.relatedEventLabel || `View ${album.relatedEvent.eventName}`} →
              </Link>
            )}
          </div>

          {currentPhoto && (
            <div className="relative bg-deep-dark-teal rounded-xl flex items-center justify-center h-64 sm:h-[380px] overflow-hidden border border-outline dark:border-outline-dark cine-gold-border">
              <img
                key={currentPhoto.id || photoIdx}
                src={getImageUrl(currentPhoto.photographFile)}
                alt={currentPhoto.alternativeText || currentPhoto.mediaTitle}
                className="lightbox-photo-enter w-full h-full object-contain bg-deep-dark-teal"
              />

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setPhotoIdx((prev) => (prev - 1 + photos.length) % photos.length)
                    }
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-deep-dark-teal/85 text-on-deep-dark-teal border border-temple-gold/60 hover:bg-temple-gold hover:text-on-temple-gold hover:scale-105 active:scale-95 flex items-center justify-center transition-all"
                  >
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      chevron_left
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPhotoIdx((prev) => (prev + 1) % photos.length)}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-deep-dark-teal/85 text-on-deep-dark-teal border border-temple-gold/60 hover:bg-temple-gold hover:text-on-temple-gold hover:scale-105 active:scale-95 flex items-center justify-center transition-all"
                  >
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      chevron_right
                    </span>
                  </button>
                </>
              )}

              <div className="absolute inset-x-0 bottom-0 px-gutter-lg py-gutter-sm bg-gradient-to-t from-deep-dark-teal/95 via-deep-dark-teal/75 to-transparent text-on-deep-dark-teal flex flex-col sm:flex-row sm:items-end justify-between gap-1">
                <div>
                  <p className="font-headline text-title-md text-on-deep-dark-teal">
                    {currentPhoto.caption}
                  </p>
                  {currentPhoto.alternativeText && (
                    <p className="font-body text-body-sm text-on-dark-muted">
                      {currentPhoto.alternativeText}
                    </p>
                  )}
                </div>
                {currentPhoto.mediaCredit && (
                  <span className="font-mono text-mono-sm text-temple-gold shrink-0">
                    {currentPhoto.mediaCredit}
                  </span>
                )}
              </div>
            </div>
          )}

          {photos.length > 1 && (
            <div className="p-3 rounded-xl bg-sand-ivory dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark flex items-center gap-gutter-sm overflow-x-auto">
              {photos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setPhotoIdx(idx)}
                  aria-label={`View ${photo.mediaTitle}`}
                  className={`relative w-20 h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                    idx === photoIdx
                      ? 'border-temple-gold scale-105'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={getImageUrl(photo.photographFile)}
                    alt={photo.alternativeText || photo.mediaTitle}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </ModalShell>
  );
}
