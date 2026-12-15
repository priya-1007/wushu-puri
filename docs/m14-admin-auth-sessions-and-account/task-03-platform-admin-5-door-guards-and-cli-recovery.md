# m14 — Task 03: 5-Door Platform Admin Protection & CLI Password Recovery

**Milestone:** m14 — Admin Auth, Session Security, My Account & 5-Door Protection  
**Status:** Completed

## What Needs to Be Built
Enforce backend 5-door guards for the sole Platform Admin account and build `server/src/scripts/resetPlatformAdminPassword.js` for direct server CLI recovery.

## Key Security Doors (All Checked on Server -> HTTP `403`)
1. Editing the Platform Admin's name or email via Users API.
2. Resetting or changing the Platform Admin's password from any admin panel route.
3. Disabling (`users.hide`) or deleting (`users.delete`) the Platform Admin account.
4. Altering the Platform Admin's role assignments.
5. Granting `isPlatformAdmin` or `settings.*` powers to any other user.

## Acceptance Criteria
- Dedicated security tests verify HTTP `403 Forbidden` against every single one of the 5 doors, even when called directly via raw HTTP requests.
