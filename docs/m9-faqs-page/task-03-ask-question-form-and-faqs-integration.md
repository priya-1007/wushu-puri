# M9 — Task 03: Ask a Question Form & FAQs Page Integration

**Milestone:** M9 — FAQs Page  
**Status:** Completed

## What Needs to Be Built
Build `AskQuestionFormSection.jsx` and assemble `FaqsPage.jsx` wired into `App.jsx` at `/faqs`.

## Why It Is Required
Allows visitors whose questions aren't answered in the FAQ accordion to submit a question directly to the association team with real-time validation and confirmation feedback.

## Functionality
- `AskQuestionFormSection`: Honors `formEnabled`, `nameFieldEnabled`, `emailFieldEnabled`, `questionCategoryOptions`, and `formInstruction`. Displays inline validation errors, disables submit during processing, resets form on success, and renders `confirmationMessage` in an accessible `role="status"` banner.
- `FaqsPage.jsx`: Coordinates filter state, accordion list, and Ask a Question form.

## Components Involved
- `features/faqs/components/AskQuestionFormSection.jsx`
- `pages/FaqsPage.jsx`
- `App.jsx`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section I)
- `formHeading`, `formInstruction`, `questionCategoryOptions`, `emailFieldEnabled`, `nameFieldEnabled`, `confirmationMessage`, `formEnabled`, `visitorName`, `visitorEmail`, `questionText`, `questionTopic`.

## How It Will Be Implemented
1. Build `AskQuestionFormSection.jsx` (< 170 lines) calling `faqService.submitVisitorQuestion`.
2. Create `client/src/pages/FaqsPage.jsx` (< 90 lines) and register `/faqs` in `App.jsx`.

## Files Created or Modified
- Create: `client/src/features/faqs/components/AskQuestionFormSection.jsx`
- Create: `client/src/pages/FaqsPage.jsx`
- Modify: `client/src/App.jsx`

## Dependencies & Acceptance Criteria
- **Dependencies:** M9 Tasks 01–02.
- **Acceptance Criteria:**
  - Submitting a valid question displays `confirmationMessage` and saves the submission via `faqService`.
  - Setting `formEnabled = false` cleanly hides or shows a disabled notice without errors.
