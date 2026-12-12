# M1 — Task 01: Feature-Based Folder Structure & Shared UI Primitives

**Milestone:** M1 — Architecture, Shared UI, Data Layer & Global Shell  
**Status:** Completed

## What Needs to Be Built
Establish the feature-based directory structure inside `client/src/` (`features/`, `components/common/`, `data/`, `services/`, `pages/`) and create reusable shared UI primitives (`ModalShell`, `FilterPills`, `SearchInput`, `EmptyState`, `PageHeroWave`) alongside existing shared primitives (`Button`, `SectionHeading`, `PhotoSlider`, `BrochureModal`).

## Why It Is Required
All 9 public pages share consistent Stitch visual patterns: curved Temple-Gold hero wave transitions, category filter pills, search inputs, empty filter states, and accessible modal dialogs. Extracting these once prevents code duplication and ensures every component file remains strictly under 400 lines.

## Functionality
- `ModalShell`: Accessible modal dialog container with Escape-key closing, backdrop click closing, body scroll lock, ARIA role/labels, and themed header/close button.
- `FilterPills`: Accessible button group (`aria-pressed` / `aria-selected`) supporting single-select category or locality filtering in light and dark modes.
- `SearchInput`: Debounce-friendly controlled search input with leading `search` icon and optional clear button.
- `EmptyState`: Consistent empty-result state with icon, message, and optional reset button.
- `PageHeroWave`: Reusable curved Temple-Gold SVG wave transition bridging dark hero sections into `sand-ivory` or `surface` sections.

## Components Involved
- `ModalShell.jsx`
- `FilterPills.jsx`
- `SearchInput.jsx`
- `EmptyState.jsx`
- `PageHeroWave.jsx`
- `Button.jsx`, `SectionHeading.jsx`, `PhotoSlider.jsx` (existing, retained in `components/common/`)

## Relevant Data Fields
- Supports shared UI rendering for fields across all sections of `DATAFIELD_PURI.docx`, including `emptyStateMessage` (Event Calendar) and modal previews (Brochure, Members, Dojos, News, Events, Achievements, Gallery).

## How It Will Be Implemented
1. Create directory structure under `client/src/`: `features/` (9 feature folders), `services/`, `data/`, `components/common/`, and `pages/`.
2. Implement `ModalShell.jsx` extracting the scroll-lock + Escape-key + backdrop logic currently inside `BrochureModal.jsx`.
3. Refactor `BrochureModal.jsx` to compose `ModalShell.jsx`.
4. Implement `FilterPills.jsx`, `SearchInput.jsx`, `EmptyState.jsx`, and `PageHeroWave.jsx` using Stitch Tailwind tokens (`deep-dark-teal`, `temple-gold`, `sand-ivory`, `outline`, `outline-dark`).

## Files Created or Modified
- Create: `client/src/components/common/ModalShell.jsx`
- Create: `client/src/components/common/FilterPills.jsx`
- Create: `client/src/components/common/SearchInput.jsx`
- Create: `client/src/components/common/EmptyState.jsx`
- Create: `client/src/components/common/PageHeroWave.jsx`
- Modify: `client/src/components/common/BrochureModal.jsx`

## Dependencies & Acceptance Criteria
- **Dependencies:** Existing Tailwind theme in `client/tailwind.config.js`.
- **Acceptance Criteria:**
  - All 5 new shared components render in both light and dark modes without console warnings.
  - `ModalShell` traps focus ergonomics cleanly (Esc closes, backdrop click closes, body scroll restores on unmount).
  - Every file created or modified is under 400 lines.
