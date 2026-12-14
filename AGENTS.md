# AGENTS.md — Puri District Wushu Association Website

Mandatory project rules for every AI coding agent and contributor working in this repository. Read and follow this file at the start of every session.

## 1. Project Overview & Current Scope
- **Project:** Official public website for **Puri District Wushu Association (Odisha, India)**.
- **Active Development Scope (Visitor-Facing ONLY):**
  - Public routes only: `/`, `/about-us`, `/explore-dojos`, `/dojos/:slug`, `/news`, `/events`, `/achievements`, `/gallery`, `/faqs`, `/contact-us`, and `*` fallback (`NotFoundPage`).
  - **Strict Restriction — NO Admin Features in Current Scope:**
    - Do **NOT** implement admin dashboards, admin login/registration/authentication, CMS content editors, admin CRUD panels, role management UIs, or live permission enforcement.
    - Use `docs/requirements/DATAFIELD_PURI.docx` as the content/schema reference and `docs/requirements/PERMISSIONS_PURI.docx` strictly as **future architecture reference** (`docs/ARCHITECTURE.md`).
- **Brochure Rule:** Association Brochure (`BrochureSection` + `BrochureModal`) renders **exclusively** on `/about-us`, **never** on `/`.

## 2. Folder Structure & File Naming Conventions
- Keep all frontend code feature-based inside `client/src/`:
  - `components/common/` — Shared reusable UI primitives & global layout (`Navbar`, `Footer`, `Button`, `ModalShell`, `FilterPills`, `SearchInput`, `EmptyState`, `PageHeroWave`, `BrochureModal`, `HeaderAnnouncementBar`, `PhotoSlider`, `SectionHeading`, `SiteImage`, `PageLoading`).
  - `features/<feature>/components/` — Feature-scoped UI components (`home`, `about`, `dojos`, `news`, `events`, `achievements`, `gallery`, `faqs`, `contact`).
  - `data/` — Structured domain datasets aligned with `docs/requirements/DATAFIELD_PURI.docx`.
  - `services/` — Business rules, data relationships, automatic calculations, privacy filtering, and adapter boundaries (`apiClient.js`).
  - `pages/` — Thin route orchestrators connecting services to feature components.
- Keep all planning & technical docs inside `docs/` (`m1-*`..`m11-*`, `MILESTONES_INDEX.md`, `PROGRESS_TRACKER.md`, `IMPLEMENTATION_PLAN.md`, `ARCHITECTURE.md`).
- **Self-Explanatory Names:** Every file and folder name must describe its exact purpose (`publicRecordPrivacyFilter.js`, `MedalArchiveSection.jsx`). Never create vague files (`utils.js`, `helpers.js`, `common.js`, `data.js`, `misc.js`).

## 3. Component & Code Quality Standards
- **Single Responsibility:** One clear purpose per file; keep page composition (`pages/*.jsx`), data (`data/*.js`), business logic (`services/*.js`), and UI components separate.
- **No Content Inside Components:** Components never contain content (text lists, image lists). Content lives in `data/` and is read through a service.
- **Image Rendering (`SiteImage`):** Render images only through `SiteImage`. It is lazy by default, and only the first hero image gets `priority`.
- **400-Line Limit:** Every file, CSS included, stays **under 400 lines** (`.js`, `.jsx`, `.css`). Split large sections, stylesheets, modals, or datasets into smaller focused files (`dojoCoachesAndMediaData.js`, `subEventsData.js`, `recognitionsAndSpotlightsData.js`).
- **Design System Integrity:** Preserve Stitch typography (`Wix Madefor Display`, `Instrument Sans`, `Spline Sans Mono`), palette tokens (`deep-dark-teal`, `ocean-teal`, `sand-ivory`, `temple-gold`, `heritage-red`), dark mode support (`dark:` variants), and responsive breakpoints (`sm:`, `md:`, `lg:`).
- **No Unverified Claims / Official Facts:** Never invent phone numbers, addresses, emails, official registrations, or personal names. Keep unverified fields clearly marked placeholders (e.g., `[President Name]`, `+91-XXXXXXXXXX`, `contact@example.org`).

## 4. External Service, Media & Architecture Rules
- **Service Boundary:** Feature components must **never** call third-party provider SDKs or raw `fetch` URLs directly, and must **never** import `apiClient.js`. Feature components use domain services (`services/*.js`) only; services delegate network/storage/media calls through `client/src/services/apiClient.js`.
- **Media Storage & URLs:** Never link images from outside sites, and `data/` files must never contain outside image links (the hygiene check enforces this). Store images in `client/public/images/` as WebP under `200 KB`: hero and full-width images `1600 px` wide, card images about `800 px` wide, and portraits and thumbnails `512 px` wide. Get image URLs only through `getImageUrl()`.
- **Form Submissions:** All form submissions go through `submitVisitorRecord()`. Never call `appendLocalSubmission()` from a service.
- Name adapter functions by capability (`uploadFile`, `sendNotification`, `fetchPublicCollection`, `submitVisitorRecord`), not by vendor.
- Keep provider URLs and configuration keys in `.env` variables documented in `.env.example`.

## 5. Security & Privacy Standards (Section K)
- Never expose private athlete fields (`phoneNumber`, `emailAddress`, `dateOfBirth`, `guardianContactDetails`) or non-public coach contacts (`showContactPhonePublicly === false`) in public payloads. Always run public athlete/coach collections through `publicRecordPrivacyFilter.js`.
- Never place secrets, tokens, or private credentials in `client/` code or commit `.env`.
- Sanitize/validate all visitor form inputs cleanly (phone: 10-digit numeric cap; email: strict format & whitespace stripping; required consent checkbox).
- Never use `dangerouslySetInnerHTML`, `eval`, or `innerHTML`.
- All external links with `target="_blank"` must include `rel="noopener noreferrer"`.

## 6. Linting, Formatting, Testing, Git & CI
- Always preserve working configs in `client/.oxlintrc.json`, `server/.oxlintrc.json`, `.editorconfig`, `client/.prettierrc.json`, and `server/.prettierrc.json`.
- **Git & Pull Request Workflow:** One branch and one pull request per milestone. Make one change per commit (even when fixes come from one review), commit after every task, run `npm run ci` in both `client/` and `server/` before every pull request, and never merge a pull request until its CI checks are green.
- Before finishing any milestone or task, run the CI command in both `client/` and `server/`:
  ```powershell
  npm run ci
  ```
  - `client/`: `npm run lint && npm run format:check && npm run hygiene:check && npm test && npm run build`
  - `server/`: `npm run lint && npm run format:check && npm test`
- Never mark any milestone or task complete in `docs/PROGRESS_TRACKER.md` or `docs/MILESTONES_INDEX.md` until all CI checks pass and all task requirements are verified.
