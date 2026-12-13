/**
 * Reusable accessible pill filter bar for categories, localities, or age groups.
 */
export default function FilterPills({
  options = [],
  value,
  onChange,
  ariaLabel = 'Filter options',
  size = 'md',
  className = '',
}) {
  const sizeClass =
    size === 'sm' ? 'px-gutter-md py-1.5 text-label-md' : 'px-gutter-md py-2 text-label-lg';

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`flex flex-wrap items-center gap-gutter-sm ${className}`.trim()}
    >
      {options.map((option) => {
        const optionValue = typeof option === 'string' ? option : option.value;
        const optionLabel = typeof option === 'string' ? option : option.label;
        const isActive = value === optionValue;

        return (
          <button
            key={optionValue}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange?.(optionValue)}
            className={`${sizeClass} rounded-full font-label transition-all duration-state-change border hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-temple-gold ${
              isActive
                ? 'bg-deep-dark-teal dark:bg-temple-gold text-on-deep-dark-teal dark:text-on-temple-gold border-deep-dark-teal dark:border-temple-gold shadow-sm'
                : 'bg-surface dark:bg-surface-dark-elevated text-on-surface-variant dark:text-on-dark-muted border-outline dark:border-outline-dark hover:border-deep-dark-teal dark:hover:border-temple-gold'
            }`}
          >
            {optionLabel}
          </button>
        );
      })}
    </div>
  );
}
