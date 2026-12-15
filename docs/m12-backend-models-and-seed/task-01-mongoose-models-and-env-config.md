# m12 — Task 01: Mongoose Models & Environment Configuration

**Milestone:** m12 — Backend Data Layer, Seeder & Media Upload Adapter  
**Status:** Completed

## What Needs to Be Built
Define validated Mongoose schemas inside `server/src/models/` for users, dynamic roles, all Part A/B content records, visitor submissions, and Platform Admin website settings, plus strict environment startup validation in `server/src/config/env.js`.

## Key Schema & Business Rules
- No `Show`, `Publish`, or `Approval` fields: every `Many` content model uses a boolean `isHidden` (starting `true` or `false` per sheet specification) toggled solely via `<word>.hide`.
- One real ISO `Date` per dated item (`publicationDate`, `noticeDate`, `startDate`, `endDate`, `subEventDate`, `competitionDate`) — no duplicate manual display-date fields.
- Shared sources stored once: single `navbar_logo` record, single `association_address` (with office contacts & social links) and `location` records, and `RoleModel` storing arbitrary `name`, `description`, and lowercase `permissions: string[]` matching `PERMISSIONS_PURI.docx`.
- Keep every schema file under 400 lines.

## Acceptance Criteria
- Server fails cleanly with an actionable message if required env variables (`MONGODB_URI`, `AUTH_TOKEN_SECRET`) are missing.
- All schema indexes (slug uniqueness, `parentEventId`, `parentAlbumId`, `trainingCentreId`) and validation unit tests pass under `cd server && npm run ci`.
