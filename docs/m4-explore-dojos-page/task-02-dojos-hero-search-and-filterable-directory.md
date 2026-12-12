# M4 — Task 02: Dojos Hero, Search & Filterable Directory Grid

**Milestone:** M4 — Explore Dojos Page  
**Status:** Completed

## What Needs to Be Built
Build `DojosHeroSection.jsx`, `DojoCard.jsx`, and `DojoDirectorySection.jsx` inside `client/src/features/dojos/components/`.

## Why It Is Required
Visitors need to search training centres across Puri district by keyword and filter by locality (`All Centres`, `Puri Sadar`, `Konark`, `Pipili`, `Nimapada`), then inspect card summaries or open detailed dojo/coach profiles.

## Functionality
- `DojosHeroSection`: Dark-teal hero (`"EXPLORE OUR DOJOS. TRAIN ACROSS PURI."`) with `PageHeroWave`.
- `DojoDirectorySection`: Combines `SearchInput` (searching `centreName`, `address`, `searchKeywords`, `disciplinesOffered`) and `FilterPills` (locality filter synced with the District Map), rendering `DojoCard` grid or `EmptyState` with reset.
- `DojoCard`: Displays card photograph, locality badge, `centreName`, `shortOverview`, `address`, `disciplinesOffered`, `trainingTimings`, and `"Coach & Info"` trigger button (plus optional direct detail route link `/dojos/:slug`).

## Components Involved
- `features/dojos/components/DojosHeroSection.jsx`
- `features/dojos/components/DojoCard.jsx`
- `features/dojos/components/DojoDirectorySection.jsx`
- `components/common/SearchInput.jsx`, `FilterPills.jsx`, `EmptyState.jsx`, `PageHeroWave.jsx`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section C)
- `centreName`, `shortOverview`, `address`, `locationLocality`, `searchKeywords`, `cardPhotograph`, `disciplinesOffered`, `trainingTimings`, `featuredOnDirectory`, `detailPageDestination`.

## How It Will Be Implemented
1. Build `DojosHeroSection.jsx`, `DojoCard.jsx`, and `DojoDirectorySection.jsx` keeping each component concise (< 160 lines).
2. Lift active `selectedLocality` state to `ExploreDojosPage.jsx` so directory pills and the interactive map stay synchronized.

## Files Created or Modified
- Create: `client/src/features/dojos/components/DojosHeroSection.jsx`
- Create: `client/src/features/dojos/components/DojoCard.jsx`
- Create: `client/src/features/dojos/components/DojoDirectorySection.jsx`

## Dependencies & Acceptance Criteria
- **Dependencies:** M1 Task 01; M4 Task 01.
- **Acceptance Criteria:**
  - Searching by keyword (e.g. `"Sanda"`, `"Konark"`) updates visible cards immediately.
  - Selecting a locality pill filters the directory and highlights the corresponding pin on the District Map.
  - Empty search/filter combination displays `EmptyState` with working `"Reset Filters"` action.
