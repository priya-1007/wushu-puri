# M2 — Task 03: Home Page Composition & Verification

**Milestone:** M2 — Home Page Refactor & Dynamic Previews  
**Status:** Completed

## What Needs to Be Built
Wire all `features/home/components/*` sections to `homeService.js` and `siteService.js`, assemble `HomePage.jsx`, and verify all homepage interactions, links, and responsive behavior.

## Why It Is Required
Completes the Home page refactor so every section renders dynamic service-backed data while preserving the exact Stitch visual identity and removing the out-of-spec brochure modal from Home.

## Functionality
- `HeroSection`: Renders heading, supporting statement, configurable `heroTextAlignment` (`Left`/`Centre`/`Right`), primary CTA, and conditional secondary CTA (`showSecondaryButton`).
- `LiveUpdatesTicker`: Smooth infinite CSS marquee pausing on hover/focus with clickable links to `/news` or `/events`.
- `AboutAssociationSection`: Renders overview + optional `previewImage` / 4-slide `PhotoSlider` + `/about-us` CTA (no brochure button).
- `DiscoverPuriWushuSection`: Renders About Wushu (Taolu & Sanda pillars, optional `wushuImage`, link to `/about-us#about-wushu`) and Quick Nav 3-card grid (`/about-us#hierarchy`, `/explore-dojos` enriched with live featured dojo count/summary, `/achievements#recognitions`).
- `NewsEventsPreviewSection`: Dynamically previews featured Latest News & Upcoming Events (`showOnHomepage`, `numberOfItemsToShow`) with links to `/news` and `/events`.
- `AchievementsPreviewSection`: Renders Pride of Puri feature card + podium `PhotoSlider` + `/achievements` CTA.
- `GalleryPreviewSection`: Renders featured albums linked to `/gallery`.
- `TestimonialsSection`: Interactive multi-card carousel with pause-on-hover, prev/next arrows, and pagination dots.
- `SponsorsSection`: Renders partner/sponsor strip & links.

## Components Involved
- `pages/HomePage.jsx`
- All 9 components inside `features/home/components/`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section A)
- All Section A fields across Hero, Quick Nav, Live Updates, About Preview, About Wushu Preview, News/Events Previews, Featured Dojos, Featured Achievements, Gallery Preview, Testimonials, and Partners/Sponsors.

## How It Will Be Implemented
1. Update each component in `features/home/components/` to consume props or `homeService` / `siteService` cleanly.
2. Compose `client/src/pages/HomePage.jsx` (under 60 lines).
3. Update `App.jsx` `/` route to render `HomePage`.

## Files Created or Modified
- Modify: `client/src/features/home/components/*.jsx`
- Modify: `client/src/pages/HomePage.jsx`
- Modify: `client/src/App.jsx`

## Dependencies & Acceptance Criteria
- **Dependencies:** M2 Tasks 01–02.
- **Acceptance Criteria:**
  - All 9 homepage sections render without console errors across 375px, 768px, and 1280px viewports.
  - All CTA links and quick nav cards navigate to their target routes/hash anchors.
  - Sliders auto-advance, pause on hover, and respond to prev/next/dot controls.
  - Confirmed: No Brochure button or modal on Home Page.
