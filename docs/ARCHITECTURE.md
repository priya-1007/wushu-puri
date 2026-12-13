# Puri District Wushu Association — System Architecture & Tech Stack Review

This document defines the overall technical architecture, technology stack evaluation, adapter patterns, security/privacy model, and future-phase Admin design for the **Puri District Wushu Association** web platform.

---

## 1. Overall Project Architecture

The repository is structured as a decoupled frontend client (`client/`), backend scaffold (`server/`), and milestone documentation (`docs/`).

- **Current Phase (`Visitor-Facing Only`):** `client/` delivers 10 public page routes plus a `*` 404 fallback (`NotFoundPage`) using local datasets (`client/src/data/`) accessed through domain services (`client/src/services/`) and the adapter module (`client/src/services/apiClient.js`). Form submissions (`EnquiryFormCard`, `AskQuestionFormSection`) call `appendLocalSubmission` to store records temporarily in the visitor's browser `localStorage` (not permanent server/database persistence) while keeping service boundaries decoupled for future REST endpoints.
- **Layered Frontend Flow:**
  1. `client/src/pages/*.jsx` — Route-level page orchestrators (no inline business rules or raw dataset filtering).
  2. `client/src/features/<domain>/components/` — Presentational & interactive UI sections/modals per domain.
  3. `client/src/components/common/` — Cross-page layout shell (`Navbar`, `Footer`) and shared primitives (`ModalShell`, `FilterPills`, `SearchInput`, `EmptyState`, `Button`, `PageHeroWave`).
  4. `client/src/services/` — Domain logic, relational joins (`dojo -> coaches`, `event -> subEvents`, `achievement -> news/event`, `album -> mediaItems`), automatic calculations (Medal totals & `competitionYear`, live ticker aggregation, `reportsTo` org tree), and privacy sanitization (`publicRecordPrivacyFilter.js`).
  5. `client/src/data/` — Provider-neutral data structures designed to follow `DATAFIELD_PURI.docx` (requiring field-level verification).
  6. `client/src/services/apiClient.js` — Single adapter boundary reading `VITE_DATA_SOURCE_MODE`, `VITE_API_BASE_URL`, and `VITE_MEDIA_ASSET_BASE_URL`.

---

## 2. Technology Stack Review

The stack below is already selected and implemented in `client/` and `server/`, and is **preserved**:

| Layer | Technology | Role |
| --- | --- | --- |
| UI Framework | **React 19** + **React Router DOM 7** | Declarative component UI, modals, client-side routing (`BrowserRouter`), query/hash deep links |
| Build Tool | **Vite 8** (`@vitejs/plugin-react`) | Fast local HMR dev server, production bundle optimization, and Vite module-loading (`ssrLoadModule`) for Node component rendering tests |
| Styling | **Tailwind CSS 3** (`@tailwindcss/forms`) + **PostCSS** | Stitch design tokens (`deep-dark-teal`, `temple-gold`, `sand-ivory`), responsive grid & dark mode (`class`) |
| Quality / Testing | **Oxlint**, **Prettier config**, **Node native `node:test`** | Fast static linting, formatting rules, service unit tests & Vite-loaded component rendering tests |
| Backend Scaffold | **Node.js**, **Express 5**, **Mongoose 9**, **bcryptjs**, **cors** | Future-phase REST API & MongoDB foundation (`server/`, currently `/api/health`) |

### Suitability, Advantages, Limitations & Alternatives
- **Why Suitable:** A content-rich association portal needs fast initial load, responsive layouts, accessible interactive widgets (calendars, lightboxes, filters, forms), and zero backend lock-in while visitor pages ship first.
- **Advantages:** Fast Vite HMR and `oxlint` static checks, clean separation of concerns in pure ES modules, strict CSS bundle tree-shaking via Tailwind, and a clean migration path from local datasets to Express/MongoDB APIs via `apiClient.js`.
- **Limitations:** Pure CSR (client-side rendering) without pre-rendered HTML means search-engine crawlers rely on JS execution unless SSR/SSG is added later; large multi-page bundle splits (`>500 kB`) can benefit from `React.lazy()` route splitting in future optimization.
- **Alternatives & Trade-offs:**
  - *Next.js / Remix:* Stronger out-of-the-box SEO/SSR, at the cost of coupling frontend hosting to a Node runtime and heavier framework conventions compared to static Vite + separate Express API.
  - *Plain HTML/CSS (Stitch export):* Zero build tooling, but high duplication across Navbar/Footer and brittle state management for cross-page modals, filters, and live counters.

---

## 3. External Services & Adapter Rules

All external or storage capabilities flow through named, provider-neutral adapters in `client/src/services/apiClient.js` (zero direct SDK imports or provider URLs in components):

### Current Visitor-Phase Data & Submission Adapters
- `readLocalCollection(storageKey)` & `appendLocalSubmission(storageKey, payload)` — Currently called by `contactService.js` and `faqService.js` to store and read visitor submissions in browser `localStorage` (browser-local, non-permanent storage; errors under restricted storage are safely ignored).
- `fetchPublicCollection(resourceKey, localFallback)` — Implemented adapter supporting `local` fallback reads or `GET ${VITE_API_BASE_URL}/api/${resourceKey}` when `VITE_DATA_SOURCE_MODE=api` (ready for domain services to adopt once API endpoints exist; domain services currently import local modules from `client/src/data/`).
- `submitVisitorRecord(storageKey, endpointPath, payload)` — Implemented adapter routing submissions to `appendLocalSubmission` in `local` mode or `POST ${VITE_API_BASE_URL}/api/${endpointPath}` in `api` mode.

### Future Integration Boundaries (Not Yet Active)
- `uploadFile(fileRef, folder)` — Media upload boundary stub (throws an error when `VITE_API_BASE_URL` is set; intended for future Admin CMS uploads via S3 / Cloudinary / Express endpoints configured strictly in env variables).
- `sendNotification(templateKey, recipient, data)` — Notification boundary stub returning a local placeholder object (intended for future server-side SMTP/alert delivery; never expose email credentials in frontend code).

---

## 4. Security & Section K Privacy Design

- **Athlete & Coach Data Minimization (`publicRecordPrivacyFilter.js`):** Strips `phoneNumber`, `emailAddress`, `dateOfBirth`, and `guardianContactDetails`; enforces `publicVisibility === 'Public'` and `consentStatus === 'Approved'`; hides coach phone/email unless `showContactPhonePublicly` / `showContactEmailPublicly` is true.
- **Input Validation & Escaping:** `contactService.js` enforces exact 10-digit numeric phone input and strict RFC-style email format validation; `faqService.js` enforces topic, message length, email, and consent checks. React JSX automatically escapes rendered text; `dangerouslySetInnerHTML`, `eval`, and `innerHTML` are forbidden.
- **Safe External Links & Secrets:** All `target="_blank"` anchors carry `rel="noopener noreferrer"`; `<meta name="referrer" content="no-referrer" />` safely handles CDN image loading without exposing origin headers. Frontend reads only public `VITE_*` config keys.

---

## 5. Future-Phase Admin Architecture (`PERMISSIONS_PURI.docx` Reference — NOT Implemented)

Admin functionality is explicitly **out of scope** for the visitor-facing release and **must not** be built now. This section records the target design for the future Admin & CMS phase:

### A. Planned Role-Based Access Control (RBAC)
1. **Super Admin / Association President / General Secretary:** Full access across content modules, user/role management, site settings, form submission review, and audit logs.
2. **Content Editor / Media Coordinator:** Create/edit News, Events, Gallery albums/media, and FAQs within publish approval workflows (cannot alter roles or critical system settings).
3. **Dojo Coordinator / Coach Reviewer:** Manage assigned Dojo schedules, facility photos, and trial enquiries (scoped strictly to authorized `dojoId`).
4. **Moderator / Submission Reviewer:** View and update status of visitor Enquiry & FAQ Question submissions without modifying published association profile/constitution records.

### B. Planned Settings & Audit-Log Design (Future Server Phase)
- **Settings Module:** Centralized server-side collections controlling `NAVBAR_CONFIG` (including emergency header announcements & ticket source mode), form toggles (`formEnabled`, recipient routing), and `privacyConsentWording`.
- **Audit Log Design:** Append-only MongoDB/server collection (`audit_logs`) recording `{ actorId, actorRole, action ('CREATE'|'UPDATE'|'PUBLISH'|'ARCHIVE'|'EXPORT'), entityType, entityId, changedFieldsSummary, timestamp, ipHash }` for accountability whenever admin actions execute.
- **Enforcement Boundary:** All authentication (JWT/session cookies), password hashing (`bcryptjs`), RBAC middleware, and consent audits execute strictly inside `server/` APIs — never via client-only route hiding.
