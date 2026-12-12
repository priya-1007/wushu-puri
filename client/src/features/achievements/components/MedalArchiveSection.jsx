import { useState } from 'react';
import EmptyState from '../../../components/common/EmptyState';
import SearchInput from '../../../components/common/SearchInput';
import { getPublishedAchievements } from '../../../services/achievementService';

const MEDAL_PILL_CLASS = {
  Gold: 'bg-temple-gold text-on-temple-gold',
  Silver:
    'bg-surface-container dark:bg-surface-dark-elevated text-on-surface dark:text-on-dark border border-outline dark:border-outline-dark',
  Bronze: 'bg-heritage-red text-on-heritage-red',
};

/**
 * Searchable & Filterable Medal Archive table with tournament selector and multi-filters.
 */
export default function MedalArchiveSection({
  statsConfig,
  filterOptions,
  onSelectAchievement,
}) {
  const [tournament, setTournament] = useState('all');
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState('all');
  const [ageGroup, setAgeGroup] = useState('all');
  const [discipline, setDiscipline] = useState('all');
  const [year, setYear] = useState('all');

  const rows = getPublishedAchievements({
    tournament,
    query,
    level,
    ageGroup,
    discipline,
    year,
  });

  const resetAll = () => {
    setTournament('all');
    setQuery('');
    setLevel('all');
    setAgeGroup('all');
    setDiscipline('all');
    setYear('all');
  };

  return (
    <section
      id="medal-archive"
      className="bg-sand-ivory dark:bg-surface-dark-elevated py-section border-t border-outline dark:border-outline-dark transition-colors duration-state-change"
    >
      <div className="max-w-7xl mx-auto px-page-margin">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <div>
            <h2 className="font-headline text-headline-lg text-on-surface dark:text-on-dark">
              {statsConfig.statisticsHeading}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted mt-1">
              {statsConfig.statisticsIntroduction}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <select
              value={tournament}
              onChange={(e) => setTournament(e.target.value)}
              aria-label="Select tournament to view winners"
              className="px-3.5 py-2 rounded-lg bg-deep-dark-teal text-on-deep-dark-teal border border-temple-gold font-label text-label-md focus:border-temple-gold focus:ring-0"
            >
              <option value="all">All Tournaments</option>
              {filterOptions.tournaments.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>

            <SearchInput
              id="archive-search"
              value={query}
              onChange={setQuery}
              placeholder="Search athlete or event..."
              ariaLabel="Search medal archive"
              className="sm:w-52"
            />

            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              aria-label="Filter by competition level"
              className="px-3 py-2 rounded-lg bg-surface dark:bg-surface-dark border border-outline dark:border-outline-dark font-label text-label-md text-on-surface dark:text-on-dark focus:border-deep-dark-teal dark:focus:border-temple-gold focus:ring-0"
            >
              <option value="all">All Levels</option>
              <option value="International">International</option>
              <option value="National">National</option>
              <option value="State">State</option>
              <option value="District">District</option>
            </select>

            <select
              value={ageGroup}
              onChange={(e) => setAgeGroup(e.target.value)}
              aria-label="Filter by age group"
              className="px-3 py-2 rounded-lg bg-surface dark:bg-surface-dark border border-outline dark:border-outline-dark font-label text-label-md text-on-surface dark:text-on-dark focus:border-deep-dark-teal dark:focus:border-temple-gold focus:ring-0"
            >
              <option value="all">All Age Groups</option>
              <option value="Super Junior">Super Junior</option>
              <option value="Sub-Junior">Sub-Junior</option>
              <option value="Junior">Junior</option>
              <option value="Senior">Senior</option>
            </select>

            <select
              value={discipline}
              onChange={(e) => setDiscipline(e.target.value)}
              aria-label="Filter by discipline"
              className="px-3 py-2 rounded-lg bg-surface dark:bg-surface-dark border border-outline dark:border-outline-dark font-label text-label-md text-on-surface dark:text-on-dark focus:border-deep-dark-teal dark:focus:border-temple-gold focus:ring-0"
            >
              <option value="all">Taolu &amp; Sanda</option>
              <option value="Taolu">Taolu (Forms)</option>
              <option value="Sanda">Sanda (Combat)</option>
            </select>

            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              aria-label="Filter by year"
              className="px-3 py-2 rounded-lg bg-surface dark:bg-surface-dark border border-outline dark:border-outline-dark font-label text-label-md text-on-surface dark:text-on-dark focus:border-deep-dark-teal dark:focus:border-temple-gold focus:ring-0"
            >
              <option value="all">All Years</option>
              {filterOptions.years.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
          </div>
        </div>

        {tournament !== 'all' ? (
          <div className="mb-gutter-md px-gutter-lg py-2.5 rounded-lg bg-deep-dark-teal text-on-deep-dark-teal border border-temple-gold/50 flex items-center justify-between gap-gutter-md">
            <span className="font-body text-body-sm text-on-deep-dark-teal">
              Showing {rows.length} winner{rows.length === 1 ? '' : 's'} for selected tournament
            </span>
            <button
              type="button"
              onClick={() => setTournament('all')}
              className="font-label text-label-md text-temple-gold hover:underline shrink-0"
            >
              Show All Tournaments
            </button>
          </div>
        ) : null}

        {rows.length > 0 ? (
          <div className="bg-surface dark:bg-surface-dark rounded-xl border border-outline dark:border-outline-dark shadow-sm overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-deep-dark-teal dark:bg-surface-dark-elevated text-on-deep-dark-teal font-label text-label-md uppercase">
                  <th className="py-3.5 px-gutter-lg">Year</th>
                  <th className="py-3.5 px-gutter-lg">Tournament Name</th>
                  <th className="py-3.5 px-gutter-lg">Athlete</th>
                  <th className="py-3.5 px-gutter-lg">Event / Division</th>
                  <th className="py-3.5 px-gutter-lg">Discipline</th>
                  <th className="py-3.5 px-gutter-lg text-right">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline dark:divide-outline-dark font-body text-body-md">
                {rows.map((rec) => (
                  <tr
                    key={rec.id}
                    tabIndex={0}
                    onClick={() => onSelectAchievement?.(rec.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectAchievement?.(rec.id);
                      }
                    }}
                    className="cursor-pointer hover:bg-sand-ivory/60 dark:hover:bg-surface-dark-elevated transition-colors"
                  >
                    <td className="py-3.5 px-gutter-lg font-mono text-mono-sm text-on-surface-variant dark:text-on-dark-muted whitespace-nowrap">
                      {rec.competitionYear}
                    </td>
                    <td className="py-3.5 px-gutter-lg font-medium text-on-surface dark:text-on-dark">
                      {rec.competitionName}
                    </td>
                    <td className="py-3.5 px-gutter-lg text-on-surface dark:text-on-dark">
                      {rec.athleteDisplayName}
                    </td>
                    <td className="py-3.5 px-gutter-lg text-on-surface-variant dark:text-on-dark-muted">
                      {rec.disciplineEvent}
                    </td>
                    <td className="py-3.5 px-gutter-lg">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-label text-label-md ${
                          rec.disciplineType === 'Sanda'
                            ? 'bg-red-tint text-heritage-red'
                            : 'bg-teal-tint text-deep-dark-teal'
                        }`}
                      >
                        {rec.disciplineType}
                      </span>
                    </td>
                    <td className="py-3.5 px-gutter-lg text-right">
                      <span
                        className={`px-2.5 py-1 rounded-full font-label text-label-md ${
                          MEDAL_PILL_CLASS[rec.medalType] || MEDAL_PILL_CLASS.Gold
                        }`}
                      >
                        {rec.medalType}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState
            title="No archive records match"
            message="Try adjusting the tournament, level, age group, discipline, or year filters."
            actionLabel="Reset Archive Filters"
            onAction={resetAll}
          />
        )}
      </div>
    </section>
  );
}
