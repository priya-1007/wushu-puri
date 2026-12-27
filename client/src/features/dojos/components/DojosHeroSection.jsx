import Button from '../../../components/common/Button';
import PageHero from '../../../components/common/PageHero';
import SiteImage from '../../../components/common/SiteImage';
import { isSafeExternalUrl } from '../../../services/mediaService';

/**
 * Explore Dojos Hero banner with featured hall visual and curved Temple-Gold wave.
 */
export default function DojosHeroSection({ config }) {
  return (
    <PageHero
      config={config}
      overlay="dojos"
      decorativeBackdrop
      atmosphereVariant="split"
      sectionClassName="bg-gradient-to-br from-deep-dark-teal via-surface-dark to-deep-dark-teal dark:from-surface-dark dark:via-surface-dark-elevated dark:to-deep-dark-teal"
      containerClassName="pt-20 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
      headerColumnClassName="lg:col-span-6"
      accentBlock
      showAccentBar
      headerActions={
        <div className="hero-enter-delay-2 flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
          <Button
            href={
              isSafeExternalUrl(config.heroButtonDestination) ||
              (typeof config.heroButtonDestination === 'string' &&
                config.heroButtonDestination.trim().startsWith('#'))
                ? config.heroButtonDestination.trim()
                : '#dojos-directory'
            }
            variant="primaryLg"
            icon="arrow_downward"
          >
            {config.heroButtonLabel}
          </Button>
        </div>
      }
      aside={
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
      }
      waveFillClass="fill-sand-ivory dark:fill-surface-dark"
    />
  );
}
