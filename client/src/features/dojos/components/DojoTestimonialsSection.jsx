import FilterPills from '../../../components/common/FilterPills';
import SectionHeading from '../../../components/common/SectionHeading';

/**
 * Section 03: Dojo-Specific Testimonials filterable by locality/dojo.
 */
export default function DojoTestimonialsSection({
  testimonials,
  localityOptions,
  selectedLocality,
  onSelectLocality,
}) {
  const pillOptions = localityOptions.map((opt) =>
    opt.value === 'all' ? { value: 'all', label: 'All Dojos' } : opt,
  );

  return (
    <section
      id="dojo-testimonials"
      className="bg-sand-ivory dark:bg-surface-dark py-section border-b border-outline dark:border-outline-dark transition-colors duration-state-change"
    >
      <div className="max-w-7xl mx-auto px-page-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <SectionHeading
            eyebrow="From Each Centre"
            title="Dojo-Specific Testimonials"
            subtitle="Hear from athletes and parents training at each Puri district dojo."
            className="max-w-xl"
          />

          <FilterPills
            options={pillOptions}
            value={selectedLocality}
            onChange={onSelectLocality}
            ariaLabel="Filter testimonials by dojo"
            size="sm"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="motion-card bg-surface dark:bg-surface-dark-elevated rounded-xl p-gutter-lg border border-outline dark:border-outline-dark hover:border-temple-gold shadow-sm flex flex-col justify-between gap-gutter-md h-full"
            >
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm text-ocean-teal dark:text-temple-gold uppercase">
                  {item.dojoName}
                </span>
                <p className="font-body text-body-md text-on-surface dark:text-on-dark text-pretty">
                  {item.testimonialText}
                </p>
              </div>
              <div className="pt-gutter-sm border-t border-outline dark:border-outline-dark">
                <p className="font-headline text-title-md text-on-surface dark:text-on-dark">
                  {item.personDisplayName}
                </p>
                <span className="font-body text-body-sm text-on-surface-variant dark:text-on-dark-muted">
                  {item.contextLine || item.role}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
