# M9 — Task 02: FAQs Hero, Category Pills, Search & Accordion List

**Milestone:** M9 — FAQs Page  
**Status:** Completed

## What Needs to Be Built
Build `FaqsHeroSection.jsx`, `FaqFilterBar.jsx`, and `FaqAccordionList.jsx` inside `client/src/features/faqs/components/`.

## Why It Is Required
Provides visitors with fast self-service answers grouped by category and searchable by keyword, rendered in Stitch's numbered accordion list.

## Functionality
- `FaqsHeroSection`: Dark-teal hero (`"Frequently Asked Questions"`) with `PageHeroWave`.
- `FaqFilterBar`: Category filter pills (`All`, `Admissions & Training`, `Competitions & Trials`, `Dojos & Timings`, `Governance & Affiliation`) + `SearchInput`.
- `FaqAccordionList`: Expandable/collapsible Q&A items with `aria-expanded`, `aria-controls`, category badge, numbered prefix (`01`, `02`, ...), smooth toggle icon (`add`/`remove`), and `EmptyState` fallback with reset button.

## Components Involved
- `features/faqs/components/FaqsHeroSection.jsx`
- `features/faqs/components/FaqFilterBar.jsx`
- `features/faqs/components/FaqAccordionList.jsx`
- `components/common/FilterPills.jsx`, `SearchInput.jsx`, `EmptyState.jsx`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section I)
- `question`, `answer`, `faqCategory`, `displayOrder`.

## How It Will Be Implemented
1. Build the 3 focused components (< 120 lines each).
2. Default the first visible FAQ item to expanded (`aria-expanded="true"`) on initial load matching Stitch behavior.

## Files Created or Modified
- Create: `client/src/features/faqs/components/FaqsHeroSection.jsx`
- Create: `client/src/features/faqs/components/FaqFilterBar.jsx`
- Create: `client/src/features/faqs/components/FaqAccordionList.jsx`

## Dependencies & Acceptance Criteria
- **Dependencies:** M1 Task 01; M9 Task 01.
- **Acceptance Criteria:**
  - Category pills and search input filter FAQ items accurately.
  - Accordion items expand/collapse cleanly via mouse click and keyboard Enter/Space.
