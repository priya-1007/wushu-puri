# M5 — Task 01: News Articles & Announcements/Notices Data + Service Layer

**Milestone:** M5 — News & Announcements Page  
**Status:** Completed

## What Needs to Be Built
Create `newsData.js` and `newsService.js` storing News Articles and Announcements / Notices aligned with `DATAFIELD_PURI.docx` Section E.

## Why It Is Required
Separates editorial news articles and official association notices from UI components, enables Home page Live Updates and News previews to pull dynamically from canonical records, and handles expiry-date filtering and `pinToTop` ordering.

## Functionality
- `newsService.getPublishedNews({ category, query })`: Filters `publishArticle === true`, matches `newsCategory` (`Competition`, `Training Camp`, `Selection`, `Association Update`, `General`) or grouped filter (`All`, `News`, `Announcements`, `Important Updates`), searches headline/summary/content/author, sorts newest first with `featuredArticle` surfaced for lead story.
- `newsService.getActiveNotices({ category, query })`: Filters `publishNotice === true` and checks `expiryDisplayUntilDate` against current date, sorts `pinToTop === true` first then newest `noticeDate`.
- `newsService.getNewsById(id)` & `getRelatedNewsAndNotices(article)`.

## Components Involved
- `data/newsData.js`
- `services/newsService.js`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section E)
- **News Articles:** `headline`, `summary`, `fullArticleContent`, `mainPhotograph`, `additionalPhotographs`, `publicationDate`, `newsCategory` (`Competition`/`Training Camp`/`Selection`/`Association Update`/`General`), `relevantLink`, `videoLink`, `authorSourceCredit`, `featuredArticle`, `publishArticle`, `showOnHomepage`.
- **Announcements / Notices:** `noticeTitle`, `noticeSummary`, `noticeContent`, `noticeDate`, `noticeCategory` (`Announcement`/`Registration`/`Selection`/`Important Notice`/`Other`), `attachmentPoster`, `relatedDocumentLink`, `expiryDisplayUntilDate`, `pinToTop`, `publishNotice`.

## How It Will Be Implemented
1. Create `client/src/data/newsData.js` using Stitch News copy & placeholders (no invented official events/claims).
2. Create `client/src/services/newsService.js` and update `siteService.js` / `homeService.js` to import live news/notices from `newsService.js`.

## Files Created or Modified
- Create: `client/src/data/newsData.js`
- Create: `client/src/services/newsService.js`
- Modify: `client/src/services/siteService.js`
- Modify: `client/src/services/homeService.js`

## Dependencies & Acceptance Criteria
- **Dependencies:** M1 Task 02; M2 Task 02.
- **Acceptance Criteria:**
  - Unpublished (`publishArticle === false` / `publishNotice === false`) and expired notices are automatically excluded.
  - Pinned notices (`pinToTop === true`) always sort above unpinned notices.
  - Home Live Updates ticker automatically reflects published articles/notices.
