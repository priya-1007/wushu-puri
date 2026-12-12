import { Link } from 'react-router-dom';

/**
 * Location / Map card displaying Puri District Headquarters address and directions link.
 */
export default function LocationMapSection({ addressAndMap }) {
  if (!addressAndMap?.mapDisplayEnabled) return null;

  return (
    <section
      id="location-map-section"
      className="bg-deep-dark-teal dark:bg-surface-dark py-section border-t border-outline-dark transition-colors duration-state-change"
    >
      <div className="max-w-7xl mx-auto px-page-margin">
        <div className="bg-surface-dark-elevated rounded-xl overflow-hidden shadow-md border border-outline-dark grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 p-gutter-xl flex flex-col justify-center gap-gutter-md">
            <span className="font-mono text-mono-sm text-temple-gold uppercase">Visit Us</span>
            <h2 className="font-headline text-headline-md text-on-deep-dark-teal">
              Puri District Headquarters
            </h2>
            <p className="font-body text-body-md text-on-dark-muted">
              {addressAndMap.description}
            </p>
            <div className="pt-gutter-xs flex flex-wrap gap-gutter-sm">
              {addressAndMap.mapEmbedLink && (
                <a
                  href={addressAndMap.mapEmbedLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-temple-gold text-on-temple-gold font-label text-label-lg hover:opacity-90 transition-opacity"
                >
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    directions
                  </span>
                  <span>Open Directions</span>
                </a>
              )}
              <Link
                to="/explore-dojos"
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-2.5 rounded border border-outline-dark text-on-deep-dark-teal font-label text-label-md hover:border-temple-gold hover:text-temple-gold transition-colors"
              >
                <span>Explore District Dojos</span>
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 bg-deep-dark-teal/80 dark:bg-surface-dark/80 min-h-72 relative flex items-center justify-center p-gutter-xl border-t lg:border-t-0 lg:border-l border-outline-dark">
            <div className="text-center flex flex-col items-center gap-gutter-sm">
              <div className="w-16 h-16 rounded-full bg-heritage-red text-on-heritage-red flex items-center justify-center shadow-lg">
                <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
                  location_on
                </span>
              </div>
              <span className="font-headline text-title-lg text-on-deep-dark-teal">
                {addressAndMap.district}, {addressAndMap.state} {addressAndMap.postalCode}
              </span>
              <span className="font-mono text-mono-sm text-on-dark-muted">
                {addressAndMap.coordinatesLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
