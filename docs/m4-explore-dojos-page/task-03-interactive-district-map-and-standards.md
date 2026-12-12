# M4 — Task 03: Interactive Puri District Map & Training Standards

**Milestone:** M4 — Explore Dojos Page  
**Status:** Completed

## What Needs to Be Built
Build `DistrictMapSection.jsx` and `TrainingStandardsSection.jsx` inside `client/src/features/dojos/components/`.

## Why It Is Required
Provides the Stitch interactive Puri District SVG map showing coastal geography, NH-316 / Marine Drive corridors, and clickable dojo pins (`Puri Sadar`, `Konark`, `Pipili`, `Nimapada`), along with the `"Built for Championship Readiness"` training standards card.

## Functionality
- `DistrictMapSection`: Respects `showDistrictMap` config flag; renders `mapSectionHeading`, interactive pin selector list (`All Puri District Centres`, plus each `showOnDistrictMap === true` dojo), custom Puri District SVG map with clickable pin markers, active dojo count/label pill, and external map link. Clicking a pin updates `selectedLocality` or opens the dojo details modal.
- `TrainingStandardsSection`: Dark-teal feature card highlighting district safety, WAO curriculum alignment, protective Sanda gear, and accredited coaching standards.

## Components Involved
- `features/dojos/components/DistrictMapSection.jsx`
- `features/dojos/components/TrainingStandardsSection.jsx`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section C)
- `mapSectionHeading`, `showDistrictMap`, `showOnDistrictMap`, `mapMarkerLabel`, `mapLocationLink`, `locationLocality`.

## How It Will Be Implemented
1. Extract the SVG map and pin controls into `DistrictMapSection.jsx` (< 220 lines) with accessible `button` markers and keyboard focus rings.
2. Build `TrainingStandardsSection.jsx` (< 100 lines).

## Files Created or Modified
- Create: `client/src/features/dojos/components/DistrictMapSection.jsx`
- Create: `client/src/features/dojos/components/TrainingStandardsSection.jsx`

## Dependencies & Acceptance Criteria
- **Dependencies:** M4 Tasks 01–02.
- **Acceptance Criteria:**
  - Clicking any SVG pin or sidebar locality button highlights that zone and syncs with the directory filter.
  - `showDistrictMap === false` cleanly hides the map section without breaking layout.
