import FilterPills from '../../../components/common/FilterPills';

/**
 * Gallery category filter bar using shared FilterPills.
 */
export default function GalleryFilterBar({ options = [], activeCategory, onCategoryChange }) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg mb-gutter-xl">
      <h2 className="font-headline text-headline-lg text-on-surface dark:text-on-dark">
        Photo Collection
      </h2>

      <FilterPills
        options={options}
        value={activeCategory}
        onChange={onCategoryChange}
        ariaLabel="Gallery category filters"
      />
    </div>
  );
}
