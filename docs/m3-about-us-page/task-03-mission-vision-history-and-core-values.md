# M3 — Task 03: Mission & Vision, History Milestones & Core Values

**Milestone:** M3 — About Us Page  
**Status:** Completed

## What Needs to Be Built
Build `MissionVisionSection.jsx`, `HistoryMilestonesSection.jsx`, and `CoreValuesSection.jsx` inside `client/src/features/about/components/`.

## Why It Is Required
Presents the association's Mission & Vision in Stitch's editorial Z-pattern layout, chronicles verified district milestones, and communicates core athletic values (`Discipline`, `Respect`, `Excellence`, `Unity`).

## Functionality
- `MissionVisionSection`: 2-row Z-pattern editorial showcase pairing wide training photography with overlapping `surface` (Mission) and `deep-dark-teal` (Vision) cards.
- `HistoryMilestonesSection`: Dark-teal section displaying chronological `HistoryMilestones` cards with year badge, milestone title, and description.
- `CoreValuesSection`: Clean 4-column core values grid with icons, titles, and explanations, plus training & coaching strip photos.

## Components Involved
- `features/about/components/MissionVisionSection.jsx`
- `features/about/components/HistoryMilestonesSection.jsx`
- `features/about/components/CoreValuesSection.jsx`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section B)
- `missionStatement`, `visionStatement`
- `historyMilestone`, `milestoneYear`, `milestoneDescription`
- `coreValueTitle`, `coreValueExplanation`

## How It Will Be Implemented
1. Build the 3 focused components consuming structured props from `AboutUsPage.jsx` / `aboutService.js`.
2. Preserve Stitch Z-pattern overlap breakpoints (`lg:col-span-7` / `lg:-ml-16` / `lg:-mr-16`) safely on mobile (stacked) and desktop (overlapping).

## Files Created or Modified
- Create: `client/src/features/about/components/MissionVisionSection.jsx`
- Create: `client/src/features/about/components/HistoryMilestonesSection.jsx`
- Create: `client/src/features/about/components/CoreValuesSection.jsx`

## Dependencies & Acceptance Criteria
- **Dependencies:** M3 Task 01.
- **Acceptance Criteria:**
  - Z-pattern overlap never clips text on mobile (`375px`) or tablet (`768px`) viewports.
  - Light and dark modes maintain high text contrast across all cards.
