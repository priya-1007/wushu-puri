# M8 — Task 03: Video Highlights Carousel & Photo/Video Lightbox Modals

**Milestone:** M8 — Gallery Page  
**Status:** Completed

## What Needs to Be Built
Build `VideoHighlightsSection.jsx`, `AlbumLightboxModal.jsx`, and `VideoPreviewModal.jsx` inside `client/src/features/gallery/components/`.

## Why It Is Required
Enables visitors to browse multi-photo albums inside an interactive lightbox modal (showing `albumDate`, `relatedEvent` link, `caption`, `alternativeText`, `mediaCredit`, and thumbnail strip) and watch/preview Video Highlights reels.

## Functionality
- `VideoHighlightsSection` (`id="video-highlights"`): Dark-teal carousel showcasing video highlight cards with prev/next arrows, slide dots, and click-to-play `VideoPreviewModal`.
- `AlbumLightboxModal`: Built on `ModalShell`; displays `albumCategory`, `albumTitle`, `albumDescription`, `albumDate`, clickable `relatedEvent` link (`/events?event=...`), active photo stage with prev/next keyboard & button navigation, `caption`, `mediaCredit`, photo counter (`1 / N`), and clickable thumbnail strip.
- `VideoPreviewModal`: Built on `ModalShell`; renders video embed/player or simulated reel preview with poster, play/pause toggle, progress bar, and Prev Reel / Next Reel navigation.

## Components Involved
- `features/gallery/components/VideoHighlightsSection.jsx`
- `features/gallery/components/AlbumLightboxModal.jsx`
- `features/gallery/components/VideoPreviewModal.jsx`
- `components/common/ModalShell.jsx`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section G)
- `albumTitle`, `albumDescription`, `albumDate`, `relatedEventId`, `mediaTitle`, `mediaType`, `photographFile`, `videoLink`, `caption`, `alternativeText`, `mediaCredit`.

## How It Will Be Implemented
1. Build `VideoHighlightsSection.jsx`, `AlbumLightboxModal.jsx`, and `VideoPreviewModal.jsx` (< 200 lines each).
2. Add ArrowLeft/ArrowRight keyboard support inside `AlbumLightboxModal` alongside Escape to close.

## Files Created or Modified
- Create: `client/src/features/gallery/components/VideoHighlightsSection.jsx`
- Create: `client/src/features/gallery/components/AlbumLightboxModal.jsx`
- Create: `client/src/features/gallery/components/VideoPreviewModal.jsx`

## Dependencies & Acceptance Criteria
- **Dependencies:** M1 Task 01; M8 Tasks 01–02.
- **Acceptance Criteria:**
  - Lightbox modal cycles through all album photos via arrows, thumbnails, and keyboard left/right keys.
  - Related event link navigates to `/events?event=<id>`.
  - Video preview modal supports Play/Pause and Prev/Next reel switching.
