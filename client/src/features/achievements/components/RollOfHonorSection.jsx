import { useState } from 'react';
import EmptyState from '../../../components/common/EmptyState';
import FilterPills from '../../../components/common/FilterPills';
import SectionHeading from '../../../components/common/SectionHeading';
import { getImageUrl } from '../../../services/mediaService';

const LEVEL_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'International', label: 'International' },
  { value: 'National', label: 'National' },
  { value: 'State', label: 'State' },
  { value: 'District', label: 'District' },
];

const AGE_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'Super Junior', label: 'Super Junior' },
  { value: 'Sub-Junior', label: 'Sub-Junior' },
  { value: 'Junior', label: 'Junior' },
  { value: 'Senior', label: 'Senior' },
];

const MEDAL_BADGE_CLASS = {
  Gold: 'bg-temple-gold text-on-temple-gold',
  Silver:
    'bg-surface dark:bg-surface-dark text-on-surface dark:text-on-dark border border-outline dark:border-outline-dark',
  Bronze: 'bg-heritage-red text-on-heritage-red',
};

/**
 * Roll of Honor section with dual Competition Level & Age Group filters.
 */
export default function RollOfHonorSection({ records = [], onSelectAchievement }) {
  const [levelFilter, setLevelFilter] = useState('all');
  const [ageFilter, setAgeFilter] = useState('all');

  const visible = records.filter((rec) => {
    const matchLevel = levelFilter === 'all' || rec.achievementCategory === levelFilter;
    const matchAge = ageFilter === 'all' || rec.ageCategory === ageFilter;
    return matchLevel && matchAge;
  });

  const handleReset = () => {
    setLevelFilter('all');
    setAgeFilter('all');
  };

  return (
    <section className="bg-surface dark:bg-surface-dark pt-4 pb-section transition-colors duration-state-change">
      <div className="max-w-7xl mx-auto px-page-margin">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <SectionHeading
            eyebrow="Explore Achievements"
            title="Roll of Honor"
            subtitle="Browse verified competition records. Select a level and age group to narrow the list."
          />

          <div className="flex flex-col items-start lg:items-end gap-gutter-sm">
            <FilterPills
              options={LEVEL_OPTIONS}
              value={levelFilter}
              onChange={setLevelFilter}
              ariaLabel="Filter by competition level"
              size="sm"
            />
            <FilterPills
              options={AGE_OPTIONS}
              value={ageFilter}
              onChange={setAgeFilter}
              ariaLabel="Filter by age group"
              size="sm"
            />
          </div>
        </div>

        {visible.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
            {visible.map((rec) => (
              <article
                key={rec.id}
                tabIndex={0}
                role="button"
                aria-haspopup="dialog"
                onClick={() => onSelectAchievement?.(rec.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectAchievement?.(rec.id);
                  }
                }}
                className={`group motion-card rounded-xl overflow-hidden shadow-md border flex flex-col h-full cursor-pointer hover:border-temple-gold focus:outline-none focus:ring-2 focus:ring-temple-gold ${
                  rec.darkFeatureCard
                    ? 'bg-deep-dark-teal dark:bg-surface-dark-elevated text-on-deep-dark-teal border-outline-dark'
                    : 'bg-sand-ivory dark:bg-surface-dark-elevated border-outline dark:border-outline-dark'
                }`}
              >
                <div className="relative h-64 cine-frame cine-sweep">
                  <img
                    src={getImageUrl(rec.achievementPhotograph)}
                    alt={rec.achievementTitle}
                    className="w-full h-full object-cover"
                  />
                  <span
                    className={`z-10 absolute top-4 right-4 px-gutter-md py-1 rounded-full font-label text-label-md inline-flex items-center gap-1 shadow ${
                      MEDAL_BADGE_CLASS[rec.medalType] || MEDAL_BADGE_CLASS.Gold
                    }`}
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      military_tech
                    </span>
                    {rec.medalType}
                  </span>
                </div>

                <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                  <span
                    className={`font-mono text-mono-sm ${
                      rec.darkFeatureCard
                        ? 'text-temple-gold'
                        : 'text-ocean-teal dark:text-temple-gold'
                    }`}
                  >
                    {rec.competitionYear} • {rec.achievementCategory} • {rec.ageCategory}
                  </span>
                  <h3
                    className={`font-headline text-title-lg ${
                      rec.darkFeatureCard
                        ? 'text-on-deep-dark-teal'
                        : 'text-on-surface dark:text-on-dark'
                    }`}
                  >
                    {rec.athleteDisplayName}
                  </h3>
                  <p
                    className={`font-label text-label-lg ${
                      rec.darkFeatureCard
                        ? 'text-temple-gold'
                        : 'text-heritage-red dark:text-temple-gold'
                    }`}
                  >
                    {rec.disciplineEvent}
                  </p>
                  <p
                    className={`font-body text-body-sm mt-1 ${
                      rec.darkFeatureCard
                        ? 'text-on-dark-muted'
                        : 'text-on-surface-variant dark:text-on-dark-muted'
                    }`}
                  >
                    {rec.competitionName}
                    {rec.competitionLocation ? ` — ${rec.competitionLocation}` : ''}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <EmptyState
            title="No matching achievements"
            message="No featured cards match that exact competition level and age group combination."
            actionLabel="Show All Achievements"
            onAction={handleReset}
          />
        )}
      </div>
    </section>
  );
}
