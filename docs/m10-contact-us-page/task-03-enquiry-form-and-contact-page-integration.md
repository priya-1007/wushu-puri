# M10 — Task 03: Enquiry Form & Contact Us Page Integration

**Milestone:** M10 — Contact Us Page  
**Status:** Completed

## What Needs to Be Built
Build `EnquiryFormCard.jsx` and assemble `ContactUsPage.jsx` wired into `App.jsx` at `/contact-us`.

## Why It Is Required
Provides a fully functional visitor enquiry form (`General Enquiry`, `Training Information`, `Competition Information`, `Association Membership`, `Get Your Dojo Featured`, `Other`) with validation, privacy consent, and confirmation feedback.

## Functionality
- `EnquiryFormCard`: Honors `formEnabled`, `formHeading`, `introductoryInstruction`, `phoneFieldEnabled`, `showPreferredContactMethodField`, `enquiryTopicOptions`, `preferredContactMethodOptions`, and `privacyConsentWording`. Validates fields inline, persists submissions via `contactService.submitEnquiry`, resets form inputs, and shows `confirmationMessage` in a `role="status"` banner.
- `ContactUsPage.jsx`: Assembles Hero + 2-column Contact Details & Enquiry Form + Location Map.

## Components Involved
- `features/contact/components/EnquiryFormCard.jsx`
- `pages/ContactUsPage.jsx`
- `App.jsx`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section H)
- All Contact Form Configuration and Visitor Enquiry Form Submissions fields.

## How It Will Be Implemented
1. Build `EnquiryFormCard.jsx` (< 200 lines) with accessible labels, error hints, and disabled submit state during submission.
2. Create `client/src/pages/ContactUsPage.jsx` (< 80 lines) and register `/contact-us` in `App.jsx`.

## Files Created or Modified
- Create: `client/src/features/contact/components/EnquiryFormCard.jsx`
- Create: `client/src/pages/ContactUsPage.jsx`
- Modify: `client/src/App.jsx`

## Dependencies & Acceptance Criteria
- **Dependencies:** M10 Tasks 01–02.
- **Acceptance Criteria:**
  - Submitting valid enquiry details shows `confirmationMessage` and persists record in `localStorage`.
  - Invalid inputs or unchecked consent display clear validation messages without page reload.
  - Clicking `"Join Us"` in the Navbar navigates smoothly to `/contact-us`.
