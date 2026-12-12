# M9 — Task 01: FAQs Data & Visitor Question Submission Service

**Milestone:** M9 — FAQs Page  
**Status:** Completed

## What Needs to Be Built
Create `faqsData.js` and `faqService.js` covering Frequently Asked Questions, Ask a Question Form Configuration, and Visitor-Submitted Questions persistence/validation aligned with `DATAFIELD_PURI.docx` Section I.

## Why It Is Required
Supports category filtering, keyword search over published FAQs, configuration-driven Ask a Question form behavior, and persistent visitor question submission without any admin UI.

## Functionality
- `faqService.getPublishedFaqs({ category, query })`: Filters `publishAnswer === true`, matches `faqCategory` (`Admissions & Training`, `Competitions & Trials`, `Dojos & Timings`, `Governance & Affiliation`), searches `question` and `answer`, sorts by `displayOrder`.
- `faqService.getQuestionFormConfig()`: Returns `formHeading`, `formInstruction`, `questionCategoryOptions`, `emailFieldEnabled`, `nameFieldEnabled`, `confirmationMessage`, `formEnabled`.
- `faqService.submitVisitorQuestion(payload)`: Validates required fields (`visitorEmail`, `questionText`, and optional `visitorName` / `questionTopic` per config), appends immutable submission record with timestamp to `localStorage` (`pwa_submitted_questions`), and returns configured `confirmationMessage`.

## Components Involved
- `data/faqsData.js`
- `services/faqService.js`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section I)
- **Frequently Asked Questions:** `question`, `answer`, `faqCategory`, `displayOrder`, `publishAnswer`.
- **Ask a Question Form Config:** `formHeading`, `formInstruction`, `questionCategoryOptions`, `emailFieldEnabled`, `nameFieldEnabled`, `confirmationMessage`, `formEnabled`.
- **Visitor-submitted Questions:** `visitorName`, `visitorEmail`, `questionText`, `questionTopic`.

## How It Will Be Implemented
1. Populate `client/src/data/faqsData.js` with Stitch FAQ items and form config.
2. Implement `client/src/services/faqService.js` using `apiClient.js` for local submission persistence and validation.

## Files Created or Modified
- Create: `client/src/data/faqsData.js`
- Create: `client/src/services/faqService.js`

## Dependencies & Acceptance Criteria
- **Dependencies:** M1 Task 02.
- **Acceptance Criteria:**
  - Unpublished FAQs (`publishAnswer === false`) are hidden.
  - Validation rejects invalid email or empty question text with field-level error messages.
  - Valid submissions persist in `localStorage` without mutating published FAQ records.
