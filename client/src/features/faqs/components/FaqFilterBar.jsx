import FilterPills from '../../../components/common/FilterPills';
import SearchInput from '../../../components/common/SearchInput';

/**
 * Category filter pills and keyword search input for the FAQs list.
 */
export default function FaqFilterBar({
  categories = [],
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
}) {
  const pillOptions = categories.map((cat) => ({
    value: cat,
    label: cat === 'all' ? 'All' : cat,
  }));

  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg mb-gutter-xl">
      <FilterPills
        options={pillOptions}
        value={activeCategory}
        onChange={onCategoryChange}
        ariaLabel="FAQ categories"
      />

      <SearchInput
        id="faq-search"
        value={searchQuery}
        onChange={onSearchChange}
        placeholder="Search questions..."
        ariaLabel="Search FAQs"
        className="lg:w-80"
      />
    </div>
  );
}
