# m14 — Task 02: Admin Login UI, IP Progressive Backoff & My Account Page

**Milestone:** m14 — Admin Auth, Session Security, My Account & 5-Door Protection  
**Status:** Completed

## What Needs to Be Built
Create `/admin/login` (email + password only — no self-signup) and `/admin/my-account` accessible to every logged-in user automatically without tickable role permissions.

## Key Rules
- Always return generic `'Invalid email or password.'` on failed login (no user enumeration).
- Apply per-IP + progressive delay throttling after 5 wrong guesses per 15 minutes (`?17`), avoiding global email lockout DoS against the Platform Admin.
- In My Account, change-password requires Current Password + New Password (`min 12 chars` mixing upper, lower, digit, symbol), blocks reusing current password, hashes with `bcryptjs`, and invalidates other active sessions.
- `'Forgot password?'` explains requesting reset via an admin holding `users.edit` (or Resend flow if enabled in `?14`).

## Acceptance Criteria
- Users can log in, view active permissions summary, change their own password, and log out cleanly; `client/` and `server/` CI pass.
