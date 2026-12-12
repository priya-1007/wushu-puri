import PageHeroWave from '../../../components/common/PageHeroWave';

/**
 * About Us Hero section with team photography and curved Temple-Gold transition.
 */
export default function AboutHeroSection({ profile }) {
  return (
    <section className="relative bg-gradient-to-br from-surface-dark via-deep-dark-teal to-ocean-teal dark:from-surface-dark dark:via-surface-dark-elevated dark:to-deep-dark-teal text-on-deep-dark-teal overflow-hidden transition-colors duration-state-change">
      <div className="absolute inset-0">
        <img
          src={profile.heroImage}
          alt={profile.heroImageAlt}
          className="w-full h-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-dark-teal via-deep-dark-teal/85 to-deep-dark-teal/30 dark:from-surface-dark dark:via-surface-dark/85 dark:to-surface-dark/30" />
      </div>

      <div className="relative max-w-7xl mx-auto px-page-margin pt-20 pb-20">
        <div className="max-w-2xl flex flex-col gap-gutter-md">
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-deep-dark-teal uppercase text-balance">
            {profile.pageHeadingPrimary}{' '}
            <span className="text-temple-gold">{profile.pageHeadingAccent}</span>
          </h1>
          <p className="font-body text-body-lg text-on-dark-muted max-w-prose text-pretty">
            {profile.heroSubtitle}
          </p>
        </div>
      </div>

      <PageHeroWave fillClass="fill-surface dark:fill-surface-dark" />
    </section>
  );
}
