# M11 — Task 02: Responsive, Accessibility, Image & Build Audit

**Milestone:** M11 — Cross-Page Integration & End-to-End QA  
**Status:** Completed

## What Needs to Be Built
Audit file sizes (`< 400 lines` per file), run `npm run lint` (`oxlint`) and `npm run build` (`vite build`), and verify all images, SVG icons, dark/light contrast, keyboard navigation, and responsive layouts across mobile, tablet, and desktop breakpoints.

## Why It Is Required
Guarantees production-grade code cleanliness, modularity, zero build/lint errors, no broken images, and responsive accessibility across devices.

## Functionality
- Line-count check across `client/src/**/*.{js,jsx}` ensuring every file stays strictly under 400 lines.
- `oxlint` lint pass and `vite build` production bundle verification.
- Image fallback / `onError` and `alt` attribute audit across all datasets and components.
- Light/Dark mode contrast and ARIA attributes audit (`aria-expanded`, `aria-pressed`, `role="dialog"`, `aria-modal="true"`).

## Components Involved
- Entire `client/src/` codebase.

## Relevant Data Fields
- All `alternativeText` / `alt` fields and image URLs across `client/src/data/*`.

## How It Will Be Implemented
1. Run line-count script on `client/src/` and split any file approaching 400 lines.
2. Run `npm run lint` and `npm run build` inside `client/`.
3. Inspect image URLs and add clean image fallback handling if needed.

## Files Created or Modified
- Minor cleanup/fixes if any lint, line-count, or accessibility issue is detected.

## Dependencies & Acceptance Criteria
- **Dependencies:** M11 Task 01.
- **Acceptance Criteria:**
  - Every file in `client/src/` is `< 400` lines.
  - `npm run lint` passes with 0 errors.
  - `npm run build` completes cleanly with 0 errors.
