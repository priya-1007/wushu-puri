# M2 — Task 01: Remove Brochure from Home & Migrate to Feature Folder

**Milestone:** M2 — Home Page Refactor & Dynamic Previews  
**Status:** Completed

## What Needs to Be Built
Move existing Home page components from `client/src/components/home/` into `client/src/features/home/components/`, and **completely remove** the `View Brochure` button and `BrochureModal` from the Home page (`HomePage.jsx` and `AboutAssociationSection.jsx`).

## Why It Is Required
The project specification explicitly states: *"The brochure must appear only on the About Us page, not on the Home page."* Additionally, migrating components into `features/home/components/` aligns the homepage with the feature-based architecture.

## Functionality
- `AboutAssociationSection` renders only the section heading, preview text, primary `"Explore More"` / `"Read More"` button linking to `/about-us`, and the 4-photo `PhotoSlider`.
- No `BrochureModal` state or import remains on `HomePage.jsx`.

## Components Involved
- `features/home/components/HeroSection.jsx`
- `features/home/components/LiveUpdatesTicker.jsx`
- `features/home/components/AboutAssociationSection.jsx`
- `features/home/components/DiscoverPuriWushuSection.jsx`
- `features/home/components/NewsEventsPreviewSection.jsx`
- `features/home/components/AchievementsPreviewSection.jsx`
- `features/home/components/GalleryPreviewSection.jsx`
- `features/home/components/TestimonialsSection.jsx`
- `features/home/components/SponsorsSection.jsx`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section A)
- `About the Association preview`: `sectionHeading`, `previewText`, `previewImage`, `buttonLabel`, `buttonDestination` (`/about-us`).

## How It Will Be Implemented
1. Move Home section components into `client/src/features/home/components/` and remove the old `client/src/components/home/` directory.
2. Remove `onOpenBrochure` prop and the `View Brochure` button from `AboutAssociationSection.jsx`.
3. Remove `brochureOpen` state, `BrochureModal`, and `BROCHURE_DATA` from `HomePage.jsx` (and move `BROCHURE_DATA` to `aboutData.js` / `siteConfigData.js`).

## Files Created or Modified
- Move/Modify: `client/src/features/home/components/*.jsx`
- Delete (after migration): `client/src/components/home/`
- Create/Update: `client/src/pages/HomePage.jsx` (replacing `client/src/pages/Home.jsx`)

## Dependencies & Acceptance Criteria
- **Dependencies:** M1 Tasks 01–03.
- **Acceptance Criteria:**
  - Zero occurrences of `BrochureModal` or `"View Brochure"` on the Home page.
  - Clicking `"Explore More"` in the About Association section navigates to `/about-us`.
  - All existing Stitch homepage visuals and dark/light styles remain intact.
