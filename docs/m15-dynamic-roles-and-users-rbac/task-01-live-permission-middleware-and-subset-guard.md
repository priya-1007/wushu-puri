# M15 — Task 01: Live DB Permission Middleware & Zero-Escalation Subset Guard

**Milestone:** M15 — Custom Roles & Users Management (RBAC Core)  
**Status:** Pending

## What Needs to Be Built
Create `server/src/middleware/requirePermission.js` and `server/src/services/permissionService.js` enforcing `<word>.<action>` permissions on every protected `/api/admin/*` route and preventing any user from granting permissions they do not hold.

## Key Rules
- **NEVER check role names:** Reject any code checking role strings (e.g. `role === 'admin'`). Resolve the union of `permissions` across the live user's current `roleIds` in MongoDB (`Platform Admin` holds all permissions unconditionally).
- **Subset Guard (Question 2 rule):** On `POST/PUT /api/admin/roles` AND `POST/PUT /api/admin/users`, verify every requested permission inside the role(s) is already present in `actor.permissions` (`403 Forbidden` otherwise).
- **Canonical Permission Catalog:** Define exact `<word>.<action>` registry matching the `43` assignable rows in Part E (`view`, `create`, `edit`, `hide`, `delete` per screen capabilities; excluding `My Account`; reserving `settings.*` for Platform Admin only).

## Acceptance Criteria
- Direct API tests prove unauthorized endpoints return `403`, and assigning an unheld permission via API is rejected with `403`.
