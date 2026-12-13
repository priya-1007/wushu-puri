# M11 — Task 03: Browser End-to-End Functional Verification

**Milestone:** M11 — Cross-Page Integration & End-to-End QA  
**Status:** Pending

## What Needs to Be Built
Start the local Vite dev server and perform live browser verification across all 9 pages, testing every interactive feature, form submission, filter, search, carousel, modal, image load, responsive viewport, and browser console.

## Why It Is Required
Visual and interactive browser testing confirms real-world behavior beyond static compilation — verifying zero runtime console errors, working forms, loaded images, and responsive layouts.

## Functionality
Test in live browser across desktop (`1280x800`), tablet (`768x1024`), and mobile (`375x812`):
1. **Home:** Hero CTAs, Live Updates ticker, About slider (no Brochure!), Discover cards, Achievements slider, Gallery preview, Testimonials carousel, Sponsors.
2. **About Us:** Profile, About Wushu (`#about-wushu`), Mission/Vision, History, Core Values, Hierarchy tree + Member Modal, Brochure section + `BrochureModal`.
3. **Explore Dojos:** Search + locality pills, SVG district map pins synced with filters, Dojo/Coach detail modal + facility gallery slider, Dojo testimonials filter.
4. **News:** Headline ticker, search + category filters, Lead story + grid + Notices panel, News Article Modal with extra photos & related links.
5. **Events:** Calendar month navigation + date selection + All/Upcoming/Past/List toggles, Workshops, Past Events slider, Event Detail + Sub-events Modal, Event Gallery Modal.
6. **Achievements:** Live auto-calculated medal counters, Roll of Honor 2-row filters + reset, Medal Archive search & dropdowns, Spotlights, Recognitions + Cert Modal, Achievement Detail Modal + News/Event cross-links.
7. **Gallery:** Dual hero sliders, category filters, Masonry grid + Action slider, Album Lightbox Modal + thumbnails + keyboard arrows, Video Highlights + Video Preview Modal.
8. **FAQs:** Category pills + search, FAQ accordion toggle, Ask a Question form validation & submission.
9. **Contact Us:** Contact details + social links, Enquiry form validation & submission, Headquarters map section.
10. **Global:** Navbar desktop + `More` dropdown + mobile drawer, dark/light mode toggle persistence, Share button, Footer links, 404 fallback route.

## Components Involved
- Full visitor-facing application (`client/`).

## Relevant Data Fields
- All visitor-facing schemas and submission payloads (`pwa_enquiries`, `pwa_submitted_questions`, `pwa-theme`).

## How It Will Be Implemented
1. Run Vite dev server and inspect all 9 routes via browser subagent / Playwright / live verification.
2. Record test outcomes and update all task statuses in `docs/MILESTONES_INDEX.md` and individual task docs.

## Files Created or Modified
- Update: `docs/MILESTONES_INDEX.md` and task files (`Status: Completed` after verification).

## Dependencies & Acceptance Criteria
- **Dependencies:** M11 Tasks 01–02.
- **Acceptance Criteria:**
  - Zero console errors and zero broken `<img>` tags (`naturalWidth === 0`) across all 9 pages.
  - All forms, modals, filters, carousels, and responsive layouts verified working end-to-end.
