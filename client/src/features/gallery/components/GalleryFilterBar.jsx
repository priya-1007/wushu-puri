import FilterPills from '../../../components/common/FilterPills';

const CATEGORY_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'training', label: 'Training' },
  { value: 'competitions', label: 'Competitions' },
  { value: 'achievements', label: 'Achievements' },
  { value: 'workshops', label: 'Workshops' },
];

/**
 * Gallery category filter bar using shared FilterPills.
 */
export default function GalleryFilterBar({ activeCategory, onCategoryChange }) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg mb-gutter-xl">
      <h2 className="font-headline text-headline-lg text-on-surface dark:text-on-dark">
        Photo Collection
      </h2>

      <FilterPills
        options={CATEGORY_OPTIONS}
        value={activeCategory}
        onChange={onCategoryChange}
        ariaLabel="Gallery category filters"
      />
    </div>
  );
}
