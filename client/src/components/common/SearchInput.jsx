/**
 * Reusable search input with leading search icon and optional clear action.
 */
export default function SearchInput({
  id,
  value,
  onChange,
  placeholder = 'Search...',
  ariaLabel = 'Search',
  className = '',
}) {
  return (
    <div className={`relative w-full ${className}`.trim()}>
      <span
        className="material-symbols-outlined text-title-md text-on-surface-variant dark:text-on-dark-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
        aria-hidden="true"
      >
        search
      </span>
      <input
        id={id}
        type="search"
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark font-body text-body-md text-on-surface dark:text-on-dark placeholder:text-on-surface-variant dark:placeholder:text-on-dark-muted focus:border-deep-dark-teal dark:focus:border-temple-gold focus:ring-0 transition-colors"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange?.('')}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full text-on-surface-variant dark:text-on-dark-muted hover:text-on-surface dark:hover:text-on-dark flex items-center justify-center"
        >
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
            close
          </span>
        </button>
      ) : null}
    </div>
  );
}
