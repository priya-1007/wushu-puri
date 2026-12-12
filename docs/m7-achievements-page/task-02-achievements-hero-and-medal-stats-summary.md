# M7 — Task 02: Achievements Hero & Auto-Calculated Medal Statistics

**Milestone:** M7 — Achievements & Medal Archive Page  
**Status:** Completed

## What Needs to Be Built
Build `AchievementsHeroSection.jsx` and `MedalStatsSummary.jsx` inside `client/src/features/achievements/components/`.

## Why It Is Required
Presents the celebratory podium hero (`"Medals, Podiums & Distinction"`) and renders the live automatically calculated medal counters and competition-level breakdowns configured by `Medal Statistics`.

## Functionality
- `AchievementsHeroSection`: Dark-teal podium hero with `PageHeroWave`.
- `MedalStatsSummary`: Displays configured heading/introduction and live metrics computed by `achievementService.calculateMedalStatistics()` (Total Medals, Gold/Silver/Bronze breakdown, Competitions Entered, Level & Age Category counters).

## Components Involved
- `features/achievements/components/AchievementsHeroSection.jsx`
- `features/achievements/components/MedalStatsSummary.jsx`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section D)
- `statisticsHeading`, `statisticsIntroduction`, `statisticDisplayMode`, `statisticLabel`, `displayOrder`, and calculated totals from `AchievementRecords`.

## How It Will Be Implemented
1. Build `AchievementsHeroSection.jsx` (< 70 lines) and `MedalStatsSummary.jsx` (< 140 lines).
2. Ensure counters render dynamically from `achievementService.calculateMedalStatistics()`, never static hardcoded numbers.

## Files Created or Modified
- Create: `client/src/features/achievements/components/AchievementsHeroSection.jsx`
- Create: `client/src/features/achievements/components/MedalStatsSummary.jsx`

## Dependencies & Acceptance Criteria
- **Dependencies:** M7 Task 01.
- **Acceptance Criteria:**
  - Adding/removing a published achievement record in `achievementsData.js` immediately updates the displayed medal counters.
