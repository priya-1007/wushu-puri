import { useRef } from 'react';
import HeroAtmosphere from '../../../components/common/HeroAtmosphere';
import PageHeroWave from '../../../components/common/PageHeroWave';
import SiteImage from '../../../components/common/SiteImage';

/**
 * About Us Hero section with team photography and curved Temple-Gold transition.
 */
export default function AboutHeroSection({ profile }) {
  const heroRef = useRef(null);

  return (
    <section
      ref={heroRef}
      className="relative bg-gradient-to-br from-surface-dark via-deep-dark-teal to-ocean-teal dark:from-surface-dark dark:via-surface-dark-elevated dark:to-deep-dark-teal text-on-deep-dark-teal overflow-hidden transition-colors duration-state-change"
    >
      <div className="absolute inset-0 hero-photo-parallax">
        <SiteImage
          imagePath={profile.heroImage}
          alt={profile.heroImageAlt}
          className="w-full h-full object-cover object-center opacity-75 hero-ken-burns"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-dark-teal via-deep-dark-teal/80 to-deep-dark-teal/15 dark:from-surface-dark dark:via-surface-dark/80 dark:to-surface-dark/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-dark-teal/65 via-transparent to-ocean-teal/20" />
      </div>

      <HeroAtmosphere sectionRef={heroRef} />

      <div className="relative z-10 max-w-7xl mx-auto px-page-margin pt-20 pb-20">
        <div className="max-w-2xl flex flex-col gap-gutter-md">
          <h1 className="hero-enter hero-title-depth font-display text-display-xl-mobile md:text-display-xl text-on-deep-dark-teal uppercase text-balance">
            {profile.pageHeadingPrimary}{' '}
            <span className="text-temple-gold hero-gold-gleam">{profile.pageHeadingAccent}</span>
          </h1>
          <p className="hero-enter-delay-1 font-body text-body-lg text-on-dark-muted max-w-prose text-pretty">
            {profile.heroSubtitle}
          </p>
        </div>
      </div>

      <PageHeroWave fillClass="fill-surface dark:fill-surface-dark" />
    </section>
  );
}
