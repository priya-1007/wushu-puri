# M5 — Task 03: Editorial Lead Story, Secondary News Grid & Notices Panel

**Milestone:** M5 — News & Announcements Page  
**Status:** Completed

## What Needs to Be Built
Build `LeadStoryCard.jsx`, `NewsCard.jsx`, and `NoticesPanel.jsx` inside `client/src/features/news/components/`.

## Why It Is Required
Presents the featured lead article prominently, arranges secondary news stories in a responsive 2-column grid, and displays official pinned/active Announcements & Notices with poster previews and document links.

## Functionality
- `LeadStoryCard`: Renders featured story image, category badge, `publicationDate`, `authorSourceCredit`, `headline`, `summary`, and `"Read More"` button.
- `NewsCard`: Renders secondary article cards with hover scale, category pill, date, summary, and `"Read More"` trigger.
- `NoticesPanel`: Displays active official notices (`pinToTop` badge, `noticeCategory`, `noticeDate`, `noticeSummary`, optional `attachmentPoster` preview, and `relatedDocumentLink` / `"View Notice"` modal trigger).

## Components Involved
- `features/news/components/LeadStoryCard.jsx`
- `features/news/components/NewsCard.jsx`
- `features/news/components/NoticesPanel.jsx`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section E)
- `headline`, `summary`, `mainPhotograph`, `publicationDate`, `newsCategory`, `authorSourceCredit`, `featuredArticle`
- `noticeTitle`, `noticeSummary`, `noticeDate`, `noticeCategory`, `attachmentPoster`, `relatedDocumentLink`, `pinToTop`

## How It Will Be Implemented
1. Implement each card/panel component cleanly under 150 lines.
2. When filter results yield zero matches, render `EmptyState` with a reset callback.

## Files Created or Modified
- Create: `client/src/features/news/components/LeadStoryCard.jsx`
- Create: `client/src/features/news/components/NewsCard.jsx`
- Create: `client/src/features/news/components/NoticesPanel.jsx`

## Dependencies & Acceptance Criteria
- **Dependencies:** M5 Tasks 01–02.
- **Acceptance Criteria:**
  - Featured story renders as lead card when present in current filter results.
  - Pinned notices render with clear visual pin badge and accessible links.
