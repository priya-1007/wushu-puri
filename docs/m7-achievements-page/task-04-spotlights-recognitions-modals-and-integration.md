# M7 — Task 04: Athlete Spotlights, Recognitions, Detail/Cert Modals & Integration

**Milestone:** M7 — Achievements & Medal Archive Page  
**Status:** Completed

## What Needs to Be Built
Build `AthleteSpotlightsSection.jsx`, `RecognitionsSection.jsx`, `AchievementDetailModal.jsx`, `CertificationModal.jsx`, and assemble `AchievementsPage.jsx` wired into `App.jsx` at `/achievements`.

## Why It Is Required
Completes the Achievements page with featured athlete/student spotlights, official association recognitions & affiliations (`#recognitions`), certificate evidence viewer modal, and achievement detail modal with cross-links to related News & Events.

## Functionality
- `AthleteSpotlightsSection` (`id="spotlights"`): Renders approved spotlights (`spotlightDisplayName`, `spotlightCategoryLevel`, `disciplineEvent`, `profilePhotograph`, `shortProfileSummary`, `achievementHighlightBadge`, `dojoSquadLocality`).
- `RecognitionsSection` (`id="recognitions"`): Renders published official recognitions/affiliations (`recognitionAffiliationName`, `issuingOrganisation`, `recognitionType`, `effectiveDate`–`expiryDate`, `officialReferenceLink`) and opens `CertificationModal`.
- `AchievementDetailModal`: Built on `ModalShell`; shows athlete/competition info, `supportingPhotographs` / `additionalMedia`, `detailedAchievementDescription`, `certificateResultLink`, clickable cross-links to `/news?article=...` (`relatedNewsArticle`) and `/events?event=...` (`relatedEvent`), plus button to inspect certificates.
- `CertificationModal`: Built on `ModalShell`; displays official recognition certificate image, issuing authority, dates, and reference links.
- `AchievementsPage.jsx`: Integrates all sections, modals, and `#recognitions` / `#spotlights` hash scrolling.

## Components Involved
- `features/achievements/components/AthleteSpotlightsSection.jsx`
- `features/achievements/components/RecognitionsSection.jsx`
- `features/achievements/components/AchievementDetailModal.jsx`
- `features/achievements/components/CertificationModal.jsx`
- `pages/AchievementsPage.jsx`
- `App.jsx`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section D)
- All `Achievement Details`, `Association Recognitions and Affiliations`, and `Athlete & Student Spotlights` fields.

## How It Will Be Implemented
1. Build the 4 components (< 180 lines each).
2. Assemble `client/src/pages/AchievementsPage.jsx` (< 120 lines) and register `/achievements` in `App.jsx`.

## Files Created or Modified
- Create: `client/src/features/achievements/components/AthleteSpotlightsSection.jsx`
- Create: `client/src/features/achievements/components/RecognitionsSection.jsx`
- Create: `client/src/features/achievements/components/AchievementDetailModal.jsx`
- Create: `client/src/features/achievements/components/CertificationModal.jsx`
- Create: `client/src/pages/AchievementsPage.jsx`
- Modify: `client/src/App.jsx`

## Dependencies & Acceptance Criteria
- **Dependencies:** M7 Tasks 01–03.
- **Acceptance Criteria:**
  - Clicking an achievement opens `AchievementDetailModal` with working cross-links to related News and Events pages.
  - Clicking a recognition opens `CertificationModal` with evidence image and issuing details.
  - Navigating to `/achievements#recognitions` from Home scrolls directly to the Recognitions section.
