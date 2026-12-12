import PageHeroWave from '../../../components/common/PageHeroWave';

/**
 * FAQs hero banner with subtle team background and wave divider.
 */
export default function FaqsHeroSection({ hero }) {
  return (
    <section className="relative bg-gradient-to-br from-surface-dark via-deep-dark-teal to-ocean-teal dark:from-surface-dark dark:via-surface-dark-elevated dark:to-deep-dark-teal text-on-deep-dark-teal overflow-hidden transition-colors duration-state-change">
      <div className="absolute inset-0">
        <img
          src={hero.backgroundImage}
          alt={hero.backgroundAlt}
          className="w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-dark-teal via-deep-dark-teal/85 to-deep-dark-teal/40 dark:from-surface-dark dark:via-surface-dark/85 dark:to-surface-dark/40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-page-margin pt-20 pb-20">
        <div className="max-w-2xl flex flex-col gap-gutter-md">
          <span className="font-mono text-mono-sm text-temple-gold uppercase tracking-widest">
            {hero.eyebrow}
          </span>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-deep-dark-teal uppercase text-balance">
            {hero.headingPrimary} <span className="text-temple-gold">{hero.headingAccent}</span>
          </h1>
          <p className="font-body text-body-lg text-on-dark-muted max-w-prose text-pretty">
            {hero.subtitle}
          </p>
        </div>
      </div>

      <PageHeroWave />
    </section>
  );
}
