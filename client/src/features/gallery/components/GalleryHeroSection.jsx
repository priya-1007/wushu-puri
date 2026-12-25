import { useEffect, useRef, useState } from 'react';
import HeroAtmosphere from '../../../components/common/HeroAtmosphere';
import PageHeroWave from '../../../components/common/PageHeroWave';
import SiteImage from '../../../components/common/SiteImage';

/**
 * Gallery hero section with dual animated preview photo frames and wave transition.
 */
export default function GalleryHeroSection({ hero }) {
  const heroRef = useRef(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const slideCount = hero.sliderOne?.length || 1;

  useEffect(() => {
    if (slideCount <= 1) return undefined;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slideCount);
    }, 3600);
    return () => clearInterval(timer);
  }, [slideCount]);

  return (
    <section
      ref={heroRef}
      className="relative bg-gradient-to-br from-deep-dark-teal via-ocean-teal to-deep-dark-teal dark:from-surface-dark dark:via-surface-dark-elevated dark:to-deep-dark-teal text-on-deep-dark-teal overflow-hidden transition-colors duration-state-change"
    >
      <div className="absolute inset-0 hero-photo-parallax">
        <SiteImage
          imagePath={hero.backgroundImage}
          alt={hero.backgroundAlt}
          className="w-full h-full object-cover opacity-55 hero-ken-burns"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-dark-teal via-deep-dark-teal/85 to-ocean-teal/35 dark:from-surface-dark dark:via-surface-dark/85 dark:to-surface-dark/35" />
        <div className="absolute inset-0 bg-gradient-to-tr from-deep-dark-teal/90 via-transparent to-temple-gold/20 dark:from-surface-dark/90" />
      </div>

      <HeroAtmosphere sectionRef={heroRef} variant="split" />

      <div className="relative z-10 max-w-7xl mx-auto px-page-margin pt-20 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <h1 className="hero-enter hero-title-depth font-display text-display-xl-mobile md:text-display-xl text-on-deep-dark-teal uppercase text-balance">
            {hero.headingPrimary}{' '}
            <span className="text-temple-gold hero-gold-gleam">{hero.headingAccent}</span>
          </h1>

          <div className="hero-bar-draw w-28 h-1 rounded-full bg-gradient-to-r from-temple-gold to-heritage-red" />

          <p className="hero-enter-delay-1 font-body text-body-lg text-on-dark-muted max-w-prose text-pretty">
            {hero.subtitle}
          </p>

          <div className="hero-enter-delay-2 flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href="#photo-collection"
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded bg-temple-gold text-on-temple-gold font-label text-label-lg hover:opacity-95 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] transition-all"
            >
              <span>Explore Photos</span>
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                arrow_downward
              </span>
            </a>
            <a
              href="#video-highlights"
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded bg-surface-dark-elevated/90 border border-outline-dark text-on-deep-dark-teal font-label text-label-lg hover:border-temple-gold hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] transition-all"
            >
              <span
                className="material-symbols-outlined text-temple-gold text-body-lg"
                aria-hidden="true"
              >
                play_circle
              </span>
              <span>Video Highlights</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 hidden lg:grid grid-cols-2 gap-gutter-md items-center hero-enter-delay-2">
          <div className="p-1 rounded-xl bg-gradient-to-br from-temple-gold via-ocean-teal to-heritage-red shadow-2xl cine-gold-border">
            <div className="relative rounded-lg overflow-hidden h-56 bg-deep-dark-teal cine-sweep cine-sweep-auto">
              {(hero.sliderOne || []).map((img, idx) => (
                <SiteImage
                  key={img.src || img.alt || idx}
                  imagePath={img.src}
                  alt={img.alt}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                    idx === slideIndex ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="p-1 rounded-xl bg-gradient-to-tr from-ocean-teal via-temple-gold to-deep-dark-teal shadow-lg translate-y-6 cine-gold-border">
            <div className="relative rounded-lg overflow-hidden h-56 bg-deep-dark-teal cine-sweep cine-sweep-auto">
              {(hero.sliderTwo || []).map((img, idx) => (
                <SiteImage
                  key={img.src || img.alt || idx}
                  imagePath={img.src}
                  alt={img.alt}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                    idx === slideIndex ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <PageHeroWave />
    </section>
  );
}
