import { useRef } from 'react';
import HeroAtmosphere from '../../../components/common/HeroAtmosphere';
import SiteImage from '../../../components/common/SiteImage';

/**
 * Contact hero banner backdrop framing the two-column Contact Details & Enquiry Form grid.
 */
export default function ContactHeroSection({ info, children }) {
  const heroRef = useRef(null);

  return (
    <section
      ref={heroRef}
      className="relative bg-gradient-to-br from-surface-dark via-deep-dark-teal to-ocean-teal dark:from-surface-dark dark:via-surface-dark-elevated dark:to-deep-dark-teal text-on-deep-dark-teal overflow-hidden pb-section transition-colors duration-state-change"
    >
      <div className="absolute inset-0 pointer-events-none hero-photo-parallax">
        <SiteImage
          imagePath={info.heroBackgroundImage}
          alt={info.heroBackgroundAlt}
          className="w-full h-full object-cover opacity-35 hero-ken-burns"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-dark-teal/85 via-deep-dark-teal/90 to-deep-dark-teal dark:from-surface-dark/85 dark:via-surface-dark/90 dark:to-surface-dark" />
      </div>

      <HeroAtmosphere sectionRef={heroRef} />

      <div className="relative z-10 max-w-7xl mx-auto px-page-margin pt-16">
        <div className="max-w-2xl flex flex-col gap-gutter-md mb-gutter-xl">
          <h1 className="hero-enter hero-title-depth font-display text-display-xl-mobile md:text-display-xl text-on-deep-dark-teal uppercase text-balance">
            {info.headingPrimary}{' '}
            <span className="text-temple-gold hero-gold-gleam">{info.headingAccent}</span>
          </h1>
          <p className="hero-enter-delay-1 font-body text-body-lg text-on-dark-muted max-w-prose text-pretty">
            {info.contactIntroduction}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">{children}</div>
      </div>
    </section>
  );
}
