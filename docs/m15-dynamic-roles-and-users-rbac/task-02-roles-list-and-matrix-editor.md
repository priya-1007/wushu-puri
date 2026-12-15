# m15 — Task 02: Dynamic Roles List & Screen × Action Matrix Editor

**Milestone:** m15 — Custom Roles & Users Management (RBAC Core)  
**Status:** Completed

## What Needs to Be Built
Build `/admin/roles` (`roles.view`), `/admin/roles/new` (`roles.create`), and `/admin/roles/:id` (`roles.edit`, `roles.delete`) allowing admins to create custom roles with any name and tick checkboxes in the Screen × Action Permission Matrix.

## Key UI & Validation Rules
- **Matrix Layout:** Every content/navbar/inbox/access screen from Part A appears as a row; unsupported actions render greyed-out disabled cells (e.g. `One` screens show only View & Edit; `enquiries`/`questions` show View & Delete; `roles` omits Hide; `settings` stays Platform Admin only; `My Account` never appears as a row).
- **Client + Server Subset Guard:** A non-Platform-Admin only sees checkboxes active for permissions they hold themselves, and the server validates the subset rule independently.
- **Role Deletion Safety (Question 3 rule):** Deleting a role counts assigned users, warns `'N users currently hold this role — remove this role from them and delete?'`, and upon confirmation strips that role from affected users without deleting their accounts.

## Acceptance Criteria
- Demoable: Create custom roles (e.g. `'Media Volunteer'`, `'News Editor'`) via the UI, edit/delete roles cleanly, and verify zero hardcoded role names exist.
