import { getImageUrl } from '../../../services/mediaService';
/**
 * Athlete & Student Spotlights cards highlighting verified Puri district champions.
 */
export default function AthleteSpotlightsSection({ config, spotlights = [] }) {
  if (!spotlights.length) return null;

  return (
    <section
      id="spotlights"
      className="bg-surface dark:bg-surface-dark py-section border-t border-outline dark:border-outline-dark transition-colors duration-state-change"
    >
      <div className="max-w-7xl mx-auto px-page-margin">
        <div className="max-w-2xl mb-gutter-xl">
          <h2 className="font-headline text-headline-lg text-on-surface dark:text-on-dark">
            {config.sectionHeading}
          </h2>
          <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted mt-1 text-balance">
            {config.sectionIntroduction}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
          {spotlights.map((spot) => {
            const isDark = Boolean(spot.darkCard);
            return (
              <article
                key={spot.id}
                className={`group motion-card rounded-xl overflow-hidden shadow-md border hover:border-temple-gold flex flex-col h-full ${
                  isDark
                    ? 'bg-deep-dark-teal dark:bg-surface-dark-elevated text-on-deep-dark-teal border-outline-dark'
                    : 'bg-sand-ivory dark:bg-surface-dark-elevated text-on-surface dark:text-on-dark border-outline dark:border-outline-dark'
                }`}
              >
                <div className="cine-frame cine-sweep">
                  <img
                    src={getImageUrl(spot.profilePhotograph)}
                    alt={`${spot.spotlightDisplayName} — ${spot.disciplineEvent}`}
                    className="w-full h-64 object-cover"
                  />
                </div>

                <div className="p-gutter-lg flex flex-col justify-between gap-gutter-sm flex-1">
                  <div className="flex flex-col gap-gutter-xs">
                    <span
                      className={`font-mono text-mono-sm uppercase ${
                        isDark ? 'text-temple-gold' : 'text-heritage-red dark:text-temple-gold'
                      }`}
                    >
                      {spot.disciplineEvent}
                    </span>
                    <h3
                      className={`font-headline text-title-lg ${
                        isDark ? 'text-on-deep-dark-teal' : 'text-on-surface dark:text-on-dark'
                      }`}
                    >
                      {spot.spotlightDisplayName}
                    </h3>
                    <p
                      className={`font-body text-body-md ${
                        isDark
                          ? 'text-on-dark-muted'
                          : 'text-on-surface-variant dark:text-on-dark-muted'
                      }`}
                    >
                      {spot.shortProfileSummary}
                    </p>
                  </div>

                  <span
                    className={`font-mono text-mono-sm pt-gutter-xs ${
                      isDark ? 'text-temple-gold' : 'text-ocean-teal dark:text-temple-gold'
                    }`}
                  >
                    {spot.achievementHighlightBadge}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
