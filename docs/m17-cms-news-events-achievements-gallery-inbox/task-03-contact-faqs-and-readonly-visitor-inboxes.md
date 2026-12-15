# M17 — Task 03: Contact, FAQs Config & Read-Only Visitor Inboxes

**Milestone:** M17 — Dynamic CMS Editors & Read-Only Visitor Inboxes  
**Status:** Pending

## What Needs to Be Built
Implement Admin screens for Contact & FAQs plus the strictly read-only Visitor Inboxes:
- Contact & FAQs config/content: `association_address` (One — Contact Hero + Secretariat + Address), `location` (One), `contact_channels` (Many), `social_links` (Many), `send_enquiry` (One — `'Send a Message'` / `'Enquiry Form'`, saved Topic allowlist), `faqs` (Many), `question_form` (One — `'Still Have a Question?'`, saved Category allowlist).
- Read-only Inboxes (`Sent by visitors`): **`Contact Enquiries`** (`enquiries.view`, `enquiries.delete`) and **`Visitor Questions`** (`questions.view`, `questions.delete`) — searchable, paginated 20 per page, read-only detail modal with ZERO Edit UI and ZERO backend `PUT/PATCH` route.

## Acceptance Criteria
- Deleting or hiding a phone/email or social link updates both `/contact-us` and the global Footer simultaneously; API rejects any attempt to edit a visitor submission (`404`/`405`/`403`).
