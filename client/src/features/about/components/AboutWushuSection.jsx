import { isSafeExternalUrl } from '../../../services/mediaService';
import Button from '../../../components/common/Button';
import SiteImage from '../../../components/common/SiteImage';

/**
 * Dedicated About Wushu section explaining Taolu, Sanda, and governing-body links.
 */
export default function AboutWushuSection({ wushu }) {
  return (
    <section
      id="about-wushu"
      className="bg-surface dark:bg-surface-dark py-section border-b border-outline dark:border-outline-dark transition-colors duration-state-change"
    >
      <div className="max-w-7xl mx-auto px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg text-on-surface dark:text-on-dark text-balance">
              {wushu.sectionHeading}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted text-pretty">
              {wushu.wushuOverview}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-xs">
              <div className="bg-sand-ivory dark:bg-surface-dark-elevated rounded-xl p-gutter-lg border border-outline dark:border-outline-dark flex flex-col gap-gutter-xs">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-headline-md text-ocean-teal dark:text-temple-gold"
                    aria-hidden="true"
                  >
                    self_improvement
                  </span>
                  <h3 className="font-headline text-title-md text-on-surface dark:text-on-dark">
                    Taolu (Forms)
                  </h3>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant dark:text-on-dark-muted">
                  {wushu.taoluDescription}
                </p>
              </div>

              <div className="bg-sand-ivory dark:bg-surface-dark-elevated rounded-xl p-gutter-lg border border-outline dark:border-outline-dark flex flex-col gap-gutter-xs">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-headline-md text-heritage-red dark:text-temple-gold"
                    aria-hidden="true"
                  >
                    sports_mma
                  </span>
                  <h3 className="font-headline text-title-md text-on-surface dark:text-on-dark">
                    Sanda (Combat)
                  </h3>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant dark:text-on-dark-muted">
                  {wushu.sandaDescription}
                </p>
              </div>
            </div>

            {isSafeExternalUrl(wushu.externalWushuInformationLink) ? (
              <div className="pt-gutter-xs">
                <Button
                  href={wushu.externalWushuInformationLink.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  icon="open_in_new"
                  className="bg-deep-dark-teal dark:bg-temple-gold text-on-deep-dark-teal dark:text-on-temple-gold"
                >
                  {wushu.externalWushuLinkLabel}
                </Button>
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            {wushu.wushuFeatureImage ? (
              <div className="cine-frame cine-sweep cine-gold-border rounded-2xl shadow-lg border border-outline dark:border-outline-dark h-72 sm:h-80">
                <SiteImage
                  imagePath={wushu.wushuFeatureImage}
                  alt={wushu.wushuFeatureAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : null}
            {wushu.additionalWushuPhotographs?.length > 0 ? (
              <div className="grid grid-cols-2 gap-gutter-md">
                {wushu.additionalWushuPhotographs.map((photo) => (
                  <div
                    key={photo.alt}
                    className="cine-frame cine-sweep rounded-xl shadow-sm border border-outline dark:border-outline-dark h-40"
                  >
                    <SiteImage
                      imagePath={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
