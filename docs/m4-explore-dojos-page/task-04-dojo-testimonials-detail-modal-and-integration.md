# M4 — Task 04: Dojo Testimonials, Detail/Coach Modal & Page Integration

**Milestone:** M4 — Explore Dojos Page  
**Status:** Completed

## What Needs to Be Built
Build `DojoTestimonialsSection.jsx`, `DojoDetailModal.jsx`, and `ExploreDojosPage.jsx` (plus optional `/dojos/:slug` detail view routing or modal-first UX) wired into `App.jsx`.

## Why It Is Required
Completes the Explore Dojos experience by surfacing dojo-specific testimonials (`approvedForPublication === true`) and a rich modal showcasing full dojo schedule, facilities, linked coaching staff, and dojo photo gallery.

## Functionality
- `DojoTestimonialsSection`: Filterable by dojo/locality (`All Dojos`, `Puri Sadar`, `Konark`, `Pipili`, `Nimapada`), displaying only approved testimonials.
- `DojoDetailModal`: Built on `ModalShell`; renders `detailedOverview`, `trainingDays` & `trainingTimings`, `disciplinesOffered`, linked Coaches (`coachName`, `coachRole`, `disciplinesCoached`, `coachingQualification`, `coachingExperienceYears`, `shortProfile`, `coachPhotograph`), `facilities`, delegates the interactive dojo facility/gallery slider + thumbnails to `DojoFacilityGallerySlider.jsx`, and renders `fullAddress`, `contactPhone`/`contactEmail`, and `mapLocationLink`.
- `DojoFacilityGallerySlider`: Dedicated slider component for dojo facility/training photos and video link preview inside the modal.
- `ExploreDojosPage.jsx`: Wires directory, map, standards, testimonials, and `DojoDetailModal`. Supports `/explore-dojos` and `/dojos/:slug` (pre-opening the matching dojo modal or rendering details).

## Components Involved
- `features/dojos/components/DojoTestimonialsSection.jsx`
- `features/dojos/components/DojoDetailModal.jsx`
- `features/dojos/components/DojoFacilityGallerySlider.jsx`
- `pages/ExploreDojosPage.jsx`
- `App.jsx`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section C)
- All Dojo Details, Coach Information, Dojo-specific Gallery, and Dojo-specific Testimonials fields.

## How It Will Be Implemented
1. Build `DojoTestimonialsSection.jsx`, `DojoFacilityGallerySlider.jsx`, and `DojoDetailModal.jsx` so each file stays cleanly under 200 lines.
2. Create `client/src/pages/ExploreDojosPage.jsx` and wire `/explore-dojos` and `/dojos/:slug` in `App.jsx`.

## Files Created or Modified
- Create: `client/src/features/dojos/components/DojoTestimonialsSection.jsx`
- Create: `client/src/features/dojos/components/DojoFacilityGallerySlider.jsx`
- Create: `client/src/features/dojos/components/DojoDetailModal.jsx`
- Create: `client/src/pages/ExploreDojosPage.jsx`
- Modify: `client/src/App.jsx`

## Dependencies & Acceptance Criteria
- **Dependencies:** M4 Tasks 01–03.
- **Acceptance Criteria:**
  - Clicking `"Coach & Info"` on any dojo opens `DojoDetailModal` with linked coaches, training days/timings, facilities, and photo carousel.
  - Coach private phone/email remain hidden by default unless explicitly permitted.
  - Navigating to `/dojos/:slug` opens the corresponding dojo details cleanly.
