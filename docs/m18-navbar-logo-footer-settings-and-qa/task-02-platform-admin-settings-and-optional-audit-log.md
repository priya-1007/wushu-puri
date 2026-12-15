# m18 — Task 02: Platform Admin Website Settings

**Milestone:** m18 — Navbar, Shared Logo, Footer, Platform Settings & QA  
**Status:** Completed

## What Needs to Be Built
Implement Platform-Admin-only `Website Settings` (`settings`, visible & accessible ONLY when `isPlatformAdmin === true` -> HTTP `403` for all other accounts):
- Browser tab favicon, Theme colours, Fonts, Homepage section layout/order, Homepage preview counts, Live Updates Auto vs Manual mode, Sponsor strip visibility/placement, Explore Dojos Map visibility toggle, Home Hero layout toggles, and Contact/FAQ optional field toggles (`Phone`, `Preferred Contact`, `FAQ Name/Email`, Form On/Off).
- Note: Keep `audit.view` / Audit Log UI out unless explicitly approved in group review.

## Acceptance Criteria
- Custom roles never see `settings` checkboxes in `Roles` editor; direct requests to `PUT /api/admin/settings` from non-Platform-Admin users always return `403`.
