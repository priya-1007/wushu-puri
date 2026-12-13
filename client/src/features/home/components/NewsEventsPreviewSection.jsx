import { Link } from 'react-router-dom';
import SectionHeading from '../../../components/common/SectionHeading';
import { getNewsEventsPreview } from '../../../services/homeService';
import { getImageUrl } from '../../../services/mediaService';

/**
 * Section 03: Latest News & Events 2-column showcase.
 */
export default function NewsEventsPreviewSection() {
  const preview = getNewsEventsPreview();

  return (
    <section className="bg-sand-ivory dark:bg-surface-dark py-section transition-colors duration-state-change">
      <div className="max-w-7xl mx-auto px-page-margin">
        <SectionHeading title={preview.sectionHeading} className="mb-gutter-xl" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
          {preview.cards.map((item) => (
            <Link
              key={item.title}
              to={item.to}
              data-reveal-item
              className="group motion-card rounded-xl overflow-hidden shadow-md bg-deep-dark-teal border border-transparent hover:border-temple-gold flex flex-col h-full"
            >
              <div className="cine-frame cine-sweep">
                <img
                  src={getImageUrl(item.image)}
                  alt={item.alt}
                  className="w-full h-72 object-cover"
                />
              </div>
              <div className="bg-deep-dark-teal px-gutter-xl py-gutter-lg flex items-center justify-between gap-gutter-md">
                <div className="min-w-0">
                  <h3 className="font-headline text-headline-md text-on-deep-dark-teal">
                    {item.title}
                  </h3>
                  {item.featuredHeadline ? (
                    <p className="font-body text-body-sm text-on-dark-muted truncate mt-0.5">
                      {item.featuredHeadline}
                    </p>
                  ) : null}
                </div>
                <span
                  className="material-symbols-outlined text-temple-gold text-headline-md shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
