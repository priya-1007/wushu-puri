# M16 — Task 02: Home & About Us Content Screens (`home`, `about`, `partners`, `brochure`)

**Milestone:** M16 — CMS Content Editors: Home, About Us, Dojos & Members  
**Status:** Pending

## What Needs to Be Built
Implement backend controllers/validation and Admin screens for all Home and About narrative sheets:
- Home: `home` (One), `home_cards` (Many), `live_updates` (Many), `about_preview` (One + 4 slides), `testimonials` (Many), `partners` (Many + combined-strip migration handling per `?13`).
- About: `about` (One — Hero, Profile, Mission/Vision, History milestones, Core values, Closing CTA banner), `about_wushu` (One — synced with Discover Wushu pillars), `brochure` (One — exclusive to `/about-us`).

## Acceptance Criteria
- Editing any section in Admin reflects immediately on `/` and `/about-us`, and Testimonials start Hidden until consent is verified.
