# m17 — Task 02: Achievements, Recognitions, Spotlights & Gallery CMS

**Milestone:** m17 — Dynamic CMS Editors & Read-Only Visitor Inboxes  
**Status:** Completed

## What Needs to Be Built
Implement Admin screens & server validation using ONLY approved `PERMISSIONS_PURI.docx` words:
- `achievement_medal_stats` (One — Medal Statistics display configuration with 4 display modes; NO manual medal count fields).
- `achievements` (Many — fixed `Discipline` choice `Taolu / Sanda`, `Related event` linking Tournament filter, optional `externalCompetitionName`, single `competitionDate`, auto medal totals updates on hide/show/delete).
- `recognitions` (Many — includes `eyebrow`, `modalTitle`, `verifiedCertificateItems`, `displayOrder` ascending) & `spotlights` (Many — starts Hidden until consent verified).
- `albums` (Many — exact 4 categories `Training / Competitions / Achievements / Workshops`, Short-text `Season 2025 – 2026` album date) & `gallery_photos` (Many — **photographs ONLY** with `Feature in Hero Slider / Masonry` toggle; video uploads/streaming deferred until decided).

## Acceptance Criteria
- Hiding or deleting an Achievement immediately recalculates public Medal Archive counts; Gallery uploads photos cleanly without video features.
