import EmptyState from '../../../components/common/EmptyState';
import FilterPills from '../../../components/common/FilterPills';
import SearchInput from '../../../components/common/SearchInput';
import SectionHeading from '../../../components/common/SectionHeading';
import DojoCard from './DojoCard';

/**
 * Filterable and searchable Dojo Directory section.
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

      {dojos.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
          {dojos.map((dojo) => (
            <DojoCard key={dojo.id} dojo={dojo} onOpenDetails={onOpenDetails} />
          ))}
        </div>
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
