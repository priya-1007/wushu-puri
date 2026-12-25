# AGENTS.md — Puri District Wushu Association Website & Admin CMS

Mandatory project rules for every AI coding agent and contributor working in this repository. Read and follow this file at the start of every session.

## 1. Project Overview & Phase 2 Scope
- **Project:** Official website and custom CMS Admin Panel for **Puri District Wushu Association (Odisha, India)**.
- **Current Milestone Phase:**
  - **Phase 1 (`M1`–`M11` — Completed):** Visitor-facing public website (`/` routes in `client/`).
  - **Phase 2 (`m12`–`m18` — Active Plan):** Express + MongoDB backend (`server/`), API-backed public pages & visitor form persistence, and Admin CMS Panel with dynamic custom Roles & Permissions (`CMS_Requirements_Puri_v0.1.pdf`).
- **Brochure Rule:** Association Brochure (`BrochureSection` + `BrochureModal`) renders **exclusively** on `/about-us`, **never** on `/`.
- **Same-Origin Cookie Rule:** Serve backend API routes under `/api` (or via Vite/host reverse proxy) sharing one origin with the frontend so `HttpOnly`, `SameSite=Lax` admin session cookies work reliably on desktop and mobile Safari.

## 2. Folder Structure & File Naming Conventions
- Keep frontend code feature-based inside `client/src/`:
  - `components/common/` — Shared UI primitives & public layout (`Navbar`, `Footer`, `Button`, `ModalShell`, `FilterPills`, `SearchInput`, `EmptyState`, `PageHeroWave`, `BrochureModal`, `HeaderAnnouncementBar`, `PhotoSlider`, `SectionHeading`, `SiteImage`, `PageLoading`).
  - `features/<feature>/components/` — Feature-scoped public UI components (`home`, `about`, `dojos`, `news`, `events`, `achievements`, `gallery`, `faqs`, `contact`) and future admin modules (`features/admin/components/`, one focused folder/screen per module).
  - `data/` — Local fallback datasets aligned with verified schema fields.
  - `services/` — Domain rules, relational joins, automatic calculations, privacy filtering, and adapter boundaries (`apiClient.js`, `mediaService.js`).
  - `pages/` — Thin route orchestrators connecting services to feature components.
- Keep backend code modular inside `server/src/`:
  - `config/` — Environment validation, database connection, media adapter configuration.
  - `models/` — Focused Mongoose schemas (users, roles, content entities, visitor submissions, site settings).
  - `middleware/` — Auth session check, live DB permission enforcement (`requirePermission`), rate limiting, upload handling.
  - `services/` — Business rules (hierarchy cycle checks, sub-event date checks, medal/dojo/coach auto-counts, privilege-subset check, 5-door Platform Admin protection).
  - `controllers/` & `routes/` — Thin route handlers grouped per domain (`public`, `auth`, `users`, `roles`, `cms`, `enquiries`, `questions`, `settings`, `uploads`).
  - `scripts/` — CLI utilities including one-time Platform Admin bootstrap and password recovery scripts.
- Keep planning & technical docs inside `docs/` (`MILESTONES_INDEX.md`, `PROGRESS_TRACKER.md`, `IMPLEMENTATION_PLAN.md`, `ADMIN_IMPLEMENTATION_PLAN.md`, `ARCHITECTURE.md`, and `m1-*`..`m18-*`).
- **Self-Explanatory Names:** Every file name must describe its exact purpose (`publicRecordPrivacyFilter.js`, `requirePermission.js`, `MedalArchiveSection.jsx`). Never create vague files (`utils.js`, `helpers.js`, `common.js`, `data.js`, `misc.js`).

## 3. Role-Based Permission & Security Rules (Non-Negotiable)
1. **Check Permissions, NEVER Role Names:** Always enforce lowercase `<word>.<action>` permissions (e.g., `news.create`, `roles.edit`, `users.hide`, `enquiries.delete`). Writing conditions such as `role === 'admin'` or `role === 'Association Admin'` is **strictly forbidden**.
2. **Custom Dynamic Roles (Strict Document Permissions Only):** Admins with `roles.create` / `roles.edit` can create roles with any custom name in MongoDB and assign ONLY permissions explicitly defined in [`docs/requirements/PERMISSIONS_PURI.docx`](docs/requirements/PERMISSIONS_PURI.docx) (+ `users.*`, `roles.*`). Never invent or add extra permission words (no `home_cards`, `about_preview`, `about`, `about_wushu`, `coaches`, `contact_channels`, `social_links`, `dojos_page`, `news_header`, `gallery_header`, or `audit.view`).
3. **Zero Privilege Escalation (Permission-Subset Rule):** No user may grant a permission they do not personally hold. Enforce this **on the server** both when saving a Role AND when creating/updating a User's roles.
4. **Live DB Verification & Instant Revocation:** On every protected request, backend middleware must fetch live user `active` status and current assigned roles from MongoDB (HTTP `401`/`403`). Disabling a user (`users.hide`), changing roles, or deleting a role takes effect immediately on the very next request. Hiding UI menu items or buttons is never security by itself.
5. **5-Door Platform Admin Protection:** The sole server-seeded Platform Admin cannot be modified through any UI or API door: (a) edit name/email, (b) reset/change password in panel, (c) disable (`users.hide`) or delete (`users.delete`), (d) alter role assignments, or (e) grant `settings.*` / Platform Admin powers to any other user. Backend rejects all attempts with HTTP `403`. Platform Admin creation and forgotten-password recovery run strictly via direct server CLI scripts.
6. **Direct URL UI Guard:** Unauthorized direct URL navigation inside `/admin/*` displays `"You don't have permission to view this page."` in the UI alongside server HTTP `403`.
7. **Every Account Has My Account:** Every logged-in user gets `My Account` (login, logout, change own password, active permissions view) automatically; never show `My Account` as a tickable row in the Role matrix, and never expose `settings.*` inside custom roles (`Website Settings` is Platform Admin only).
8. **No `Show`, `Publish`, or `Approval` Fields:** Visibility is always controlled via `<word>.hide`. Do not add `Draft/Published`, `Show on homepage`, `Pending/Approved`, or per-field permissions.
9. **Read-Only Visitor Messages:** Admins with `enquiries.*` / `questions.*` may ONLY view and delete submissions (`enquiries.view`, `enquiries.delete`, `questions.view`, `questions.delete`) — never create or edit visitor messages. Public endpoints enforce `5 submissions per 15 minutes per IP` (`429`), strict topic allowlist validation, and honeypot rejection.
10. **Role Deletion Safety:** Deleting a role while users hold it prompts confirmation (`"N users currently hold this role..."`) and strips only that deleted role from affected users while keeping their accounts intact.
11. **Stronger-Target Account & Role Guard:** Never allow an admin to edit, disable, reset the password of, or delete another user—or edit or delete a role—that holds any permission the acting admin does not personally hold (HTTP `403`).
12. **Last-Admin Lockout Protection:** Never allow any user edit/disable/delete or role edit/delete that would drop active non-Platform-Admin coverage of `users.edit` + `roles.edit` to zero (HTTP `400`).

## 4. Content Integrity, Component & Media Rules
- **400-Line Limit:** Every source and style file (`.js`, `.jsx`, `.css`) stays **under 400 lines**.
- **Design System Integrity:** Preserve Stitch typography (`Wix Madefor Display`, `Instrument Sans`, `Spline Sans Mono`), palette tokens (`deep-dark-teal`, `ocean-teal`, `sand-ivory`, `temple-gold`, `heritage-red`), dark mode support (`dark:` variants), and responsive breakpoints.
- **No Content Inside Components & Single Source of Truth:**
  - Components never hardcode copy/images.
  - Contact address, phone/email channels, and social links live once on Contact screens and feed the Footer.
  - Association Logo lives once (`navbar_logo`) and renders in both Navbar and Footer; Footer Quick Links reuse Navbar menu labels.
  - Store one real ISO date per dated item (never duplicate manual `displayDate` strings).
  - Auto-calculate Medal totals, competition years, Affiliated Dojos count, and Certified Coaches count from visible records.
  - Visitor form input questions remain fixed in code; Platform Admin Settings control only theme tokens, preview counts, layout order, section toggles, and optional form field switches.
- **Media Storage & URLs (Images Only — No Video Yet):** Never store external hotlinks in `client/src/data/`. Store images in `client/public/images/` or approved Cloudinary uploads (`<= 5 MB` upload from phone/PC; auto-resized & compressed to WebP `< 200 KB`: `1600 px` hero/wide, `800 px` cards, `512 px` portraits; navbar logo `<= 2 MB` -> `192 px` `< 30 KB`). Render via `SiteImage` and `getImageUrl()`. **Video uploads/streaming/management remain undecided and MUST NOT be implemented until explicitly confirmed.**
- **No Unverified Facts & Privacy Protection:** Keep unverified association data as explicit placeholders. Never expose private athlete/student PII (`phoneNumber`, `emailAddress`, `dateOfBirth`, `guardianContactDetails`) or non-public coach contacts (`showContactPhonePublicly === false` / `showContactEmailPublicly === false`) in public API responses (`publicRecordPrivacyFilter.js`). Never use `dangerouslySetInnerHTML`, `eval`, or `innerHTML`; keep `rel="noopener noreferrer"` on `target="_blank"`.

## 5. Git, Branching, Linting, Formatting & Single CI Workflow
- Preserve configs in `client/.oxlintrc.json`, `server/.oxlintrc.json`, `.editorconfig`, `client/.prettierrc.json`, and `server/.prettierrc.json` (2 spaces, LF line endings).
- **Working Agreement:** Ask the user before locking open **product/domain choices** (`?1`–`?18`), and handle technical implementation details cleanly on your own.
- **Mandatory Milestone Branch Workflow (Never Commit on `main`):**
  1. Before starting **any** milestone or setup change, switch to a clean milestone branch from an up-to-date `main`:
     - Run `git switch main`, then `git pull`, then `git switch -c feature/m<N>-<slug>` (e.g., `feature/m12-backend-models-and-seed`).
  2. **Commit after every task:** Make **one cohesive change per commit** with a clear imperative commit message (e.g., `"Add enquiry validation on the server"`). Never bundle 10+ tasks into a single giant commit, and never commit `.env` or secrets.
  3. **Run CI + Fresh Agent Review before opening a PR:** Run `npm run ci` in **both** `client/` and `server/`, then run a **Fresh Agent Review (SOP Appendix B)** in a new agent session and fix every issue found.
  4. **Open Pull Request via Template:** Fill [`.github/pull_request_template.md`](.github/pull_request_template.md) (`What changed`, `Why`, `Requirement IDs`, desktop/mobile checks, `Fresh agent review completed`, screenshots), confirm role/permission tests pass, and never merge until GitHub CI checks are green.
- **CI Commands:**
  - `client/`: `npm run ci` (`npm run lint && npm run format:check && npm run hygiene:check && npm test && npm run build`)
  - `server/`: `npm run ci` (`npm run lint && npm run format:check && npm test`)
- Do not mark any milestone or task `Completed` in `docs/PROGRESS_TRACKER.md` or `docs/MILESTONES_INDEX.md` until all acceptance criteria, fresh agent review, and both CI pipelines pass.
