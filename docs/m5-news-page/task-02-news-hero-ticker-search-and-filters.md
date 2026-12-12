# M5 — Task 02: News Hero, Headline Ticker, Search & Category Filters

**Milestone:** M5 — News & Announcements Page  
**Status:** Completed

## What Needs to Be Built
Build `NewsHeroSection.jsx`, `NewsTickerBar.jsx`, and `NewsFilterBar.jsx` inside `client/src/features/news/components/`.

## Why It Is Required
Mirrors the Stitch News page header (`"District Updates. Every Victory Shared."`), scrolling breaking-headline ticker bar (clicking any headline opens the article modal), live search bar, and category filter tabs.

## Functionality
- `NewsHeroSection`: Dark-teal editorial hero with `PageHeroWave`.
- `NewsTickerBar`: Continuous horizontal scrolling headline ticker with clickable headlines triggering `onSelectArticle(id)`.
- `NewsFilterBar`: Combines `SearchInput` and `FilterPills` (`All`, `Competition`, `Training Camp`, `Selection`, `Association Update`, `Announcements & Notices`).

## Components Involved
- `features/news/components/NewsHeroSection.jsx`
- `features/news/components/NewsTickerBar.jsx`
- `features/news/components/NewsFilterBar.jsx`
- `components/common/SearchInput.jsx`, `FilterPills.jsx`, `PageHeroWave.jsx`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section E)
- `headline`, `newsCategory`, `noticeCategory`, `publicationDate`, `noticeDate`.

## How It Will Be Implemented
1. Build the 3 small focused components under `client/src/features/news/components/` (< 100 lines each).
2. Reuse `.live-ticker` CSS marquee styling from `App.css` so hover/focus pauses animation cleanly.

## Files Created or Modified
- Create: `client/src/features/news/components/NewsHeroSection.jsx`
- Create: `client/src/features/news/components/NewsTickerBar.jsx`
- Create: `client/src/features/news/components/NewsFilterBar.jsx`

## Dependencies & Acceptance Criteria
- **Dependencies:** M1 Task 01; M5 Task 01.
- **Acceptance Criteria:**
  - Typing in search or clicking category pills filters displayed articles & notices immediately.
  - Clicking a ticker item opens the corresponding article modal.
