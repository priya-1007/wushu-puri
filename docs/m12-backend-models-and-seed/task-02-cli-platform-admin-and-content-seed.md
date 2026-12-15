# m12 — Task 02: CLI Platform Admin Bootstrap & Website Content Seed

**Milestone:** m12 — Backend Data Layer, Seeder & Media Upload Adapter  
**Status:** Completed

## What Needs to Be Built
Create idempotent CLI scripts in `server/src/scripts/` to bootstrap the sole protected Platform Admin account and seed initial website content/settings from clean verified datasets (`client/src/data/`).

## Key Rules
- `seedPlatformAdmin.js`: reads `PLATFORM_ADMIN_EMAIL` and `PLATFORM_ADMIN_PASSWORD` at runtime (`min 12 chars`, hashed with `bcryptjs`), sets `isPlatformAdmin: true`, and refuses creating a second Platform Admin account if one already exists.
- `seedInitialWebsiteContent.js`: idempotently populates the `One`, `Many`, `Navbar`, and `Settings` collections without duplicating Logo, Contact, or Footer data.

## Acceptance Criteria
- Running both CLI scripts twice leaves zero duplicate documents (`idempotent`) and exits `0`.
- Password hashes are never logged or exposed in seed output.
