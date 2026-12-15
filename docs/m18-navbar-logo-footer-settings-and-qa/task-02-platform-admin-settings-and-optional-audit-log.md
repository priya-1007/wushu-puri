# M18 — Task 02: Platform Admin Website Settings & Optional Audit Log

**Milestone:** M18 — Navbar, Shared Logo, Footer, Platform Settings & QA  
**Status:** Pending

## What Needs to Be Built
Implement Platform-Admin-only `Website Settings` (`settings`, visible & accessible ONLY when `isPlatformAdmin === true` -> HTTP `403` for all other accounts):
- Browser tab favicon, Theme colours, Fonts, Homepage section layout/order, Homepage preview counts, Live Updates Auto vs Manual mode, Sponsor strip visibility/placement, Explore Dojos Map visibility toggle, Home Hero layout toggles, and Contact/FAQ optional field toggles (`Phone`, `Preferred Contact`, `FAQ Name/Email`, Form On/Off).
- Append-only backend change log middleware (plus optional `/admin/audit-log` read-only view gated by `audit.view` if confirmed in group review `?18`).

## Acceptance Criteria
- Custom roles never see `settings` checkboxes in `Roles` editor; direct requests to `PUT /api/admin/settings` from non-Platform-Admin users always return `403`.
