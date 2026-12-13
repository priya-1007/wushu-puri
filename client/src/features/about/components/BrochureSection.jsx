import Button from '../../../components/common/Button';
import { getImageUrl } from '../../../services/mediaService';

/**
 * Exclusive Association Brochure section rendered ONLY on the About Us page.
 */
export default function BrochureSection({ brochure, onOpenBrochure }) {
  if (!brochure) return null;

  return (
    <section
      id="association-brochure"
      className="bg-surface dark:bg-surface-dark py-section transition-colors duration-state-change"
    >
      <div className="max-w-7xl mx-auto px-page-margin">
        <div className="bg-sand-ivory dark:bg-surface-dark-elevated rounded-2xl border border-outline dark:border-outline-dark shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
          {brochure.brochureCover ? (
            <div className="lg:col-span-4 bg-deep-dark-teal p-gutter-xl flex items-center justify-center">
              <div className="cine-frame cine-sweep cine-gold-border w-56 sm:w-64 aspect-[3/4] rounded-xl shadow-xl border-2 border-temple-gold/70 bg-surface-dark">
                <img
                  src={getImageUrl(brochure.brochureCover)}
                  alt={`${brochure.brochureTitle} cover`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ) : null}

          <div
            className={`${
              brochure.brochureCover ? 'lg:col-span-8' : 'lg:col-span-12'
            } p-gutter-xl lg:p-12 flex flex-col gap-gutter-md`}
          >
            <h2 className="font-headline text-headline-lg text-on-surface dark:text-on-dark text-balance">
              {brochure.brochureTitle}
            </h2>

            {brochure.shortDescription ? (
              <p className="font-body text-body-lg text-on-surface-variant dark:text-on-dark-muted max-w-prose text-pretty">
                {brochure.shortDescription}
              </p>
            ) : null}

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <Button onClick={onOpenBrochure} variant="primaryLg" icon="menu_book">
                {brochure.buttonLabel || 'View Brochure'}
              </Button>
              <span className="inline-flex items-center gap-gutter-xs font-mono text-mono-sm text-on-surface-variant dark:text-on-dark-muted">
                <span
                  className="material-symbols-outlined text-body-lg text-ocean-teal dark:text-temple-gold"
                  aria-hidden="true"
                >
                  picture_as_pdf
                </span>
                <span>Approved PDF Document</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
