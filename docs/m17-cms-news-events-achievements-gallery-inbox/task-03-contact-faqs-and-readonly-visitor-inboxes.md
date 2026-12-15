# m17 — Task 03: Contact, FAQs Config & Read-Only Visitor Inboxes

**Milestone:** m17 — Dynamic CMS Editors & Read-Only Visitor Inboxes  
**Status:** Completed

## What Needs to Be Built
Implement Admin screens using ONLY approved `PERMISSIONS_PURI.docx` words plus the strictly read-only Visitor Inboxes:
- Contact & FAQs config/content: `association_address` (One), `location` (One), `send_enquiry` (One — `'Send a Message'` / `'Enquiry Form'`, saved Topic allowlist), `faqs` (Many), `question_form` (One — `'Still Have a Question?'`, saved Category allowlist).
- Read-only Inboxes (`Sent by visitors`): **`enquiries`** (`enquiries.view`, `enquiries.delete`) and **`questions`** (`questions.view`, `questions.delete`) — searchable, paginated 20 per page, read-only detail modal with ZERO Edit UI and ZERO backend `PUT/PATCH` route.

## Acceptance Criteria
- Deleting or editing Contact address updates both `/contact-us` and the global Footer simultaneously; API rejects any attempt to edit a visitor submission (`404`/`405`/`403`).
