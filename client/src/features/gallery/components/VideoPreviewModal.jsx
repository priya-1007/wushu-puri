import { useEffect, useState } from 'react';
import ModalShell from '../../../components/common/ModalShell';
import SiteImage from '../../../components/common/SiteImage';
import { isSafeExternalUrl } from '../../../services/mediaService';

/**
 * Interactive video highlight preview modal supporting play/pause simulation,
 * external URL links when supplied, and prev/next reel navigation.
 */
export default function VideoPreviewModal({ videos = [], activeIndex, onSelectIndex, onClose }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(25);
  const activeVideo =
    activeIndex !== null && activeIndex >= 0 && activeIndex < videos.length
      ? videos[activeIndex]
      : null;

  useEffect(() => {
    if (!activeVideo || !isPlaying) return undefined;
    const timer = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 5));
    }, 600);
    return () => clearInterval(timer);
  }, [activeVideo, isPlaying]);

  const hasExternalVideo = isSafeExternalUrl(activeVideo?.videoLink);

  const handleStep = (delta) => {
    if (!videos.length || activeIndex === null) return;
    setProgress(15);
    setIsPlaying(true);
    onSelectIndex?.((activeIndex + delta + videos.length) % videos.length);
  };

  return (
    <ModalShell
      isOpen={Boolean(activeVideo)}
      onClose={onClose}
      title={activeVideo?.mediaTitle || ''}
      eyebrow={activeVideo?.durationLabel || activeVideo?.mediaCredit}
      icon="play_circle"
      closeLabel="Close video preview"
      maxWidthClass="max-w-3xl"
    >
      {activeVideo && (
        <div className="space-y-4">
          <div className="relative bg-deep-dark-teal rounded-xl h-72 sm:h-[400px] overflow-hidden border border-outline dark:border-outline-dark">
            <SiteImage
              imagePath={activeVideo.photographFile}
              alt={activeVideo.alternativeText || activeVideo.mediaTitle}
              className="w-full h-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-dark-teal via-transparent to-deep-dark-teal/30" />

            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause highlight reel' : 'Play highlight reel'}
              className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-temple-gold text-on-temple-gold flex items-center justify-center shadow-xl hover:scale-105 transition-transform"
            >
              <span
                className="material-symbols-outlined text-headline-lg"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                {isPlaying ? 'pause' : 'play_arrow'}
              </span>
            </button>

            <div className="absolute inset-x-0 bottom-0 p-gutter-md flex flex-col gap-2">
              <div className="w-full h-1.5 rounded-full bg-on-dark-muted/30 overflow-hidden">
                <div
                  className="h-full bg-temple-gold transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-on-deep-dark-teal font-mono text-mono-sm">
                <span>{isPlaying ? 'Playing Highlight Reel' : 'Paused'}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    className="px-2.5 py-1 rounded bg-surface-dark-elevated/90 border border-outline-dark hover:border-temple-gold text-label-md font-label transition-colors"
                  >
                    Prev Reel
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    className="px-2.5 py-1 rounded bg-surface-dark-elevated/90 border border-outline-dark hover:border-temple-gold text-label-md font-label transition-colors"
                  >
                    Next Reel
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-body text-body-md text-on-surface dark:text-on-dark">
                {activeVideo.caption}
              </p>
              <p className="font-mono text-mono-sm text-on-surface-variant dark:text-on-dark-muted mt-1">
                {activeVideo.mediaCredit}
              </p>
            </div>
            {hasExternalVideo && (
              <a
                href={activeVideo.videoLink.trim()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-label text-label-md text-ocean-teal dark:text-temple-gold hover:underline"
              >
                Watch Full Reel
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  open_in_new
                </span>
              </a>
            )}
          </div>
        </div>
      )}
    </ModalShell>
  );
}
