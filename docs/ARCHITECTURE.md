# Puri District Wushu Association — System Architecture & Tech Stack Review

This document defines the overall technical architecture, Phase 2 stack trade-offs, external adapter boundaries, security/privacy model, and custom permission-based Admin CMS design for the **Puri District Wushu Association** platform (`CMS_Requirements_Puri_v0.1.pdf`).

---

## 1. Overall Project Architecture

The repository connects a decoupled React frontend (`client/`), Express + MongoDB REST API (`server/`), and milestone specifications (`docs/`):

- **Phase 1 (`M1`–`M11` — Completed):** Delivers all 10 public routes plus `NotFoundPage` using local fallback datasets (`client/src/data/`), domain services (`client/src/services/`), and `apiClient.js`. Form components sanitize and validate inputs cleanly without storing personal data in browser `localStorage`.
- **Phase 2 (`M12`–`M18` — Planned & Configured):**
  1. Migrates public collections and visitor form persistence (`POST /api/enquiries`, `POST /api/faq-questions`) to Express 5 + MongoDB via `apiClient.js` (`VITE_DATA_SOURCE_MODE=api`).
  2. Adds `/admin/*` UI modules (`client/src/features/admin/`) and protected REST endpoints (`server/src/routes/`) implementing ONLY the approved permissions from `docs/requirements/PERMISSIONS_PURI.docx` (+ `users.*`, `roles.*`, Platform Admin `settings`), `2` read-only Part C visitor inboxes, and My Account. Video features remain deferred until decided.
  3. Routes `/api/*` requests through the same host/origin (Vite dev proxy locally; rewrite/reverse proxy in production) so `HttpOnly`, `Secure`, `SameSite=Lax` admin session cookies work reliably across desktop and mobile Safari/iOS browsers.

---

## 2. Technology Stack & Trade-Offs

| Layer | Chosen Stack | Why It Fits | Key Trade-Offs & Alternatives Considered |
| --- | --- | --- | --- |
| **Frontend & Admin UI** | **React 19 + React Router 7 + Vite 8 + Tailwind CSS 3** | Already runs Phase 1 cleanly (`< 1s` rebuilds); admin reuses `ModalShell`, `SearchInput`, `FilterPills`, `EmptyState`, palette & validation patterns with zero rewrite. | Pure CSR means admins load an SPA shell; SEO SSR is unnecessary behind `/admin/login`. *Alt (Next.js)* would require rewriting all existing Vite pages/routes with minimal benefit here. |
| **Backend API** | **Node.js 20+ + Express 5 + Mongoose 9** | Same JavaScript language as `client/`, tiny scaffold already in `server/`, schema validation + relations fit document content (`albums -> photos`, `events -> subevents`, `dojos -> coaches`). | Flexible schemas require explicit validation helpers (`express` middleware & service checks) for relational constraints (`reportsTo` loops, sub-event date windows). *Alt (Postgres + Prisma)* adds SQL migrations for ~30 collections that naturally nest/reference by ObjectId. |
| **Auth & Sessions** | **HttpOnly Cookie JWT/Session (`bcryptjs` hashes) + DB Live-Status Lookup** | Simple, zero Redis dependency for v1 while still giving **instant revocation** because auth middleware loads user `active` flag and live roles from MongoDB on every protected request. | One tiny indexed DB user/role read per admin API call (negligible at association admin traffic vs huge security gain of immediate disable/role-strip). Must use same-origin `/api` proxy for iOS Safari. |
| **Image Uploads** | **Cloudinary (Server-Signed Upload / Adapter)** | Admin uploads any phone photo up to `5 MB` (`WebP/JPEG/PNG`); server/Cloudinary transforms & serves `1600 px` / `800 px` / `512 px` WebP under `200 KB` automatically without manual resizing. | Requires `CLOUDINARY_*` credentials in `server/.env` and an open billing-free quota check. Abstracted behind `mediaUploadAdapter` so storage providers can swap later. |
| **Email Alerts / Resets (`?14`)** | **Resend API Adapter (Optional / Swappable)** | Clean 10-line HTTP adapter in `server/src/services/emailService.js` for user invites, password resets, and optional enquiry alerts without vendor lock-in. | External DNS/domain verification needed in production; falls back cleanly to admin-initiated resets (`users.edit`) and in-panel alerts if deferred. |
| **Linting, Format & CI** | **Oxlint + Prettier + `node:test`** | Fast single CI command (`npm run ci`) in both `client/` and `server/` enforcing 400-line limit, 2-space indent, formatting, and unit/integration tests. | Native `node:test` avoids Jest/Vitest config bloat; backend API integration tests can use lightweight HTTP helpers against in-memory/test DB mocks. |

---

## 3. External Services & Adapter Rules

- **`client/src/services/apiClient.js`:** Only frontend module permitted to call `fetch` (`${VITE_API_BASE_URL || '/api'}/...`). Public feature components consume domain services (`homeService`, `newsService`, etc.); admin UI components consume `adminAuthService`, `adminRolesService`, `adminUsersService`, and module-specific admin services.
- **`server/src/services/mediaStorageService.js`:** Provider-neutral adapter for image transforms and deletion; handles Cloudinary `5 MB` phone image uploads (`2 MB` for shared emblem) outputting WebP `< 200 KB` (`< 30 KB` for emblem). Video storage/uploads are excluded from Phase 2 until decided; Brochure PDF URL/storage (`?2`) isolates cleanly behind the same boundary.
- **`server/src/services/notificationService.js`:** Capability-named notification boundary (`sendUserInvite`, `sendPasswordReset`, `sendEnquiryAlert`) wrapping optional Resend integration (`?14`).

---

## 4. Permission-Based Access Control (RBAC) & Security Design

1. **Zero Role-Name Checks:** Both frontend UI (`PermissionGate` / `useAuthPermissions`) and backend middleware (`requirePermission('<word>.<action>')`) evaluate **lowercase permission strings only**. Role names (`'Media Volunteer'`, `'News Editor'`, etc.) are editable user data and never appear in `if` statements.
2. **Custom Dynamic Roles:** `Roles` stored in MongoDB (`{ name, description, permissions: string[] }`) let authorized admins (`roles.create`, `roles.edit`) create any role and toggle checkboxes from the strict `PERMISSIONS_PURI.docx` permission catalog (`+ users.*`, `roles.*`; excluding `settings` and `My Account`; zero extra unapproved words).
3. **Privilege-Escalation Guard (Subset Rule):** Before saving a Role OR saving a User's `roleIds`, the server computes `actorPermissions` from the authenticated caller and verifies `requestedPermissions ⊆ actorPermissions` (bypassed only by the sole server-seeded `Platform Admin` flag).
4. **Live DB Re-Check & Immediate Revocation:** Every protected `/api/admin/*` route verifies session cookie validity AND loads current `User.isActive` and live `Role.permissions` from MongoDB — so disabling an account (`users.hide`), modifying a role, or deleting a role changes access on the very next HTTP click.
5. **5-Door Platform Admin Protection:** Backend guards reject with HTTP `403` any attempt via UI/API to: (a) edit the Platform Admin's name/email, (b) reset its password from the panel, (c) disable (`users.hide`) or delete (`users.delete`) it, (d) alter its roles, or (e) grant `settings.*` or Platform Admin status to any other account. Bootstrap & password recovery for the sole Platform Admin happen strictly via `server/src/scripts/seedPlatformAdmin.js` and `resetPlatformAdminPassword.js`.
6. **Public Privacy & Visitor Form Safety:** All public `/api/public/*` payloads pass through `publicRecordPrivacyFilter.js` (stripping hidden records, undisclosed coach phones/emails, and private athlete PII). Public `/api/enquiries` and `/api/faq-questions` enforce `5 requests / 15 min / IP` (`429`), honeypot drops, HTML stripping, and topic allowlists matching saved DB configuration.
