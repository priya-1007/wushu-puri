# m14 — Task 01: Auth Session Cookies, Proxy & Live DB Middleware

**Milestone:** m14 — Admin Auth, Session Security, My Account & 5-Door Protection  
**Status:** Completed

## What Needs to Be Built
Implement cookie-based authentication (`POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`) in `server/` and session middleware checking live MongoDB user state (`isActive`) + inactivity timeout (`30 min`) + max lifetime (`8 hours`).

## Key Rules
- Set `HttpOnly`, `SameSite=Lax` (and `Secure` in production) cookies under same-origin `/api` proxy so desktop and iOS Safari keep sessions reliably.
- Every request checks live DB user `isActive` and updates `lastActivityAt` so disabled accounts fail immediately on the next click.
- Update `client/scripts/verifyFormattingAndHygiene.mjs` ONLY to permit clean `/admin/*` module imports under `features/admin/` while retaining all security, image, and 400-line checks.

## Acceptance Criteria
- Integration tests confirm expired (`>30m` idle or `>8h` total) and logged-out tokens return HTTP `401`.
