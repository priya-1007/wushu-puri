# M8 — Task 01: Gallery Albums & Media Items Data + Service Layer

**Milestone:** M8 — Gallery Page  
**Status:** Completed

## What Needs to Be Built
Create `galleryData.js` and `galleryService.js` managing Gallery Albums / Sub-galleries and Album Media Items (Photographs & Videos) aligned with `DATAFIELD_PURI.docx` Section G.

## Why It Is Required
Separates album collections, photo/video media items, category filtering, and related-event cross-links from UI components, and supplies Home page featured gallery albums dynamically.

## Functionality
- `galleryService.getPublishedAlbums(category)`: Filters `publishAlbum === true`, filters by `albumCategory` (`Championships`, `Events`, `Training Sessions`, `Association Gatherings`, `Media Coverage`, `Other`) or Stitch filter keys, sorts by `displayOrder`.
- `galleryService.getAlbumWithMedia(albumId)`: Joins `AlbumMediaItems` where `parentAlbumId === albumId` sorted by `displayOrder`, and resolves `relatedEvent` via `eventService`.
- `galleryService.getVideoHighlights()`: Returns media items where `mediaType === 'Video'` across published albums.

## Components Involved
- `data/galleryData.js`
- `services/galleryService.js`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section G)
- **Gallery Albums / Sub-galleries:** `albumTitle`, `albumDescription`, `albumCategory` (`Championships`/`Events`/`Training Sessions`/`Association Gatherings`/`Media Coverage`/`Other`), `coverImage`, `albumDate`, `relatedEventId`, `displayOrder`, `publishAlbum`, `showOnHomepage`.
- **Album Media Items:** `parentAlbumId`, `mediaTitle`, `mediaType` (`Photograph`/`Video`), `photographFile`, `videoLink`, `caption`, `alternativeText`, `mediaCredit`, `displayOrder`.

## How It Will Be Implemented
1. Populate `client/src/data/galleryData.js` using Stitch Gallery images, captions, credits, and event links.
2. Create `client/src/services/galleryService.js` and update `homeService.js` to pull featured albums from `galleryService.js`.

## Files Created or Modified
- Create: `client/src/data/galleryData.js`
- Create: `client/src/services/galleryService.js`
- Modify: `client/src/services/homeService.js`

## Dependencies & Acceptance Criteria
- **Dependencies:** M1 Task 02; M6 Task 01.
- **Acceptance Criteria:**
  - Unpublished albums (`publishAlbum === false`) never display.
  - Media items sort strictly by `displayOrder` and carry `alternativeText` + `mediaCredit`.
  - Home page Gallery Preview pulls directly from `galleryService`.
