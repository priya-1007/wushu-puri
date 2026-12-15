# m13 — Task 03: Live Visitor Forms Persistence, Rate Limiting & Honeypot

**Milestone:** m13 — Database-Backed Public Website & Visitor Forms  
**Status:** Completed

## What Needs to Be Built
Implement public `POST /api/enquiries` and `POST /api/faq-questions` endpoints in `server/` and wire `EnquiryFormCard` and `AskQuestionFormSection` in `api` mode.

## Key Rules
- Re-validate every field independently on the server (10-digit phone, strict email without spaces/`..`, min/max message length, `consentAccepted === true`, HTML stripping/escaping).
- Enforce topic allowlist check: reject submitted `enquiryTopic` or `questionTopic` unless it matches the saved topic options configured in `send_enquiry` / `question_form`.
- Enforce rate limit: max `5 submissions per 15 minutes per IP address` (HTTP `429`), plus silent rejection of filled hidden honeypot field.
- Never show submitted FAQ questions on `/faqs` automatically; preserve form inputs if server returns `500`.

## Acceptance Criteria
- Unit & integration tests verify `201` save, `400` bad topic/validation, `429` after 5 requests, and honeypot rejection.
