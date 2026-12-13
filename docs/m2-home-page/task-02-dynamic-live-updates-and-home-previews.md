# M2 — Task 02: Dynamic Live Updates & Homepage Previews Service

**Milestone:** M2 — Home Page Refactor & Dynamic Previews  
**Status:** Completed

## What Needs to Be Built
Create `homeService.js` and update `homeData.js` and `siteService.js` so that homepage previews and the Live Updates ticker dynamically derive records from the canonical page datasets (`newsData`, `eventsData`, `dojosData`, `achievementsData`, `galleryData`) rather than static duplicated arrays.

## Why It Is Required
`DATAFIELD_PURI.docx` specifies that Home page sections (`Live updates`, `Latest News preview`, `Upcoming Events preview`, `Featured Dojos`, `Featured Achievements`, `Gallery preview`) reference original records from their respective pages and honor `showOnHomepage`, `displayOrder`, and `numberOfItemsToShow`.

## Functionality
- **Live Updates Ticker (`siteService.getLiveUpdates`):**
  - Supports `updateSource`: `'Automatic'` (pulls published News & active/unexpired Announcements where `showInTicker` applies) or `'Manual'` (`manualTickerMessage`).
  - Includes `headerMessage` in the ticker only if `alsoShowHeaderMessageInLiveUpdates === true`.
  - Filters by optional `startDisplayDate` / `endDisplayDate` and sorts by `displayPriority`.
- **Homepage Dynamic Previews (`homeService.js`):**
  - `getHomeHero()`, `getAboutPreview()`, `getWushuPreview()`, `getQuickNavCards()` (sorted by `displayOrder`, `showCard === true`).
  - `getFeaturedNewsPreview(limit)` & `getFeaturedEventsPreview(limit)` pulling records with `showOnHomepage` / published status.
  - `getFeaturedDojosPreview(limit)`, `getFeaturedAchievementsPreview(limit)`, `getFeaturedGalleryAlbums(limit)`.
  - `getHomeTestimonials()` (where `showTestimonialOnHomepage === true`, grouped into carousel slides) and `getPartnersAndSponsors()` (where `showLogo === true`, sorted by `displayOrder`).

## Components Involved
- `services/homeService.js`
- `services/siteService.js` (ticker aggregation)
- `data/homeData.js`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section A)
- Hero (`heroHeading`, `supportingStatement`, `heroBackgroundVisual`, `primaryButtonLabel`, `primaryButtonDestination`, `secondaryButtonLabel`, `secondaryButtonDestination`, `heroTextAlignment`, `showSecondaryButton`)
- Quick navigation cards (`cardTitle`, `cardDescription`, `cardImage`, `cardDestination`, `displayOrder`, `showCard`)
- Live updates (`tickerMessage`, `relatedDestination`, `messageCategory`, `displayPriority`, `showInTicker`, `startDisplayDate`, `endDisplayDate`, `updateSource`, `manualTickerMessage`, `automaticallyIncludeNewPublishedUpdates`)
- Previews (`sectionHeading`, `previewOrder`/`displayOrder`, `showOnHomepage`, `viewAllButtonLabel`, `viewAllDestination`, `numberOfItemsToShow`)
- Testimonials (`personDisplayName`, `roleLabel`, `testimonialText`, `profilePhotograph`, `displayOrder`, `showTestimonialOnHomepage`)
- Partners & Sponsors (`partnerSponsorName`, `logo`, `websiteLink`, `partnerType`, `displayOrder`, `showLogo`)

## How It Will Be Implemented
1. Restructure `client/src/data/homeData.js` to store Home configuration objects (hero, previews config, quick nav cards, home testimonials, partners/sponsors) aligned with Section A fields.
2. Implement `client/src/services/homeService.js` querying `homeData.js` plus published records from `newsData`, `eventsData`, `dojosData`, `achievementsData`, and `galleryData` (with safe empty fallbacks until later page datasets are populated, or scaffolding initial data references cleanly).
3. Update `siteService.js` with `getLiveUpdates()` implementing automatic + manual ticker merging.

## Files Created or Modified
- Modify: `client/src/data/homeData.js`
- Create: `client/src/services/homeService.js`
- Modify: `client/src/services/siteService.js`

## Dependencies & Acceptance Criteria
- **Dependencies:** M1 Tasks 02–03; M2 Task 01.
- **Acceptance Criteria:**
  - `getLiveUpdates()` merges published News/Announcements with manual items sorted by priority and respects `alsoShowHeaderMessageInLiveUpdates`.
  - Preview getters honor `showOnHomepage === true` and `numberOfItemsToShow`.
  - Testimonials and Partners filter by visibility flags and sort by `displayOrder`.
