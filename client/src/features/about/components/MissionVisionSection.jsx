import SectionHeading from '../../../components/common/SectionHeading';

/**
 * Editorial Z-pattern Mission & Vision showcase.
 */
export default function MissionVisionSection({ mission, vision }) {
  return (
    <section className="bg-sand-ivory dark:bg-surface-dark-elevated py-section border-y border-outline dark:border-outline-dark transition-colors duration-state-change">
      <div className="max-w-7xl mx-auto px-page-margin">
        <SectionHeading eyebrow="Our Purpose" title="Mission & Vision" className="mb-gutter-xl" />

        <div className="flex flex-col gap-12 lg:gap-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-md lg:gap-0">
            <div className="lg:col-start-1 lg:col-end-8 lg:row-start-1 relative h-72 sm:h-80 lg:h-[400px] rounded-2xl overflow-hidden shadow-lg border border-temple-gold/40 bg-deep-dark-teal">
              <img
                src={mission.image}
                alt={mission.imageAlt}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-dark-teal/85 via-deep-dark-teal/20 to-transparent" />
              <div className="absolute bottom-5 left-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-temple-gold" />
                <span className="font-mono text-mono-sm text-on-deep-dark-teal uppercase tracking-wider">
                  {mission.imageCaption}
                </span>
              </div>
            </div>

            <article className="lg:col-start-7 lg:col-end-13 lg:row-start-1 relative z-10 bg-surface dark:bg-surface-dark rounded-2xl p-gutter-xl shadow-xl border border-outline dark:border-outline-dark border-l-4 border-l-temple-gold flex flex-col gap-gutter-md">
              <div className="flex items-start justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-11 h-11 rounded-xl bg-temple-gold text-on-temple-gold flex items-center justify-center shadow-sm shrink-0">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      flag
                    </span>
                  </span>
                  <div>
                    <span className="font-mono text-mono-sm text-ocean-teal dark:text-temple-gold uppercase tracking-widest block">
                      {mission.eyebrow}
                    </span>
                    <h3 className="font-headline text-headline-md text-on-surface dark:text-on-dark">
                      {mission.title}
                    </h3>
                  </div>
                </div>
                <span
                  className="font-display text-display-lg text-temple-gold/25 leading-none select-none hidden sm:block"
                  aria-hidden="true"
                >
                  01
                </span>
              </div>

              <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted text-pretty">
                {mission.statement}
              </p>

              <ul className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-outline dark:border-outline-dark">
                {mission.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-gutter-sm font-body text-body-md text-on-surface dark:text-on-dark"
                  >
                    <span
                      className="material-symbols-outlined text-title-md text-ocean-teal dark:text-temple-gold shrink-0"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-md lg:gap-0">
            <article className="lg:col-start-1 lg:col-end-7 lg:row-start-1 relative z-10 order-2 lg:order-1 bg-deep-dark-teal dark:bg-surface-dark text-on-deep-dark-teal rounded-2xl p-gutter-xl shadow-xl border border-temple-gold/50 border-r-4 border-r-heritage-red flex flex-col gap-gutter-md">
              <div className="flex items-start justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-11 h-11 rounded-xl bg-heritage-red text-on-heritage-red flex items-center justify-center shadow-sm shrink-0">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      visibility
                    </span>
                  </span>
                  <div>
                    <span className="font-mono text-mono-sm text-temple-gold uppercase tracking-widest block">
                      {vision.eyebrow}
                    </span>
                    <h3 className="font-headline text-headline-md text-on-deep-dark-teal">
                      {vision.title}
                    </h3>
                  </div>
                </div>
                <span
                  className="font-display text-display-lg text-temple-gold/25 leading-none select-none hidden sm:block"
                  aria-hidden="true"
                >
                  02
                </span>
              </div>

              <p className="font-body text-body-md text-on-dark-muted text-pretty">
                {vision.statement}
              </p>

              <ul className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-outline-dark">
                {vision.points.map((point) => (
                  <li
                    key={point.text}
                    className="flex items-center gap-gutter-sm font-body text-body-md text-on-deep-dark-teal"
                  >
                    <span
                      className="material-symbols-outlined text-title-md text-temple-gold shrink-0"
                      aria-hidden="true"
                    >
                      {point.icon}
                    </span>
                    <span>{point.text}</span>
                  </li>
                ))}
              </ul>
            </article>

            <div className="lg:col-start-6 lg:col-end-13 lg:row-start-1 relative order-1 lg:order-2 h-72 sm:h-80 lg:h-[400px] rounded-2xl overflow-hidden shadow-lg border border-temple-gold/40 bg-surface-dark">
              <img
                src={vision.image}
                alt={vision.imageAlt}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-dark-teal/85 via-deep-dark-teal/20 to-transparent" />
              <div className="absolute bottom-5 right-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-heritage-red" />
                <span className="font-mono text-mono-sm text-on-deep-dark-teal uppercase tracking-wider">
                  {vision.imageCaption}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
