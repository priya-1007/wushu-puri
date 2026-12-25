import { useRef } from 'react';
import HeroAtmosphere from '../../../components/common/HeroAtmosphere';
import PageHeroWave from '../../../components/common/PageHeroWave';
import MedalStatsSummary from './MedalStatsSummary';
import SiteImage from '../../../components/common/SiteImage';

/**
 * Celebratory Podium Hero with live auto-calculated Medal Statistics summary.
 */
export default function AchievementsHeroSection({ config, stats }) {
  const heroRef = useRef(null);

  return (
    <section
      ref={heroRef}
      className="relative bg-gradient-to-br from-surface-dark via-deep-dark-teal to-ocean-teal dark:from-surface-dark dark:via-surface-dark-elevated dark:to-deep-dark-teal text-on-deep-dark-teal overflow-hidden transition-colors duration-state-change"
    >
      <div className="absolute inset-0 hero-photo-parallax">
        <SiteImage
          imagePath={config.heroImage}
          alt={config.heroImageAlt}
          className="w-full h-full object-cover opacity-70 hero-ken-burns"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-dark-teal via-deep-dark-teal/80 to-deep-dark-teal/20 dark:from-surface-dark dark:via-surface-dark/80 dark:to-surface-dark/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-dark-teal/65 via-transparent to-ocean-teal/20" />
      </div>

      <HeroAtmosphere sectionRef={heroRef} variant="split" />

      <div className="relative z-10 max-w-7xl mx-auto px-page-margin pt-20 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <h1 className="hero-enter hero-title-depth font-display text-display-xl-mobile md:text-display-xl text-on-deep-dark-teal uppercase text-balance">
            {config.headingPrimary}{' '}
            <span className="text-temple-gold hero-gold-gleam">{config.headingAccent}</span>
          </h1>
          <p className="hero-enter-delay-1 font-body text-body-lg text-on-dark-muted max-w-prose text-pretty">
            {config.subtitle}
          </p>
        </div>

        <div className="lg:col-span-5 hero-enter-delay-2">
          <MedalStatsSummary stats={stats} />
        </div>
      </div>

      <PageHeroWave fillClass="fill-surface dark:fill-surface-dark" />
    </section>
  );
}
