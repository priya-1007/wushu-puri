import ModalShell from './ModalShell';
import { getImageUrl } from '../../services/mediaService';

/**
 * Modal preview for the official Association Brochure (used exclusively on the About Us page).
 */
export default function BrochureModal({ isOpen, onClose, brochure }) {
  if (!brochure) return null;

  const hasValidLink =
    brochure.brochureFileLink &&
    (brochure.brochureFileLink.startsWith('http') ||
      brochure.brochureFileLink.endsWith('.pdf'));

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title={brochure.brochureTitle}
      icon="menu_book"
      closeLabel="Close brochure preview"
      maxWidthClass="max-w-2xl"
    >
      <div className="p-gutter-xl grid grid-cols-1 sm:grid-cols-12 gap-gutter-lg items-center">
        <div className="sm:col-span-5 flex justify-center">
          <div className="w-44 aspect-[3/4] rounded-xl overflow-hidden shadow-md border border-temple-gold/60 bg-deep-dark-teal">
            <img
              src={getImageUrl(brochure.brochureCover)}
              alt={`${brochure.brochureTitle} cover`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="sm:col-span-7 flex flex-col gap-gutter-md">
          <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted text-pretty">
            {brochure.shortDescription}
          </p>
          <div className="bg-sand-ivory dark:bg-surface-dark-elevated rounded-xl p-gutter-md border border-outline dark:border-outline-dark">
            <span className="font-mono text-mono-sm text-ocean-teal dark:text-temple-gold uppercase block">
              Brochure File Link
            </span>
            <span className="font-body text-body-sm text-on-surface dark:text-on-dark break-all">
              {brochure.brochureFileLink || '[Approved PDF File URL]'}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
            <a
              href={hasValidLink ? brochure.brochureFileLink : '#'}
              target={hasValidLink ? '_blank' : undefined}
              rel={hasValidLink ? 'noopener noreferrer' : undefined}
              onClick={(event) => {
                if (!hasValidLink) event.preventDefault();
              }}
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-temple-gold text-on-temple-gold font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                open_in_new
              </span>
              <span>Open Approved PDF</span>
            </a>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}
