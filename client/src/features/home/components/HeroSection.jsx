import { useRef } from 'react';
import Button from '../../../components/common/Button';
import HeroAtmosphere from '../../../components/common/HeroAtmosphere';
import { getHomeHero } from '../../../services/homeService';
import SiteImage from '../../../components/common/SiteImage';

const ALIGNMENT_CLASSES = {
  Left: 'lg:col-span-5 text-left items-start',
  Centre: 'lg:col-span-8 lg:col-start-3 text-center items-center',
  Right: 'lg:col-span-5 lg:col-start-8 text-right items-end',
};

/**
 * Full-bleed Homepage Hero section with Temple-Gold curved wave transition.
 */
export default function HeroSection() {
  const heroRef = useRef(null);
  const hero = getHomeHero();
  const alignClass = ALIGNMENT_CLASSES[hero.heroTextAlignment] || ALIGNMENT_CLASSES.Left;

  return (
    <section
      ref={heroRef}
      className="relative bg-gradient-to-br from-surface-dark via-deep-dark-teal to-ocean-teal dark:from-surface-dark dark:via-surface-dark-elevated dark:to-deep-dark-teal text-on-deep-dark-teal overflow-hidden transition-colors duration-state-change"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden flex justify-end hero-photo-parallax">
        <div
          className="relative w-full lg:w-[64%] h-full pb-10 md:pb-14"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.65) 14%, black 28%, black 100%)',
            maskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.65) 14%, black 28%, black 100%)',
          }}
        >
          <SiteImage
            imagePath={hero.heroBackgroundVisual}
            alt={hero.heroBackgroundAlt}
            className="w-full h-full object-cover object-center lg:object-contain lg:object-right hero-ken-burns"
            priority
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-deep-dark-teal/75 via-transparent to-ocean-teal/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_45%,rgba(229,169,76,0.12)_0%,transparent_60%)]"
          />
        </div>
      </div>

      <HeroAtmosphere sectionRef={heroRef} variant="split" />

      <div className="relative z-10 max-w-7xl mx-auto px-page-margin pt-20 pb-14 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center min-h-[480px] lg:min-h-[520px]">
        <div className={`${alignClass} flex flex-col gap-gutter-md`}>
          <h1 className="hero-enter hero-title-depth font-display text-display-xl-mobile md:text-display-xl text-on-deep-dark-teal uppercase text-balance">
            {hero.heroHeadingPrimary}{' '}
            <span className="text-temple-gold hero-gold-gleam block mt-1">
              {hero.heroHeadingAccent}
            </span>
          </h1>

          <div className="hero-bar-draw w-28 h-1 rounded-full bg-gradient-to-r from-temple-gold to-heritage-red" />

          {hero.supportingStatement ? (
            <p className="hero-enter-delay-1 font-body text-body-lg text-on-dark-muted max-w-prose text-pretty">
              {hero.supportingStatement}
            </p>
          ) : null}

          <div className="hero-enter-delay-2 flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <Button to={hero.primaryButtonDestination} variant="primaryLg" icon="arrow_forward">
              {hero.primaryButtonLabel}
            </Button>
            {hero.showSecondaryButton && hero.secondaryButtonLabel ? (
              <Button to={hero.secondaryButtonDestination} variant="secondaryDark">
                {hero.secondaryButtonLabel}
              </Button>
            ) : null}
          </div>
        </div>
      </div>

      <div className="relative z-10 w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-20 md:h-28 block"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 10C360 132 1040 -32 1440 38V120H0V10Z" className="fill-temple-gold" />
          <path
            d="M0 16C360 138 1040 -26 1440 44V120H0V16Z"
            className="fill-sand-ivory dark:fill-surface-dark transition-colors duration-state-change"
          />
        </svg>
      </div>
    </section>
  );
}
