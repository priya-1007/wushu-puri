import { getPartnersAndSponsors } from '../../../services/homeService';
import { getImageUrl } from '../../../services/mediaService';

const isSafeExternalUrl = (url) =>
  typeof url === 'string' && (/^https?:\/\//i.test(url.trim()) || url.trim().startsWith('/'));

/**
 * Computes balanced desktop column count (max 7 per row) so adding or hiding
 * partners never leaves a lonely single-card orphan row.
 */
function getBalancedDesktopCols(count) {
  if (count <= 1) return 1;
  if (count <= 7) return count;
  const rows = Math.ceil(count / 7);
  return Math.ceil(count / rows);
}

const LG_BASIS_CLASS = {
  1: 'lg:w-[220px]',
  2: 'lg:w-[210px]',
  3: 'lg:w-[205px]',
  4: 'lg:w-[calc(25%_-_9px)] lg:max-w-[220px]',
  5: 'lg:w-[calc(20%_-_10px)] lg:max-w-[210px]',
  6: 'lg:w-[calc(16.666%_-_10px)]',
  7: 'lg:w-[calc(14.285%_-_11px)]',
};

/**
 * Section 07: Our Sponsors & Partners CMS-managed partner and affiliation cards.
 */
export default function SponsorsSection() {
  const sponsors = getPartnersAndSponsors();
  const visibleItems = sponsors.items || [];

  if (visibleItems.length === 0) return null;

  const desktopCols = getBalancedDesktopCols(visibleItems.length);
  const desktopWidthClass = LG_BASIS_CLASS[desktopCols] || LG_BASIS_CLASS[7];

  return (
    <section className="bg-surface dark:bg-surface-dark-elevated py-10 border-y border-outline dark:border-outline-dark transition-colors duration-state-change">
      <div className="max-w-7xl mx-auto px-page-margin space-y-5">
        <div className="text-center">
          <h2 className="font-headline text-headline-md text-on-surface dark:text-on-dark">
            {sponsors.sectionHeading}
          </h2>
        </div>

        <div className="rounded-2xl border border-outline/80 dark:border-outline-dark bg-sand-ivory/40 dark:bg-surface-dark/60 p-3 sm:p-4">
          <div className="flex flex-wrap justify-center items-stretch gap-3">
            {visibleItems.map((partner) => {
              const name = partner.partnerSponsorName || partner.partnerName;
              const safeUrl = isSafeExternalUrl(partner.websiteLink || partner.websiteUrl)
                ? (partner.websiteLink || partner.websiteUrl).trim()
                : '';

              const cardInner = (
                <div className="h-full rounded-xl border border-outline/80 dark:border-outline-dark bg-white px-3 py-3 shadow-xs hover:border-temple-gold hover:shadow-md transition-all flex flex-col items-center justify-between text-center gap-2">
                  {partner.logoImage ? (
                    <div className="w-full h-16 sm:h-20 flex items-center justify-center px-1">
                      <img
                        src={getImageUrl(partner.logoImage)}
                        alt={partner.logoAlt || name}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="w-12 h-12 my-3 rounded-lg bg-deep-dark-teal text-temple-gold flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-xl" aria-hidden="true">
                        handshake
                      </span>
                    </div>
                  )}
                  <div className="w-full pt-2 border-t border-outline/30">
                    <h3 className="font-headline text-[11px] sm:text-xs font-semibold text-charcoal leading-tight">
                      {name}
                    </h3>
                  </div>
                </div>
              );

              const cardSizeClass = `w-[calc(50%_-_6px)] sm:w-[calc(25%_-_9px)] ${desktopWidthClass}`;

              if (safeUrl) {
                const isExternal = /^https?:\/\//i.test(safeUrl);
                return (
                  <a
                    key={partner.id}
                    href={safeUrl}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className={`block ${cardSizeClass}`}
                  >
                    {cardInner}
                  </a>
                );
              }

              return (
                <div key={partner.id} className={cardSizeClass}>
                  {cardInner}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
