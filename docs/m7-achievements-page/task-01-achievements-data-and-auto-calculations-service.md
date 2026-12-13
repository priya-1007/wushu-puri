# M7 — Task 01: Achievements Data & Automatic Medal Calculations Service

**Milestone:** M7 — Achievements & Medal Archive Page  
**Status:** Completed

## What Needs to Be Built
Create `achievementsData.js` and `achievementService.js` implementing Achievement Records, Achievement Details, **automatic Medal Statistics calculations**, Association Recognitions & Affiliations, and Athlete & Student Spotlights (with privacy/consent enforcement).

## Why It Is Required
`DATAFIELD_PURI.docx` Section D explicitly states:
- `Competition year`: **System-generated** from `Competition date` (`admin does not enter this`).
- `Medal Statistics`: **Automatically calculated from published Achievement Records** (`Total medals`, `By medal type`, `By achievement level`, `By age category`).
- Section K privacy rules require athlete names/photos to display publicly only when approved and consented.

## Functionality
- `achievementService.getPublishedAchievements(filters)`: Filters `publishRecord === true` and `isPubliclyApproved`, auto-derives `competitionYear` from `competitionDate`, filters by `achievementCategory` (`International`/`National`/`State`/`District`), `ageCategory` (`Super Junior`/`Sub-Junior`/`Junior`/`Senior`), `medalType`, `discipline`, `competitionYear`, `competitionName`, and text query.
- `achievementService.calculateMedalStatistics(displayConfig)`: Automatically computes from all published achievement records:
  - Total medals (`gold + silver + bronze`)
  - Breakdown by `medalType` (`Gold`, `Silver`, `Bronze`)
  - Breakdown by `achievementCategory` (`International`, `National`, `State`, `District`)
  - Breakdown by `ageCategory` (`Super Junior`, `Sub-Junior`, `Junior`, `Senior`)
  - Total distinct competitions entered & distinct years.
- `achievementService.getAchievementWithRelations(id)`: Joins `relatedNewsArticle` (from `newsService`) and `relatedEvent` (from `eventService`).
- `achievementService.getPublishedSpotlights()` & `getPublishedRecognitions()`.

## Components Involved
- `data/achievementsData.js`
- `services/achievementService.js`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section D & K)
- **Achievement Records / Details:** `achievementTitle`, `athleteDisplayName`, `competitionName`, `achievementCategory` (`International`/`National`/`State`/`District`), `ageCategory` (`Super Junior`/`Sub-Junior`/`Junior`/`Senior`), `medalType` (`Gold`/`Silver`/`Bronze`), `disciplineEvent`, `competitionDate`, `competitionLocation`, `competitionYear` (auto-calculated), `achievementPhotograph`, `supportingPhotographs`, `certificateResultLink`, `shortAchievementSummary`, `publishRecord`, `detailedAchievementDescription`, `additionalMedia`, `relatedNewsArticleId`, `relatedEventId`.
- **Medal Statistics Config:** `statisticsHeading`, `statisticsIntroduction`, `statisticDisplayMode`, `statisticLabel`, `displayOrder`.
- **Recognitions & Affiliations:** `recognitionAffiliationName`, `issuingOrganisation`, `recognitionType`, `description`, `effectiveDate`, `expiryDate`, `evidenceCertificateImage`, `officialReferenceLink`, `displayOrder`, `publishRecognition`.
- **Athlete & Student Spotlights:** `sectionHeading`, `sectionIntroduction`, `spotlightDisplayName`, `spotlightCategoryLevel`, `disciplineEvent`, `profilePhotograph`, `shortProfileSummary`, `achievementHighlightBadge`, `dojoSquadLocality`, `displayOrder`, `publishSpotlight`, `consentStatus`.

## How It Will Be Implemented
1. Populate `client/src/data/achievementsData.js` using Stitch Achievements copy and clearly marked placeholders (`[Athlete Name]`, `[Champion Name]`, `[Asian Junior Invitational Cup]`, etc.).
2. Implement `client/src/services/achievementService.js` with pure automatic aggregation functions and `publicRecordPrivacyFilter.js` checks.
3. Update `homeService.js` to read featured achievements (`showOnHomepage`) from `achievementService.js`.

## Files Created or Modified
- Create: `client/src/data/achievementsData.js`
- Create: `client/src/services/achievementService.js`
- Modify: `client/src/services/homeService.js`

## Dependencies & Acceptance Criteria
- **Dependencies:** M1 Task 02; M5 Task 01; M6 Task 01.
- **Acceptance Criteria:**
  - `competitionYear` is never hard-coded; it is computed from `competitionDate`.
  - Medal totals, medal types, level counts, and age category counts match the exact sum of published `AchievementRecords`.
  - Unconsented or unpublished athlete records never surface in public lists.
