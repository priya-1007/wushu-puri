import { useRef } from 'react';
import Button from '../../../components/common/Button';
import HeroAtmosphere from '../../../components/common/HeroAtmosphere';
import PageHeroWave from '../../../components/common/PageHeroWave';
import SiteImage from '../../../components/common/SiteImage';

/**
 * Explore Dojos Hero banner with featured hall visual and curved Temple-Gold wave.
 */
export default function DojosHeroSection({ config }) {
  const heroRef = useRef(null);

  return (
    <section
      ref={heroRef}
      className="relative bg-gradient-to-br from-deep-dark-teal via-surface-dark to-deep-dark-teal dark:from-surface-dark dark:via-surface-dark-elevated dark:to-deep-dark-teal text-on-deep-dark-teal overflow-hidden transition-colors duration-state-change"
    >
      <div className="absolute inset-0 pointer-events-none hero-photo-parallax">
        <SiteImage
          imagePath={config.heroImage}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-15 hero-ken-burns"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-dark-teal via-deep-dark-teal/90 to-deep-dark-teal/75 dark:from-surface-dark dark:via-surface-dark/90 dark:to-surface-dark/75" />
      </div>

      <HeroAtmosphere sectionRef={heroRef} variant="split" />

      <div className="relative z-10 max-w-7xl mx-auto px-page-margin pt-20 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <h1 className="hero-enter hero-title-depth font-display text-display-xl-mobile md:text-display-xl text-on-deep-dark-teal uppercase text-balance">
            EXPLORE OUR DOJOS.{' '}
            <span className="text-temple-gold hero-gold-gleam block mt-1">TRAIN ACROSS PURI.</span>
          </h1>

          <div className="hero-bar-draw w-28 h-1 rounded-full bg-gradient-to-r from-temple-gold to-heritage-red" />

          <p className="hero-enter-delay-1 font-body text-body-lg text-on-dark-muted max-w-prose text-pretty">
            Discover Wushu Association of Odisha-affiliated training centres across Puri Sadar,
            Konark, Pipili, and Nimapada—built for disciplined Taolu forms and Sanda combat
            conditioning.
          </p>

          <div className="hero-enter-delay-2 flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <Button href="#dojo-directory" variant="primaryLg" icon="arrow_downward">
              Browse Centres
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6 hero-enter-delay-2">
          <div className="p-1 rounded-2xl bg-gradient-to-br from-temple-gold via-ocean-teal to-heritage-red shadow-2xl cine-gold-border">
            <div className="relative rounded-xl overflow-hidden bg-deep-dark-teal cine-frame cine-sweep cine-sweep-auto group">
              <SiteImage
                imagePath={config.heroImage}
                alt={config.heroImageAlt}
                className="w-full h-80 lg:h-[420px] object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none z-10 absolute inset-0 bg-gradient-to-t from-deep-dark-teal/55 via-transparent to-ocean-teal/15"
              />
            </div>
          </div>
        </div>
      </div>

      <PageHeroWave fillClass="fill-sand-ivory dark:fill-surface-dark" />
    </section>
  );
}
