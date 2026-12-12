# M11 — Task 01: Cross-Page Links & Data Relationships Audit

**Milestone:** M11 — Cross-Page Integration & End-to-End QA  
**Status:** Completed

## What Needs to Be Built
Audit and verify every cross-page link, hash anchor, query deep-link, and relational data lookup across all 9 visitor-facing pages.

## Why It Is Required
Ensures the website functions as a unified, cohesive application where Home previews, Achievements, Gallery, Events, Dojos, and News link seamlessly to canonical detail views and never hit dead routes.

## Functionality
Verify:
- Navbar & Footer links -> all 9 routes (`/`, `/about-us`, `/explore-dojos`, `/news`, `/events`, `/achievements`, `/gallery`, `/faqs`, `/contact-us`).
- Home Quick Nav & Previews -> `/about-us#hierarchy`, `/about-us#about-wushu`, `/explore-dojos`, `/achievements#recognitions`, `/news`, `/events`, `/gallery`.
- Brochure appears **only** on `/about-us` (`#association-brochure`), never on `/`.
- Achievements `relatedNewsArticle` -> `/news?article=<id>` and `relatedEvent` -> `/events?event=<id>`.
- Gallery album `relatedEvent` -> `/events?event=<id>`.
- Auto-calculations: Live Updates ticker pulling published News & active Announcements; Medal Statistics matching published Achievement counts; `competitionYear` derived from `competitionDate`; `HierarchyTree` built from `reportsTo`.

## Components Involved
- `App.jsx`, all `pages/*.jsx`, all `services/*.js`.

## Relevant Data Fields
- All cross-entity relational IDs (`reportsTo`, `trainingCentreId`, `parentEventId`, `relatedEventId`, `relatedNewsArticleId`, `parentAlbumId`).

## How It Will Be Implemented
1. Run an automated/manual link & route audit script checking all `<Link to=...>`, `href`, and query param handlers.
2. Verify hash scrolling behavior on initial load and route transitions.

## Files Created or Modified
- Audit/Fix any broken link or hash-scroll edge cases across `client/src/`.

## Dependencies & Acceptance Criteria
- **Dependencies:** M1–M10 completed.
- **Acceptance Criteria:**
  - Zero broken internal links or 404s from any navigation or card CTA.
  - All deep-links (`?article=`, `?event=`, `#hierarchy`, `#about-wushu`, `#recognitions`) resolve directly to the expected section/modal.
