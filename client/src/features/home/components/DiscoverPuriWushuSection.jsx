import Button from '../../../components/common/Button';
import SectionHeading from '../../../components/common/SectionHeading';
import { getDiscoverPuriWushuData } from '../../../services/homeService';
import SiteImage from '../../../components/common/SiteImage';

/**
 * Section 02: About Wushu (Taolu & Sanda) & Discover Puri Wushu 3-card quick navigation grid.
 */
export default function DiscoverPuriWushuSection({
  showAboutWushu = true,
  showQuickNav = true,
} = {}) {
  const data = getDiscoverPuriWushuData();

  return (
    <section className="bg-surface dark:bg-surface-dark-elevated py-section border-y border-outline dark:border-outline-dark transition-colors duration-state-change">
      <div className="max-w-7xl mx-auto px-page-margin">
        {showAboutWushu ? (
          <>
            <SectionHeading
              align="center"
              title={data.sectionHeading}
              subtitle={data.sectionSubtitle}
              className="max-w-3xl mb-gutter-xl"
            />

            <div className="mb-gutter-xl bg-deep-dark-teal dark:bg-surface-dark text-on-deep-dark-teal rounded-2xl p-gutter-xl border border-outline-dark shadow-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-6 flex flex-col gap-gutter-sm">
                <h3 className="font-headline text-headline-md text-on-deep-dark-teal text-balance">
                  {data.cardHeading}
                </h3>
                <p className="font-body text-body-md text-on-dark-muted text-pretty">
                  {data.introductoryText}
                </p>
                {data.wushuImage ? (
                  <div className="cine-frame cine-sweep cine-gold-border rounded-xl border border-outline-dark mt-gutter-xs">
                    <SiteImage
                      imagePath={data.wushuImage}
                      alt="Wushu Taolu and Sanda demonstration"
                      className="w-full h-44 object-cover"
                    />
                  </div>
                ) : null}
                <div className="pt-gutter-xs">
                  <Button to={data.buttonDestination} variant="link" icon="arrow_forward">
                    {data.buttonLabel}
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                {data.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    data-reveal-item
                    className="motion-card bg-surface-dark-elevated rounded-xl p-gutter-lg border border-outline-dark hover:border-temple-gold/60 flex flex-col gap-gutter-xs"
                  >
                    <div className="flex items-center gap-gutter-sm">
                      <span
                        className="material-symbols-outlined text-headline-md text-temple-gold"
                        aria-hidden="true"
                      >
                        {pillar.icon}
                      </span>
                      <h4 className="font-headline text-title-md text-on-deep-dark-teal">
                        {pillar.title}
                      </h4>
                    </div>
                    <p className="font-body text-body-sm text-on-dark-muted">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : null}

        {showQuickNav ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
            {data.quickCards.map((card) => (
              <article
                key={card.id}
                className="group motion-card bg-sand-ivory dark:bg-surface-dark rounded-xl overflow-hidden shadow-md border border-outline dark:border-outline-dark hover:border-temple-gold flex flex-col h-full"
              >
                {card.cardImage ? (
                  <div className="cine-frame cine-sweep">
                    <SiteImage
                      imagePath={card.cardImage}
                      alt={card.alt}
                      className="w-full h-52 object-cover"
                    />
                  </div>
                ) : null}
                <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-headline text-title-lg text-on-surface dark:text-on-dark">
                      {card.cardTitle}
                    </h3>
                    {card.cardDescription ? (
                      <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted">
                        {card.cardDescription}
                      </p>
                    ) : null}
                  </div>
                  <Button
                    to={card.cardDestination}
                    variant="primary"
                    icon="arrow_forward"
                    className="self-start"
                  >
                    {card.ctaLabel}
                  </Button>
                </div>
              </article>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
