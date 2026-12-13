import SectionHeading from '../../../components/common/SectionHeading';

/**
 * Chronological association history & milestones showcase.
 */
export default function HistoryMilestonesSection({ milestones }) {
  return (
    <section className="bg-deep-dark-teal dark:bg-surface-dark text-on-deep-dark-teal py-section transition-colors duration-state-change">
      <div className="max-w-7xl mx-auto px-page-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <SectionHeading dark eyebrow="Our Journey" title="History & Milestones" />
          <p className="font-body text-body-md text-on-dark-muted max-w-md">
            From a single training mat in Puri town to an organized district-wide martial arts
            movement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {milestones.map((item) => (
            <div
              key={item.id}
              data-reveal-item
              className="motion-card bg-surface-dark-elevated rounded-xl p-gutter-lg border border-outline-dark hover:border-temple-gold flex flex-col gap-gutter-sm h-full"
            >
              <span className="font-mono text-mono-sm text-temple-gold tabular-nums">
                {item.milestoneYear}
              </span>
              <h3 className="font-headline text-title-lg text-on-deep-dark-teal">
                {item.historyMilestone}
              </h3>
              <p className="font-body text-body-md text-on-dark-muted">
                {item.milestoneDescription}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
