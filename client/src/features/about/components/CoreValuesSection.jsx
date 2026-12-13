import SectionHeading from '../../../components/common/SectionHeading';
import { getImageUrl } from '../../../services/mediaService';

/**
 * Core values grid and training & coaching photography strip.
 */
export default function CoreValuesSection({ values, galleryStrip }) {
  return (
    <section className="bg-surface dark:bg-surface-dark py-section transition-colors duration-state-change">
      <div className="max-w-7xl mx-auto px-page-margin">
        <SectionHeading align="center" title="Our Core Values" className="mb-gutter-xl" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch mb-gutter-xl">
          {values.map((val) => (
            <div
              key={val.coreValueTitle}
              data-reveal-item
              className="motion-card bg-sand-ivory dark:bg-surface-dark-elevated rounded-xl p-gutter-lg border border-outline dark:border-outline-dark hover:border-temple-gold flex flex-col gap-gutter-sm h-full"
            >
              <div className="flex items-center gap-gutter-sm">
                <span
                  className={`material-symbols-outlined text-headline-md shrink-0 ${val.iconColor}`}
                  aria-hidden="true"
                >
                  {val.icon}
                </span>
                <h3 className="font-headline text-title-lg text-on-surface dark:text-on-dark">
                  {val.coreValueTitle}
                </h3>
              </div>
              <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted">
                {val.coreValueExplanation}
              </p>
            </div>
          ))}
        </div>

        {galleryStrip?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {galleryStrip.map((photo) => (
              <div
                key={photo.alt}
                data-reveal-item
                className="group cine-frame cine-sweep rounded-xl shadow-sm border border-outline dark:border-outline-dark h-60"
              >
                <img
                  src={getImageUrl(photo.src)}
                  alt={photo.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
