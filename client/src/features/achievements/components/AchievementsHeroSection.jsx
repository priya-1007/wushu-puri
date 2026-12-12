import PageHeroWave from '../../../components/common/PageHeroWave';
import MedalStatsSummary from './MedalStatsSummary';

/**
 * Celebratory Podium Hero with live auto-calculated Medal Statistics summary.
 */
export default function AchievementsHeroSection({ config, stats }) {
  return (
    <section className="relative bg-gradient-to-br from-surface-dark via-deep-dark-teal to-ocean-teal dark:from-surface-dark dark:via-surface-dark-elevated dark:to-deep-dark-teal text-on-deep-dark-teal overflow-hidden transition-colors duration-state-change">
      <div className="absolute inset-0">
        <img
          src={config.heroImage}
          alt={config.heroImageAlt}
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-dark-teal via-deep-dark-teal/85 to-deep-dark-teal/35 dark:from-surface-dark dark:via-surface-dark/85 dark:to-surface-dark/35" />
      </div>

      <div className="relative max-w-7xl mx-auto px-page-margin pt-20 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-deep-dark-teal uppercase text-balance">
            {config.headingPrimary}{' '}
            <span className="text-temple-gold">{config.headingAccent}</span>
          </h1>
          <p className="font-body text-body-lg text-on-dark-muted max-w-prose text-pretty">
            {config.subtitle}
          </p>
        </div>

        <div className="lg:col-span-5">
          <MedalStatsSummary stats={stats} />
        </div>
      </div>

      <PageHeroWave fillClass="fill-surface dark:fill-surface-dark" />
    </section>
  );
}
