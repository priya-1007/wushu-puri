import { useState } from 'react';
import EmptyState from '../../../components/common/EmptyState';
import FilterPills from '../../../components/common/FilterPills';
import SearchInput from '../../../components/common/SearchInput';
import SectionHeading from '../../../components/common/SectionHeading';
import DojoCard from './DojoCard';

const INITIAL_DIRECTORY_LIMIT = 4;

/**
 * Filterable and searchable Dojo Directory section with Show More toggle when 5+ dojos exist.
 */
export default function DojoDirectorySection({
  dojos,
  localityOptions,
  selectedLocality,
  onSelectLocality,
  searchQuery,
  onSearchChange,
  onResetFilters,
  onOpenDetails,
}) {
  const [showAll, setShowAll] = useState(false);
  const isFiltered = selectedLocality !== 'all' || Boolean(searchQuery.trim());
  const canToggleMore = !isFiltered && dojos.length > INITIAL_DIRECTORY_LIMIT;
  const visibleDojos =
    canToggleMore && !showAll ? dojos.slice(0, INITIAL_DIRECTORY_LIMIT) : dojos;

  return (
    <div className="flex flex-col gap-gutter-xl">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
        <SectionHeading
          title="Affiliated Wushu Dojos"
          subtitle="Select a locality in Puri district or search by keyword to view training schedules, coaching leads, and centre details."
          className="max-w-2xl"
        />

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md">
          <SearchInput
            id="dojo-search"
            value={searchQuery}
            onChange={onSearchChange}
            placeholder="Search dojo, locality, Taolu, Sanda..."
            ariaLabel="Search Wushu dojos"
            className="sm:w-72"
          />
        </div>
      </div>

      <FilterPills
        options={localityOptions}
        value={selectedLocality}
        onChange={onSelectLocality}
        ariaLabel="Filter dojos by locality"
        size="sm"
      />

      {visibleDojos.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
            {visibleDojos.map((dojo) => (
              <DojoCard key={dojo.id} dojo={dojo} onOpenDetails={onOpenDetails} />
            ))}
          </div>

          {canToggleMore && (
            <div className="flex justify-center pt-gutter-sm">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center gap-2 px-gutter-xl py-2.5 rounded-lg bg-deep-dark-teal dark:bg-temple-gold text-on-deep-dark-teal dark:text-on-temple-gold font-label text-label-md hover:opacity-90 transition-opacity shadow-sm"
              >
                <span>
                  {showAll
                    ? 'Show Fewer Centres'
                    : `Show All ${dojos.length} Centres (${dojos.length - INITIAL_DIRECTORY_LIMIT} more)`}
                </span>
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  {showAll ? 'expand_less' : 'expand_more'}
                </span>
              </button>
            </div>
          )}
        </>
      ) : (
        <EmptyState
          title="No matching training centres"
          message="No Wushu dojos matched your current locality or search terms."
          actionLabel="Reset Filters"
          onAction={onResetFilters}
        />
      )}
    </div>
  );
}
