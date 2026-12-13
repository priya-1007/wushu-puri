# M7 — Task 03: Roll of Honor Filters & Searchable Medal Archive

**Milestone:** M7 — Achievements & Medal Archive Page  
**Status:** Completed

## What Needs to Be Built
Build `RollOfHonorSection.jsx` and `MedalArchiveSection.jsx` inside `client/src/features/achievements/components/`.

## Why It Is Required
Enables visitors to explore podium highlights via 2-row pill filters (`Competition Level` × `Age Group` including `Super Junior`/`Sub-Junior`/`Junior`/`Senior`), and search/filter the full historical Medal Archive by tournament, athlete/event search, level, age, discipline, and auto-generated year.

## Functionality
- `RollOfHonorSection`: Dual filter pill rows (`All`, `International`, `National`, `State`, `District` + `All`, `Super Junior`, `Sub-Junior`, `Junior`, `Senior`), unified achievement cards grid, `EmptyState` with `"Show All Achievements"` reset, and card click handler opening `AchievementDetailModal`.
- `MedalArchiveSection` (`id="medal-archive"`): Tournament selector dropdown, `SearchInput`, multi-select dropdowns (`Level`, `Age`, `Discipline`, `Year`), dynamic summary bar with `"Show All Tournaments"` reset, and responsive archive rows/cards triggering `AchievementDetailModal`.

## Components Involved
- `features/achievements/components/RollOfHonorSection.jsx`
- `features/achievements/components/MedalArchiveSection.jsx`
- `components/common/FilterPills.jsx`, `SearchInput.jsx`, `EmptyState.jsx`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section D)
- `achievementTitle`, `athleteDisplayName`, `competitionName`, `achievementCategory`, `ageCategory`, `medalType`, `disciplineEvent`, `competitionDate`, `competitionLocation`, `competitionYear`, `achievementPhotograph`, `shortAchievementSummary`.

## How It Will Be Implemented
1. Build `RollOfHonorSection.jsx` (< 180 lines) and `MedalArchiveSection.jsx` (< 220 lines).
2. Ensure mobile responsiveness for the Medal Archive (responsive table or card layout at `< 768px` so no horizontal overflow occurs).

## Files Created or Modified
- Create: `client/src/features/achievements/components/RollOfHonorSection.jsx`
- Create: `client/src/features/achievements/components/MedalArchiveSection.jsx`

## Dependencies & Acceptance Criteria
- **Dependencies:** M1 Task 01; M7 Tasks 01–02.
- **Acceptance Criteria:**
  - Dual filters (`Level` + `Age`) compose accurately with instant updates and working reset button.
  - Medal Archive search, tournament dropdown, and year filter combine cleanly without horizontal overflow on mobile.
