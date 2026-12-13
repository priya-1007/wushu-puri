import FilterPills from '../../../components/common/FilterPills';
import SearchInput from '../../../components/common/SearchInput';

/**
 * News page heading, live search input, and category filter tabs.
 */
export default function NewsFilterBar({
  searchQuery,
  onSearchChange,
  filterOptions,
  selectedCategory,
  onSelectCategory,
}) {
  return (
    <div className="flex flex-col gap-gutter-lg mb-gutter-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <h2 className="font-headline text-headline-lg text-on-surface dark:text-on-dark">
          News &amp; Bulletins
        </h2>

        <SearchInput
          id="news-search"
          value={searchQuery}
          onChange={onSearchChange}
          placeholder="Search news, events, camps..."
          ariaLabel="Search news articles"
          className="md:w-80"
        />
      </div>

      <FilterPills
        options={filterOptions}
        value={selectedCategory}
        onChange={onSelectCategory}
        ariaLabel="News categories"
        size="sm"
      />
    </div>
  );
}
