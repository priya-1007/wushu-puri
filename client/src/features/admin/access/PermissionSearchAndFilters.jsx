/**
 * Search bar, horizontal category chips, Select All, and Expand/Collapse toolbar for Permission Management.
 */
export default function PermissionSearchAndFilters({
  searchQuery,
  onChangeSearch,
  visibleCategories = [],
  activeCategory,
  onSelectCategory,
  visibleGrantableCodes = [],
  allVisibleSelected,
  onToggleAllVisible,
  isFiltering,
  hasGroups,
  allGroupsExpanded,
  onToggleAllGroups,
}) {
  return (
    <>
      <div className="relative">
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onChangeSearch(e.target.value)}
          placeholder="Search permissions, pages, or modules (e.g. Gallery, Events, News, Training Centres, Enquiries)..."
          aria-label="Search permissions"
          className="w-full rounded-xl border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated pl-4 pr-24 py-2.5 text-sm text-on-surface dark:text-on-dark focus:outline-none focus:ring-2 focus:ring-ocean-teal dark:focus:ring-temple-gold"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onChangeSearch('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-md bg-sand-ivory dark:bg-surface-dark border border-outline dark:border-outline-dark text-xs font-label hover:text-heritage-red"
          >
            Clear
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Permission module categories"
          className="flex items-center gap-2 overflow-x-auto pb-1 flex-nowrap min-w-0 flex-1"
        >
          {visibleCategories.map((cat) => {
            const active = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(cat.key)}
                className={`shrink-0 whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-label font-medium border transition-colors ${
                  active
                    ? 'bg-ocean-teal text-white border-ocean-teal'
                    : 'bg-surface dark:bg-surface-dark-elevated text-on-surface dark:text-on-dark border-outline dark:border-outline-dark hover:border-ocean-teal dark:hover:border-temple-gold'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {visibleGrantableCodes.length > 0 && (
            <button
              type="button"
              onClick={onToggleAllVisible}
              className="shrink-0 px-3 py-1.5 rounded-lg border border-ocean-teal/60 dark:border-temple-gold/60 bg-ocean-teal/10 dark:bg-temple-gold/10 text-xs font-label font-semibold text-ocean-teal dark:text-temple-gold hover:opacity-90"
            >
              {allVisibleSelected ? 'Clear All' : 'Select All'}
            </button>
          )}
          {!isFiltering && hasGroups && (
            <button
              type="button"
              onClick={onToggleAllGroups}
              className="shrink-0 px-3 py-1.5 rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated text-xs font-label text-ocean-teal dark:text-temple-gold hover:bg-sand-ivory dark:hover:bg-surface-dark"
            >
              {allGroupsExpanded ? 'Collapse All Pages' : 'Expand All Pages'}
            </button>
          )}
        </div>
      </div>
    </>
  );
}
