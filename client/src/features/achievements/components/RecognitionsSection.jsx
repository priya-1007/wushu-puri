import { getImageUrl } from '../../../services/mediaService';
/**
 * Official Recognitions & Affiliations (#recognitions) matching Stitch layout.
 */
export default function RecognitionsSection({ config, recognitions = [], onSelectRecognition }) {
  const leadRecognition = recognitions[0];

  return (
    <section
      id="recognitions"
      className="bg-surface dark:bg-surface-dark py-section border-t border-outline dark:border-outline-dark transition-colors duration-state-change"
    >
      <div className="max-w-7xl mx-auto px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg text-on-surface dark:text-on-dark text-balance">
              {config.heading}
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant dark:text-on-dark-muted text-pretty">
              {config.description}
            </p>

            {leadRecognition && (
              <button
                type="button"
                onClick={() => onSelectRecognition?.(leadRecognition)}
                aria-label="Inspect affiliation certificates"
                className="group cine-frame cine-sweep cine-gold-border rounded-xl shadow-md border border-outline dark:border-outline-dark mt-gutter-xs hover:border-temple-gold transition-colors block w-full text-left focus:outline-none focus:ring-2 focus:ring-temple-gold"
              >
                <img
                  src={getImageUrl(config.overviewImage)}
                  alt={config.overviewAlt}
                  className="w-full h-64 object-cover"
                />
              </button>
            )}
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg items-stretch">
            {recognitions.map((rec) => {
              const isDark = Boolean(rec.darkCard);
              return (
                <button
                  key={rec.id}
                  type="button"
                  onClick={() => onSelectRecognition?.(rec)}
                  data-reveal-item
                  className={`motion-card rounded-xl p-gutter-lg border flex flex-col justify-between gap-gutter-sm h-full text-left hover:border-temple-gold focus:outline-none focus:ring-2 focus:ring-temple-gold ${
                    isDark
                      ? 'bg-deep-dark-teal dark:bg-surface-dark-elevated text-on-deep-dark-teal border-outline-dark'
                      : 'bg-sand-ivory dark:bg-surface-dark-elevated text-on-surface dark:text-on-dark border-outline dark:border-outline-dark'
                  }`}
                >
                  <div className="flex flex-col gap-gutter-xs">
                    <span
                      className={`material-symbols-outlined text-headline-md ${
                        rec.iconColor || 'text-temple-gold'
                      }`}
                      aria-hidden="true"
                    >
                      {rec.icon || 'verified'}
                    </span>
                    <h3
                      className={`font-headline text-title-md ${
                        isDark ? 'text-on-deep-dark-teal' : 'text-on-surface dark:text-on-dark'
                      }`}
                    >
                      {rec.recognitionAffiliationName}
                    </h3>
                    <p
                      className={`font-body text-body-md text-balance ${
                        isDark
                          ? 'text-on-dark-muted'
                          : 'text-on-surface-variant dark:text-on-dark-muted'
                      }`}
                    >
                      {rec.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-gutter-sm w-full pt-1">
                    <span
                      className={`font-mono text-mono-sm uppercase ${
                        isDark ? 'text-temple-gold' : 'text-ocean-teal dark:text-temple-gold'
                      }`}
                    >
                      {rec.eyebrow || rec.recognitionType}
                    </span>
                    <span
                      className={`font-label text-label-md shrink-0 ${
                        isDark ? 'text-temple-gold' : 'text-heritage-red dark:text-temple-gold'
                      }`}
                    >
                      View Certs →
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
