# M17 — Task 02: Achievements, Recognitions, Spotlights & Gallery CMS

**Milestone:** M17 — Dynamic CMS Editors & Read-Only Visitor Inboxes  
**Status:** Pending

## What Needs to Be Built
Implement Admin screens & server validation for:
- `achievement_medal_stats` (One — Achievements Hero, Roll of Honor / Recognitions / Spotlights headers, 4 Statistic display modes — NO manual medal count fields).
- `achievements` (Many — fixed `Discipline` choice `Taolu / Sanda`, `Related event` linking Tournament filter, optional `externalCompetitionName`, single `competitionDate`, auto medal totals updates on hide/show/delete).
- `recognitions` (Many — includes `eyebrow`, `modalTitle`, `verifiedCertificateItems`, `displayOrder` ascending) & `spotlights` (Many — starts Hidden until consent verified).
- `gallery_header` (One), `albums` (Many — exact 4 categories `Training / Competitions / Achievements / Workshops`, Short-text `Season 2025 – 2026` album date), and `gallery_photos` (Many — `Feature in Hero Slider / Masonry` toggle feeding Gallery top sliders & masonry tiles).

## Acceptance Criteria
- Hiding or deleting an Achievement immediately recalculates public Medal Archive counts; Gallery sliders dynamically pull flagged album photos.
