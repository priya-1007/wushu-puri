# Puri District Wushu Association — Phase 2 Admin & Backend Implementation Plan

## 1. Purpose & Scope

This plan covers **Phase 2 (`m12`–`m18`)**: building the MongoDB + Express API backend (`server/`), migrating public pages & visitor forms to the live database, and implementing the full **Admin CMS Panel (`/admin/*`)** specified in [`CMS_Requirements_Puri_v0.1.pdf`](../CMS_Requirements_Puri_v0.1.pdf).

### Phase 2 Must Requirements Covered
- Strict permission boundary: implement **ONLY** the exact permission words approved in [`docs/requirements/PERMISSIONS_PURI.docx`](requirements/PERMISSIONS_PURI.docx) (`home`, `live_updates`, `testimonials`, `partners`, `members`, `brochure`, `dojos`, `dojo_gallery`, `dojo_testimonials`, `achievements`, `achievement_medal_stats`, `recognitions`, `spotlights`, `news`, `announcements`, `events`, `subevents`, `event_calendar`, `albums`, `gallery_photos`, `association_address`, `location`, `send_enquiry`, `enquiries`, `faqs`, `question_form`, `questions`, `navbar`, `navbar_logo`, `footer` + `users`, `roles` + Platform Admin `settings`) — **no extra permission words** and **no video CMS uploads/features** until decided.
- **Dynamic Role & Permission System (`m15`):** Admins with `roles.create` / `roles.edit` can create custom roles with **any name** and assign any `<word>.<action>` permissions they hold; permissions (never role names) are enforced independently in both UI and live-DB backend middleware.
- **5-Door Platform Admin Protection (`m14`/`m15`):** Sole server-seeded Platform Admin blocked from all 5 panel modification doors (`403`) with CLI bootstrap & password recovery scripts.
- **My Account & Session Security (`m14`):** `HttpOnly` cookie sessions via same-origin `/api`, generic login errors, progressive per-IP throttling, 30-min inactivity + 8-hour max lifetime, instant revocation on disable/role edit.
- **Read-Only Visitor Inboxes (`m17`):** Contact Enquiries (`enquiries`) and Visitor Questions (`questions`) strictly view & delete only; `5/15m per IP` rate limiting, honeypot & allowlist topic checks.
- **Shared Sources & Auto-Calculations (`m12`/`m13`/`m16`–`m18`):** Shared single `navbar_logo` for Navbar & Footer, Footer reusing Contact records & Navbar labels, single ISO date per record, and auto-calculated Medal totals, Dojo counts & Coach counts.

---

## 2. Proposed Backend & Admin Directory Layout

```text
server/src/
├── index.js
├── app.js
├── config/
│   ├── env.js                        # Validates PORT, MONGODB_URI, session, Cloudinary env keys
│   └── db.js                         # Mongoose connection helper
├── models/
│   ├── AdminUserModel.js             # User account (isPlatformAdmin, isActive, roleIds, passwordHash)
│   ├── RoleModel.js                  # Dynamic role ({ name, description, permissions[] })
│   ├── SiteContentOneModels.js       # One-record schemas (home, brochure, footer, association_address, location, etc.)
│   ├── ContentManyModels.js          # News, announcements, events, subevents, achievements, recognitions, spotlights, etc.
│   ├── DirectoryAndGalleryModels.js  # Dojos, dojo gallery/testimonials, albums, gallery_photos (photos only), members, partners
│   └── VisitorSubmissionModels.js    # Enquiries and VisitorQuestions (read-only to admins)
├── middleware/
│   ├── requireAuthSession.js         # Verifies signed HttpOnly session cookie + live User.isActive + idle/max expiry
│   ├── requirePermission.js          # Checks live Role.permissions includes required `<word>.<action>` (or Platform Admin)
│   ├── rateLimiter.js                # IP rate limiter (visitor forms 5/15m, login progressive throttle)
│   └── uploadMultipart.js            # Validates WebP/JPEG/PNG up to 5 MB (2 MB for emblem) before Cloudinary
├── services/
│   ├── permissionService.js          # Resolves permission union, enforces subset rule on Role/User save, 5-door guards
│   ├── authSessionService.js         # bcrypt verify, cookie sign, logout revocation, password change
│   ├── mediaStorageService.js        # Cloudinary transform adapter (1600/800/512 px WebP < 200 KB)
│   ├── validationService.js          # Hierarchy cycle check, Sub-event dates, Past-event Open check, topic allowlist
│   └── publicAggregatorService.js    # Public payloads + auto medal/dojo/coach counts + privacy filtering
├── routes/                           # public, auth, users, roles, cmsContent, visitorInbox, settings, uploads
└── scripts/
    ├── seedPlatformAdmin.js          # Creates sole bootstrap Platform Admin via CLI
    ├── resetPlatformAdminPassword.js # CLI emergency password reset for Platform Admin
    └── seedInitialWebsiteContent.js  # Idempotent seed importing clean data from client/src/data/

client/src/features/admin/
├── layout/                           # AdminLayoutShell, AdminSidebar (filtered by .view), DirectUrlGuard ("You don't have permission...")
├── auth/                             # AdminLoginPage, MyAccountPage
├── access/                           # RolesListPage, RoleEditorPage (matrix), UsersListPage, UserEditorPage
├── content/                          # Reusable OneFormEditor, ManyCrudPage, ImageUploader + domain editors per sheet
├── inbox/                            # EnquiriesInboxPage & QuestionsInboxPage (read-only modal + delete)
└── settings/                         # PlatformSettingsPage (Platform Admin only)
```

---

## 3. Working Agreement & Decision Ownership

- **Product Decisions (Ask Priya First):** Open items marked `?1`–`?18` in `CMS_Requirements_Puri_v0.1.pdf` — especially:
  1. Brochure PDF storage (`?2`) and contact/sponsor layout refinements (`?13`)
  2. Email notifications provider (`Resend` vs manual `users.edit` resets in v1, `?14`)
  3. Gallery hero/masonry curation (`?8`) — *(Video uploads/streaming are intentionally deferred until decided)*
- **Technical Details (Agent Handles Autonomously):** Mongoose indexing, Express router/controller splits (< 400 lines per file), JWT/cookie cryptographic signing headers, Vite `/api` proxy setup, Cloudinary transformation presets, Oxlint/Prettier compliance, and automated integration tests.

---

## 4. Phase 2 Demoable Milestones (`m12`–`m18`)

| Milestone | Scope & Demoable Working Slice | Priority |
| --- | --- | --- |
| **m12** | **Backend Data Layer, Seeder & Media Upload Adapter:** Mongoose models for all content, forms, users, roles & settings; CLI seed importing public data + sole Platform Admin; Cloudinary upload endpoint; public `GET /api/public/*` endpoints with auto counts & privacy filter. *Demo: Run seed + hit `GET /api/health` and public JSON endpoints.* | Must |
| **m13** | **Database-Backed Public Site & Visitor Forms:** Update `apiClient.js` & domain services to load live DB data (`VITE_DATA_SOURCE_MODE=api`), wire `EnquiryFormCard` & `AskQuestionFormSection` to `POST /api/enquiries` and `POST /api/faq-questions` (`5/15m per IP`, honeypot, topic allowlist). *Demo: Public pages load from MongoDB and form submissions persist in DB.* | Must |
| **m14** | **Admin Auth, Session Security, My Account & 5-Door Protection:** Relax Phase 1 `/admin/` hygiene block carefully while preserving all public checks; build `/admin/login` (same-origin `/api` cookie, per-IP progressive backoff, 30-min idle / 8-hr expiry), `My Account` password change, CLI Platform Admin recovery, and 5-door backend guards (`403`). *Demo: Sign in, change password, test throttling & idle logout.* | Must |
| **m15** | **Custom Roles & Users Management (RBAC Core):** Build `Roles` (list + create/edit Permission Checklist Matrix excluding `My Account` & `Settings`), `Users` (list + multi-role assign + reset via `users.edit` + enable/disable + delete), live DB `requirePermission` middleware, subset guard on Role & User save, role-delete warning & strip, instant next-click revocation, and direct-URL guard UI (`"You don't have permission to view this page."`). *Demo: Admin creates custom roles (e.g. "Media Volunteer"), ticks checkboxes, assigns to a user, verifies sidebar/URL/403 API enforcement.* | Must |
| **m16** | **CMS Content Screens — Home, About & Dojos:** Build `One` & `Many` screens + Cloudinary `5 MB -> WebP < 200 KB` photo uploader using ONLY approved `PERMISSIONS_PURI.docx` words: `home`, `live_updates`, `testimonials`, `partners`, `members` (cycle check), `brochure`, `dojos` (map pin & batches list), `dojo_gallery` (photos only), `dojo_testimonials`. *Demo: Edit Home/Members/Dojos, upload phone photos, hide/show items, verify live updates on visitor pages.* | Must |
| **m17** | **CMS Content Screens — News, Events, Achievements, Gallery, Contact/FAQs & Visitor Inboxes:** Build screens using ONLY approved words: `news`, `announcements`, `event_calendar` (Month + List only), `events`, `subevents`, `achievement_medal_stats` (4 modes, auto totals), `achievements` (Taolu/Sanda + Related event), `recognitions`, `spotlights`, `albums` (4 categories), `gallery_photos` (photos only — no video), `association_address`, `location`, `send_enquiry`, `faqs`, `question_form`, PLUS read-only **`enquiries`** & **`questions`** inboxes (view + delete only). *Demo: Manage News/Events/Albums/Medals, inspect & delete visitor submissions.* | Must |
| **m18** | **Navbar, Shared Association Logo, Footer, Platform Settings & Full E2E QA:** Build `navbar`, shared `navbar_logo` (updating Navbar & Footer together), `footer` (reusing Navbar links & Contact details), Platform-Admin-only `settings` (theme colours, fonts, favicon, section visibility/counts, optional form switches), plus full browser & API RBAC security QA + green CI across `client/` and `server/`. *Demo: Full production-ready showcase.* | Must |
