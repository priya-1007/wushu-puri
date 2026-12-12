import Button from '../../../components/common/Button';
import PageHeroWave from '../../../components/common/PageHeroWave';

/**
 * Explore Dojos Hero banner with featured hall visual and curved Temple-Gold wave.
 */
export default function DojosHeroSection({ config }) {
  return (
    <section className="relative bg-gradient-to-br from-deep-dark-teal via-surface-dark to-deep-dark-teal dark:from-surface-dark dark:via-surface-dark-elevated dark:to-deep-dark-teal text-on-deep-dark-teal overflow-hidden transition-colors duration-state-change">
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={config.heroImage}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-dark-teal via-deep-dark-teal/90 to-deep-dark-teal/75 dark:from-surface-dark dark:via-surface-dark/90 dark:to-surface-dark/75" />
      </div>

      <div className="relative max-w-7xl mx-auto px-page-margin pt-20 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-deep-dark-teal uppercase text-balance">
            EXPLORE OUR DOJOS.{' '}
            <span className="text-temple-gold block mt-1">TRAIN ACROSS PURI.</span>
          </h1>

          <div className="w-28 h-1 rounded-full bg-gradient-to-r from-temple-gold to-heritage-red" />

          <p className="font-body text-body-lg text-on-dark-muted max-w-prose text-pretty">
            Discover Wushu Association of Odisha-affiliated training centres across Puri Sadar, Konark, Pipili, and Nimapada—built for disciplined Taolu forms and Sanda combat conditioning.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <Button href="#dojo-directory" variant="primaryLg" icon="arrow_downward">
              Browse Centres
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="p-1 rounded-2xl bg-gradient-to-br from-temple-gold via-ocean-teal to-heritage-red shadow-lg">
            <div className="relative rounded-xl overflow-hidden bg-deep-dark-teal">
              <img
                src={config.heroImage}
                alt={config.heroImageAlt}
                className="w-full h-80 lg:h-[420px] object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>

      <PageHeroWave fillClass="fill-sand-ivory dark:fill-surface-dark" />
    </section>
  );
}
