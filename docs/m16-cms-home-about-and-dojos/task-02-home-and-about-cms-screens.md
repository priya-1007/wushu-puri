# m16 — Task 02: Home & About Content Screens (`home`, `live_updates`, `testimonials`, `partners`, `members`, `brochure`)

**Milestone:** m16 — CMS Content Editors: Home, About & Dojos  
**Status:** Completed

## What Needs to Be Built
Implement backend controllers/validation and Admin screens using ONLY approved `PERMISSIONS_PURI.docx` words:
- Home: `home` (One), `live_updates` (Many), `testimonials` (Many), `partners` (Many + combined-strip migration handling per `?13`).
- About: `brochure` (One — exclusive to `/about-us`).

## Acceptance Criteria
- Editing any screen in Admin reflects immediately on `/` and `/about-us`; Testimonials start Hidden until consent is verified; zero extra permission words added.
