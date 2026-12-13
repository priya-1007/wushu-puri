import SiteImage from '../../../components/common/SiteImage';
/**
 * Section 02: Training Standards & Facilities feature card.
 */
export default function TrainingStandardsSection({ config }) {
  const standards = [
    'Competition-grade Taolu mats & Sanda lei tai safety gear',
    'Traditional weaponry racks for staff, broadsword & spear',
    'Structured pathway to District & Odisha State selections',
  ];

  return (
    <section className="bg-surface dark:bg-surface-dark-elevated py-section border-y border-outline dark:border-outline-dark transition-colors duration-state-change">
      <div className="max-w-7xl mx-auto px-page-margin">
        <div className="bg-deep-dark-teal text-on-deep-dark-teal rounded-xl overflow-hidden shadow-md grid grid-cols-1 lg:grid-cols-12 items-center border border-transparent dark:border-outline-dark">
          <div className="lg:col-span-5 p-gutter-xl lg:p-12 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg text-on-deep-dark-teal text-balance">
              Built for Championship Readiness
            </h2>
            <p className="font-body text-body-md text-on-dark-muted">
              Every affiliated Puri Wushu dojo maintains standardized safety flooring, regulated
              sparring gear, and WAO-certified coaching.
            </p>
            <ul className="flex flex-col gap-gutter-sm pt-gutter-xs font-body text-body-md text-on-deep-dark-teal">
              {standards.map((text) => (
                <li key={text} className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-temple-gold text-title-md shrink-0"
                    aria-hidden="true"
                  >
                    verified
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7 h-full cine-frame cine-sweep">
            <SiteImage
              imagePath={config.trainingStandardsImage}
              alt={config.trainingStandardsAlt}
              className="w-full h-80 lg:h-[420px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
