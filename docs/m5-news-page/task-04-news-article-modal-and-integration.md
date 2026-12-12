# M5 — Task 04: Full News Article Modal & Page Integration

**Milestone:** M5 — News & Announcements Page  
**Status:** Completed

## What Needs to Be Built
Build `NewsArticleModal.jsx` (and notice detail view support) and assemble `NewsPage.jsx` wired into `App.jsx` at `/news`.

## Why It Is Required
Allows visitors to read full approved article/notice content, inspect additional photographs, view video highlight links, follow `relevantLink`, and jump directly to related notices or related articles.

## Functionality
- `NewsArticleModal`: Built on `ModalShell`; renders category badge, `publicationDate`, `headline`, `mainPhotograph`, `authorSourceCredit`, full multi-paragraph `fullArticleContent`, `additionalPhotographs` grid, `videoLink` preview card, `relevantLink` CTA, and clickable related articles/notices list.
- `NewsPage.jsx`: Coordinates search, category filter state, lead story + grid + notices panel + modal state. Also reads optional URL search params (e.g., `?article=...`) so links from Achievements or Home can deep-link to an article.

## Components Involved
- `features/news/components/NewsArticleModal.jsx`
- `pages/NewsPage.jsx`
- `components/common/ModalShell.jsx`
- `App.jsx`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section E)
- `headline`, `fullArticleContent`, `mainPhotograph`, `additionalPhotographs`, `publicationDate`, `newsCategory`, `relevantLink`, `videoLink`, `authorSourceCredit`, plus Notice fields when viewing a notice.

## How It Will Be Implemented
1. Build `NewsArticleModal.jsx` (< 180 lines) using `ModalShell`.
2. Build `client/src/pages/NewsPage.jsx` (< 140 lines) and register `/news` in `App.jsx`.

## Files Created or Modified
- Create: `client/src/features/news/components/NewsArticleModal.jsx`
- Create: `client/src/pages/NewsPage.jsx`
- Modify: `client/src/App.jsx`

## Dependencies & Acceptance Criteria
- **Dependencies:** M5 Tasks 01–03.
- **Acceptance Criteria:**
  - Clicking `"Read More"` on any card or ticker opens the full article modal with additional photos, video preview, and clickable related items.
  - Deep link `/news?article=<id>` opens that article automatically.
  - Zero console errors and responsive across all breakpoints.
