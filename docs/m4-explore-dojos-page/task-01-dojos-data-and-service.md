# M4 — Task 01: Dojos, Coaches & Testimonials Data + Service Layer

**Milestone:** M4 — Explore Dojos Page  
**Status:** Completed

## What Needs to Be Built
Create `dojosData.js` and `dojoService.js` representing the Puri District Dojo Directory, Dojo Details, District Map Display config, linked Coach Information, Dojo-specific Gallery items, and Dojo-specific Testimonials.

## Why It Is Required
`DATAFIELD_PURI.docx` Section C defines multiple interrelated records per training centre (`Dojo` -> `Coaches`, `DojoGalleryItems`, `DojoTestimonials`), plus privacy rules for coach contacts (`private by default`).

## Functionality
- `dojoService.getPublishedDojos({ locality, query })`: Filters `publishListing === true`, matches locality (`Puri Sadar`, `Konark`, `Pipili`, `Nimapada`, `Other`) and `searchKeywords` / `centreName` / `address`, sorted by `displayOrder`.
- `dojoService.getDojoDetailsBySlugOrId(idOrSlug)`: Returns full Dojo record, linked Coaches (`showCoachProfile === true`, stripping private `contactPhone` / `contactEmail` unless `showContactPublicly === true`), Dojo Gallery items sorted by `displayOrder`, and approved Testimonials (`approvedForPublication === true`).
- `dojoService.getDistrictMapConfig()`: Returns `mapSectionHeading`, `showDistrictMap`, and mappable dojos (`showOnDistrictMap === true`).
- `dojoService.getDojoTestimonials(localityOrDojoId)`: Returns approved testimonials filterable by dojo/locality.

## Components Involved
- `data/dojosData.js`
- `services/dojoService.js`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section C)
- **Dojo Directory / Details:** `centreName`, `shortOverview`, `detailedOverview`, `address`, `fullAddress`, `locationLocality`, `searchKeywords`, `cardPhotograph`, `contactPhone`, `contactEmail`, `mapLocationLink`, `disciplinesOffered` (`Taolu`/`Sanda`/`Both`/`Other`), `trainingDays`, `trainingTimings`, `facilities`, `facilityPhotographs`, `featuredOnDirectory`, `showOnDistrictMap`, `mapMarkerLabel`, `detailPageDestination`, `displayOrder`, `publishListing`.
- **District Map Display:** `mapSectionHeading`, `showDistrictMap`.
- **Coach Information:** `coachName`, `coachRole`, `trainingCentreId`, `disciplinesCoached`, `coachingQualification`, `coachingExperienceYears`, `shortProfile`, `coachPhotograph`, `contactPhone` (private default), `contactEmail` (private default), `showCoachProfile`, `displayOrder`.
- **Dojo Gallery & Testimonials:** `galleryItemTitle`, `mediaThumbnail`, `additionalPhotographs`, `videoLink`, `mediaType`, `displayOrder`; `personDisplayName`, `role`, `testimonialText`, `photograph`, `approvedForPublication`.

## How It Will Be Implemented
1. Populate `client/src/data/dojosData.js` using the Stitch Explore Dojos data & placeholders (`[Puri Sadar Central Dojo]`, `[Konark Coastal Wushu Centre]`, `[Pipili Youth Wushu Academy]`, `[Nimapada Sanda Combat Hall]`).
2. Implement `client/src/services/dojoService.js` with filtering, coach linking, and privacy-safe contact projection.

## Files Created or Modified
- Create: `client/src/data/dojosData.js`
- Create: `client/src/services/dojoService.js`

## Dependencies & Acceptance Criteria
- **Dependencies:** M1 Tasks 01–02.
- **Acceptance Criteria:**
  - Filtering by locality or keyword returns matching published dojos sorted by `displayOrder`.
  - Coaches with `showCoachProfile === false` are excluded; private coach contacts are hidden unless explicitly permitted.
  - Testimonials only appear when `approvedForPublication === true`.
