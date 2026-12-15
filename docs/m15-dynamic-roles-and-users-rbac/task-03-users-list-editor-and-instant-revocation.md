# m15 — Task 03: Users List, Multi-Role Assignment & Direct-URL UI Guard

**Milestone:** m15 — Custom Roles & Users Management (RBAC Core)  
**Status:** Completed

## What Needs to Be Built
Build the Admin Layout Shell (`AdminSidebar` rendering ONLY links with `<word>.view` plus `My Account`), the Direct-URL route guard rendering **`"You don't have permission to view this page."`**, and `/admin/users` (`users.view`, `users.create`, `users.edit`, `users.hide`, `users.delete`).

## Key Rules
- Users can be assigned one or more custom roles (receiving the union of all their permissions).
- Admins with `users.edit` can trigger password resets for non-Platform-Admin users; `users.hide` disables/enables accounts with **immediate** next-request enforcement; self-delete/self-disable and all 5 Platform Admin doors remain blocked (`403`).
- Clicking any button inside any screen obeys `<word>.create`, `<word>.edit`, `<word>.hide`, `<word>.delete` visually AND on the server.

## Acceptance Criteria
- Demoable: Assign a custom role to a test account, log in as that user, verify filtered sidebar, direct-URL UI block message, `403` on raw `curl`/API calls, and instant lockout when disabled (`users.hide`).
