import { getPartnersAndSponsors } from '../../../services/homeService';
import { getImageUrl } from '../../../services/mediaService';

/**
 * Section 07: Our Sponsors & Partners affiliation strip.
 */
export default function SponsorsSection() {
  const sponsors = getPartnersAndSponsors();

  return (
    <section className="bg-surface dark:bg-surface-dark-elevated py-14 border-y border-outline dark:border-outline-dark transition-colors duration-state-change">
      <div className="max-w-7xl mx-auto px-page-margin">
        <div className="text-center mb-gutter-lg flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-md text-on-surface dark:text-on-dark">
            {sponsors.sectionHeading}
          </h2>
        </div>

        <div className="bg-surface rounded-xl px-gutter-lg py-gutter-sm border border-outline dark:border-outline-dark shadow-sm flex items-center justify-center overflow-hidden">
          <img
            src={getImageUrl(sponsors.stripImage)}
            alt={sponsors.stripAlt}
            className="w-full max-w-5xl h-auto object-contain cine-sponsor-logo"
            style={{ clipPath: 'inset(6px 28px 18px 6px)' }}
          />
        </div>
      </div>
    </section>
  );
}
