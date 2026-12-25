import { useRef } from 'react';
import HeroAtmosphere from './HeroAtmosphere';
import PageHeroWave from './PageHeroWave';
import SiteImage from './SiteImage';

const OVERLAY_PRESETS = {
  soft: {
    photo: 'w-full h-full object-cover object-center opacity-75 hero-ken-burns',
    primary:
      'bg-gradient-to-r from-deep-dark-teal via-deep-dark-teal/80 to-deep-dark-teal/15 dark:from-surface-dark dark:via-surface-dark/80 dark:to-surface-dark/15',
    secondary: 'bg-gradient-to-t from-deep-dark-teal/65 via-transparent to-ocean-teal/20',
  },
  medium: {
    photo: 'w-full h-full object-cover object-center opacity-50 hero-ken-burns',
    primary:
      'bg-gradient-to-r from-deep-dark-teal via-deep-dark-teal/85 to-deep-dark-teal/30 dark:from-surface-dark dark:via-surface-dark/85 dark:to-surface-dark/30',
    secondary: 'bg-gradient-to-t from-deep-dark-teal/65 via-transparent to-ocean-teal/20',
  },
  faq: {
    photo: 'w-full h-full object-cover opacity-65 hero-ken-burns',
    primary:
      'bg-gradient-to-r from-deep-dark-teal via-deep-dark-teal/80 to-deep-dark-teal/20 dark:from-surface-dark dark:via-surface-dark/80 dark:to-surface-dark/20',
    secondary: 'bg-gradient-to-t from-deep-dark-teal/65 via-transparent to-ocean-teal/20',
  },
  achievements: {
    photo: 'w-full h-full object-cover opacity-70 hero-ken-burns',
    primary:
      'bg-gradient-to-r from-deep-dark-teal via-deep-dark-teal/80 to-deep-dark-teal/20 dark:from-surface-dark dark:via-surface-dark/80 dark:to-surface-dark/20',
    secondary: 'bg-gradient-to-t from-deep-dark-teal/65 via-transparent to-ocean-teal/20',
  },
  dojos: {
    photo: 'w-full h-full object-cover object-center opacity-15 hero-ken-burns',
    primary:
      'bg-gradient-to-r from-deep-dark-teal via-deep-dark-teal/90 to-deep-dark-teal/75 dark:from-surface-dark dark:via-surface-dark/90 dark:to-surface-dark/75',
    secondary: '',
  },
  contact: {
    photo: 'w-full h-full object-cover opacity-35 hero-ken-burns',
    primary:
      'bg-gradient-to-b from-deep-dark-teal/85 via-deep-dark-teal/90 to-deep-dark-teal dark:from-surface-dark/85 dark:via-surface-dark/90 dark:to-surface-dark',
    secondary: '',
  },
};

/**
 * Shared sub-page Hero banner consuming the standardized PageHero config shape.
 */
export default function PageHero({
  config = {},
  overlay = 'soft',
  decorativeBackdrop = false,
  atmosphereVariant,
  sectionClassName = 'bg-gradient-to-br from-surface-dark via-deep-dark-teal to-ocean-teal dark:from-surface-dark dark:via-surface-dark-elevated dark:to-deep-dark-teal',
  containerClassName = 'pt-20 pb-20',
  headerColumnClassName = 'max-w-2xl',
  accentBlock = false,
  showAccentBar = false,
  headerActions = null,
  aside = null,
  children = null,
  showWave = true,
  waveFillClass,
}) {
  const heroRef = useRef(null);
  const preset = OVERLAY_PRESETS[overlay] || OVERLAY_PRESETS.soft;

  return (
    <section
      ref={heroRef}
      className={`relative ${sectionClassName} text-on-deep-dark-teal overflow-hidden transition-colors duration-state-change`}
    >
      <div
        className={`absolute inset-0 ${decorativeBackdrop ? 'pointer-events-none ' : ''}hero-photo-parallax`}
      >
        <SiteImage
          imagePath={config.heroImage}
          alt={decorativeBackdrop ? '' : config.heroImageAlt}
          aria-hidden={decorativeBackdrop ? 'true' : undefined}
          className={preset.photo}
          priority
        />
        <div className={`absolute inset-0 ${preset.primary}`} />
        {preset.secondary ? <div className={`absolute inset-0 ${preset.secondary}`} /> : null}
      </div>

      <HeroAtmosphere sectionRef={heroRef} variant={atmosphereVariant} />

      <div className={`relative z-10 max-w-7xl mx-auto px-page-margin ${containerClassName}`}>
        <div className={`${headerColumnClassName} flex flex-col gap-gutter-md`}>
          <h1 className="hero-enter hero-title-depth font-display text-display-xl-mobile md:text-display-xl text-on-deep-dark-teal uppercase text-balance">
            {config.headingPrimary}{' '}
            <span className={`text-temple-gold hero-gold-gleam${accentBlock ? ' block mt-1' : ''}`}>
              {config.headingAccent}
            </span>
          </h1>
          {showAccentBar ? (
            <div className="hero-bar-draw w-28 h-1 rounded-full bg-gradient-to-r from-temple-gold to-heritage-red" />
          ) : null}
          <p className="hero-enter-delay-1 font-body text-body-lg text-on-dark-muted max-w-prose text-pretty">
            {config.subtitle}
          </p>
          {headerActions}
        </div>
        {aside}
        {children}
      </div>

      {showWave ? <PageHeroWave fillClass={waveFillClass} /> : null}
    </section>
  );
}
