# M8 — Task 02: Gallery Hero Sliders, Category Filters & Masonry Grid

**Milestone:** M8 — Gallery Page  
**Status:** Completed

## What Needs to Be Built
Build `GalleryHeroSection.jsx`, `GalleryFilterBar.jsx`, `FeaturedActionSlider.jsx`, and `MasonryPhotoSection.jsx` inside `client/src/features/gallery/components/`.

## Why It Is Required
Recreates the Stitch Gallery aesthetic: dual photographic hero banner (`"Moments in Motion"`), category filter pills, vertical featured action photo slider, and responsive masonry-style album/photo collection grid.

## Functionality
- `GalleryHeroSection`: Dual animated/sliding photographic hero showcase with `"Moments in Motion"` headline.
- `GalleryFilterBar`: Uses `FilterPills` to filter albums/photos by category (`All`, `Championships`, `Events`, `Training Sessions`, `Association Gatherings`, `Media Coverage`).
- `FeaturedActionSlider`: Vertical action highlight slider with prev/next buttons, category tag, title, and pagination dots.
- `MasonryPhotoSection`: Responsive masonry-style layout mixing tall action slider + wide arena shots + 2-column paired frames + album cards; clicking any album/photo opens `AlbumLightboxModal`.

## Components Involved
- `features/gallery/components/GalleryHeroSection.jsx`
- `features/gallery/components/GalleryFilterBar.jsx`
- `features/gallery/components/FeaturedActionSlider.jsx`
- `features/gallery/components/MasonryPhotoSection.jsx`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section G)
- `albumTitle`, `albumDescription`, `albumCategory`, `coverImage`, `albumDate`, `photographFile`, `alternativeText`.

## How It Will Be Implemented
1. Build the 4 focused components (< 160 lines each) preserving Stitch visual proportions and dark/light borders.
2. Connect category filtering smoothly without layout jumps or broken image fallbacks.

## Files Created or Modified
- Create: `client/src/features/gallery/components/GalleryHeroSection.jsx`
- Create: `client/src/features/gallery/components/GalleryFilterBar.jsx`
- Create: `client/src/features/gallery/components/FeaturedActionSlider.jsx`
- Create: `client/src/features/gallery/components/MasonryPhotoSection.jsx`

## Dependencies & Acceptance Criteria
- **Dependencies:** M1 Task 01; M8 Task 01.
- **Acceptance Criteria:**
  - Category pills filter displayed albums and masonry items cleanly.
  - Action slider prev/next/dot controls cycle smoothly.
