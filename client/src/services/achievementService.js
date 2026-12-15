import { ROLL_OF_HONOR_CONFIG } from '../data/achievementsData.js';
import {
  RECOGNITIONS_SECTION_CONFIG,
  SPOTLIGHTS_SECTION_CONFIG,
} from '../data/recognitionsAndSpotlightsData.js';
import { getEventDetailsById } from './eventService.js';
import { getNewsArticleById } from './newsService.js';
import { getPublicStore } from './publicApiStore.js';
import { isPubliclyApproved, sanitizePublicAthleteRecord } from './publicRecordPrivacyFilter.js';

const deriveYear = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return Number.isNaN(d.getTime()) ? '' : String(d.getFullYear());
};

export function getAchievementsHeroConfig() {
  return { ...getPublicStore().achievementsHeroConfig };
}

export function getRollOfHonorConfig() {
  return {
    ...ROLL_OF_HONOR_CONFIG,
    levelOptions: [...ROLL_OF_HONOR_CONFIG.levelOptions],
    ageOptions: [...ROLL_OF_HONOR_CONFIG.ageOptions],
  };
}

export function getPublishedAchievements(filters = {}) {
  const {
    level = 'all',
    ageGroup = 'all',
    discipline = 'all',
    year = 'all',
    tournament = 'all',
    query = '',
  } = filters;

  const { achievements } = getPublicStore();
  const normalizedQuery = query.trim().toLowerCase();

  return (achievements || [])
    .filter(
      (rec) => rec.publishRecord !== false && rec.isHidden !== true && isPubliclyApproved(rec),
    )
    .map((rec) =>
      sanitizePublicAthleteRecord({
        ...rec,
        tournamentKey: rec.tournamentKey || rec.relatedEventId || rec.competitionName,
        competitionYear: deriveYear(rec.competitionDate),
      }),
    )
    .filter((rec) => (level === 'all' ? true : rec.achievementCategory === level))
    .filter((rec) => (ageGroup === 'all' ? true : rec.ageCategory === ageGroup))
    .filter((rec) => (discipline === 'all' ? true : rec.disciplineType === discipline))
    .filter((rec) => (year === 'all' ? true : rec.competitionYear === String(year)))
    .filter((rec) => (tournament === 'all' ? true : rec.tournamentKey === tournament))
    .filter((rec) => {
      if (!normalizedQuery) return true;
      const haystack = [
        rec.achievementTitle,
        rec.athleteDisplayName,
        rec.competitionName,
        rec.disciplineEvent,
        rec.competitionLocation,
        rec.medalType,
        rec.achievementCategory,
        rec.ageCategory,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    })
    .sort((a, b) => new Date(b.competitionDate) - new Date(a.competitionDate));
}

export function calculateMedalStatistics() {
  const records = getPublishedAchievements();
  const byMedalType = { Gold: 0, Silver: 0, Bronze: 0 };
  const byLevel = { International: 0, National: 0, State: 0, District: 0 };
  const byAgeCategory = { 'Super Junior': 0, 'Sub-Junior': 0, Junior: 0, Senior: 0 };
  const distinctCompetitionsByLevel = {
    International: new Set(),
    National: new Set(),
    State: new Set(),
    District: new Set(),
  };

  for (const rec of records) {
    if (byMedalType[rec.medalType] !== undefined) byMedalType[rec.medalType] += 1;
    if (byLevel[rec.achievementCategory] !== undefined) byLevel[rec.achievementCategory] += 1;
    if (byAgeCategory[rec.ageCategory] !== undefined) byAgeCategory[rec.ageCategory] += 1;
    if (distinctCompetitionsByLevel[rec.achievementCategory]) {
      distinctCompetitionsByLevel[rec.achievementCategory].add(rec.competitionName);
    }
  }

  return {
    config: getPublicStore().medalStatsConfig,
    totalMedals: records.length,
    byMedalType,
    byLevel,
    byAgeCategory,
    competitionsCountByLevel: {
      International: distinctCompetitionsByLevel.International.size,
      National: distinctCompetitionsByLevel.National.size,
      State: distinctCompetitionsByLevel.State.size,
      District: distinctCompetitionsByLevel.District.size,
    },
  };
}

export function getArchiveFilterOptions() {
  const records = getPublishedAchievements();
  const years = Array.from(new Set(records.map((r) => r.competitionYear).filter(Boolean))).sort(
    (a, b) => Number(b) - Number(a),
  );
  const tournamentsMap = new Map();
  for (const r of records) {
    if (!tournamentsMap.has(r.tournamentKey)) {
      tournamentsMap.set(r.tournamentKey, {
        value: r.tournamentKey,
        label: `${r.competitionName} (${r.competitionYear})`,
      });
    }
  }
  return {
    years,
    tournaments: Array.from(tournamentsMap.values()),
  };
}

export function getAchievementWithRelations(id) {
  if (!id) return null;
  const record = getPublishedAchievements().find((r) => r.id === id);
  if (!record) return null;

  return {
    ...record,
    relatedNewsArticle: getNewsArticleById(record.relatedNewsArticleId),
    relatedEvent: getEventDetailsById(record.relatedEventId),
  };
}

export function getPublishedSpotlights() {
  const { spotlights } = getPublicStore();
  return {
    config: SPOTLIGHTS_SECTION_CONFIG,
    items: (spotlights || [])
      .filter((s) => s.publishSpotlight !== false && s.isHidden !== true && isPubliclyApproved(s))
      .map(sanitizePublicAthleteRecord)
      .sort((a, b) => a.displayOrder - b.displayOrder),
  };
}

export function getPublishedRecognitions() {
  const { recognitions } = getPublicStore();
  return {
    config: RECOGNITIONS_SECTION_CONFIG,
    items: (recognitions || [])
      .filter((r) => r.publishRecognition !== false && r.isHidden !== true)
      .sort((a, b) => a.displayOrder - b.displayOrder),
  };
}
