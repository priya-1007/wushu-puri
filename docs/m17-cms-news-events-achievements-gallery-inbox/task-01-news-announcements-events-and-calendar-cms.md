# m17 — Task 01: News, Announcements, Events, Sub-Events & Calendar CMS

**Milestone:** m17 — Dynamic CMS Editors & Read-Only Visitor Inboxes  
**Status:** Completed

## What Needs to Be Built
Implement Admin screens & server validation using ONLY approved `PERMISSIONS_PURI.docx` words:
- `news` (Many — exact 4 categories `Competition / Training Camp / Selection / Announcements & Notices`, single ISO `publicationDate`, `highlights`, photo gallery, `relatedNoticeIds`/`relatedArticleIds`; video excluded until decided).
- `announcements` (Many — single ISO `noticeDate`, `expiryDisplayUntilDate`, `pinToTop`).
- `event_calendar` (One — Monthly Grid On/Off, List View On/Off, Default filter `All / Upcoming / Past`; strictly NO Week/Agenda views).
- `events` (Many — single `startDate`/`endDate`, past-event Open badge guard & auto-clear, cascade delete/hide warning for sub-events) & `subevents` (Many — enforces `subEventDate` within parent `startDate..endDate`).

## Acceptance Criteria
- Server tests verify past-event `'Open for Entries'` rejection, Sub-event out-of-range date rejection, and News single-date storage.
