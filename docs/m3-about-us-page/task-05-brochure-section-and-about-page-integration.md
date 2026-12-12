# M3 — Task 05: Association Brochure Section, Closing Banner & Page Integration

**Milestone:** M3 — About Us Page  
**Status:** Completed

## What Needs to Be Built
Build `BrochureSection.jsx` (the ONLY place on the website where the Association Brochure appears), `ClosingBannerSection.jsx`, and assemble `AboutUsPage.jsx` wired into `App.jsx` at `/about-us`.

## Why It Is Required
Completes the About Us page and satisfies the requirement that the brochure resides exclusively on the About Us page with a live interactive `BrochureModal` preview and PDF link.

## Functionality
- `BrochureSection` (`id="association-brochure"`): Displays brochure cover preview, title, short description, and `View Brochure` button opening `BrochureModal`.
- `ClosingBannerSection`: Photographic call-to-action banner (`"Begin Your Wushu Journey in Puri"`) linking to `/explore-dojos` and `/contact-us`.
- `AboutUsPage.jsx`: Composes all About sections, manages `selectedMember` and `brochureOpen` state, and handles smooth scrolling for `#about-wushu`, `#hierarchy`, `#members`, and `#association-brochure` URL hashes.

## Components Involved
- `features/about/components/BrochureSection.jsx`
- `features/about/components/ClosingBannerSection.jsx`
- `components/common/BrochureModal.jsx`
- `pages/AboutUsPage.jsx`
- `App.jsx`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section B)
- `brochureTitle`, `brochureCover`, `brochureFileLink`, `shortDescription`, `buttonLabel`.

## How It Will Be Implemented
1. Create `BrochureSection.jsx` and `ClosingBannerSection.jsx`.
2. Create `client/src/pages/AboutUsPage.jsx` (< 120 lines) assembling all sections and modals.
3. Update `/about-us` route in `client/src/App.jsx` to render `<AboutUsPage />` (and handle hash scrolling on route/hash changes).

## Files Created or Modified
- Create: `client/src/features/about/components/BrochureSection.jsx`
- Create: `client/src/features/about/components/ClosingBannerSection.jsx`
- Create: `client/src/pages/AboutUsPage.jsx`
- Modify: `client/src/App.jsx`

## Dependencies & Acceptance Criteria
- **Dependencies:** M3 Tasks 01–04.
- **Acceptance Criteria:**
  - `View Brochure` opens `BrochureModal` exclusively on `/about-us`.
  - Navigating to `/about-us#hierarchy` or `/about-us#about-wushu` from Home scrolls smoothly to the target section.
  - Zero console errors and every file is under 400 lines.
