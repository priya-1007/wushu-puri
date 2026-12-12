import Button from '../../../components/common/Button';

/**
 * Comprehensive Association Profile with key stats and overlapping training photography.
 */
export default function AssociationProfileSection({ profile }) {
  return (
    <section className="bg-surface dark:bg-surface-dark pt-4 pb-section transition-colors duration-state-change">
      <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            {profile.associationLogo ? (
              <div className="w-10 h-10 rounded-full overflow-hidden border border-temple-gold bg-deep-dark-teal shrink-0">
                <img
                  src={profile.associationLogo}
                  alt={profile.officialAssociationName}
                  className="w-full h-full object-cover scale-[1.45]"
                />
              </div>
            ) : null}
            <span className="font-mono text-mono-sm text-heritage-red dark:text-temple-gold uppercase tracking-widest">
              {profile.profileEyebrow}
            </span>
          </div>

          <h2 className="font-headline text-headline-lg text-on-surface dark:text-on-dark text-balance">
            {profile.profileHeading}
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant dark:text-on-dark-muted text-pretty">
            {profile.associationIntroduction}
          </p>
          <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted text-pretty">
            {profile.foundationHistoryNarrative}
          </p>

          <div className="grid grid-cols-3 gap-gutter-md pt-gutter-xs">
            {profile.profileStats.map((stat) => (
              <div
                key={stat.label}
                className="bg-sand-ivory dark:bg-surface-dark-elevated rounded-xl p-gutter-md border border-outline dark:border-outline-dark"
              >
                <span className={`font-display text-title-lg tabular-nums block ${stat.accent}`}>
                  {stat.value}
                </span>
                <span className="font-label text-label-md text-on-surface-variant dark:text-on-dark-muted uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-gutter-xs">
            <Button href="#hierarchy" variant="primaryLg" icon="arrow_forward">
              Meet Association Members
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-12 gap-gutter-md items-start">
          <div className="col-span-7 rounded-xl overflow-hidden shadow-md border border-outline dark:border-outline-dark">
            <img
              src={profile.profileImages.primary}
              alt={profile.profileImages.primaryAlt}
              className="w-full h-96 object-cover"
            />
          </div>
          <div className="col-span-5 flex flex-col gap-gutter-md">
            <div className="rounded-xl overflow-hidden shadow-md border border-outline dark:border-outline-dark">
              <img
                src={profile.profileImages.secondary}
                alt={profile.profileImages.secondaryAlt}
                className="w-full h-52 object-cover"
              />
            </div>
            <div className="rounded-xl bg-deep-dark-teal dark:bg-surface-dark-elevated text-on-deep-dark-teal border border-outline-dark p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-temple-gold uppercase">
                Taolu &amp; Sanda
              </span>
              <span className="font-headline text-title-md text-on-deep-dark-teal">
                All Age Divisions
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
