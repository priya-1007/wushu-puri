# m16 — Task 01: Reusable One/Many Editors & Cloudinary Upload Component

**Milestone:** m16 — CMS Content Editors: Home, About Us, Dojos & Members  
**Status:** Completed

## What Needs to Be Built
Build clean reusable admin UI building blocks in `client/src/features/admin/content/`: `OneScreenFormLayout`, `ManyListScreen`, `HideShowActionButton`, `DeleteConfirmModal` (displaying exact cascading consequences), and `CloudinaryImageInput` (`<= 5 MB` upload from device -> WebP `< 200 KB` preview + mandatory alt-text input).

## Key Rules
- Enforce `<word>.view`, `.create`, `.edit`, `.hide`, `.delete` gating on every action.
- Strictly zero `Show`, `Publish`, or `Approval` fields in any form.
- Keep every shared admin component under 400 lines cleanly.

## Acceptance Criteria
- Shared list pagination (20 per page), search, status filter (`All / Shown / Hidden`), and Cloudinary phone-photo upload work cleanly across modules.
