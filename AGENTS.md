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
  - `components/common/` — Shared reusable UI primitives & global layout (`Navbar`, `Footer`, `Button`, `ModalShell`, `FilterPills`, `SearchInput`, `EmptyState`, `PageHeroWave`, `BrochureModal`, `HeaderAnnouncementBar`, `PhotoSlider`, `SectionHeading`).
  - `features/<feature>/components/` — Feature-scoped UI components (`home`, `about`, `dojos`, `news`, `events`, `achievements`, `gallery`, `faqs`, `contact`).
  - `data/` — Structured domain datasets aligned with `docs/requirements/DATAFIELD_PURI.docx`.
  - `services/` — Business rules, data relationships, automatic calculations, privacy filtering, and adapter boundaries (`apiClient.js`).
  - `pages/` — Thin route orchestrators connecting services to feature components.
- Keep all planning & technical docs inside `docs/` (`m1-*`..`m11-*`, `MILESTONES_INDEX.md`, `PROGRESS_TRACKER.md`, `IMPLEMENTATION_PLAN.md`, `ARCHITECTURE.md`).
- **Self-Explanatory Names:** Every file and folder name must describe its exact purpose (`publicRecordPrivacyFilter.js`, `MedalArchiveSection.jsx`). Never create vague files (`utils.js`, `helpers.js`, `common.js`, `data.js`, `misc.js`).

## 3. Component & Code Quality Standards
- **Single Responsibility:** One clear purpose per file; keep page composition (`pages/*.jsx`), data (`data/*.js`), business logic (`services/*.js`), and UI components separate.
- **400-Line Guideline:** Keep every `.js` and `.jsx` file **under 400 lines**. Split large sections, modals, or datasets into smaller focused files (`dojoCoachesAndMediaData.js`, `subEventsData.js`, `recognitionsAndSpotlightsData.js`).
- **Design System Integrity:** Preserve Stitch typography (`Wix Madefor Display`, `Instrument Sans`, `Spline Sans Mono`), palette tokens (`deep-dark-teal`, `ocean-teal`, `sand-ivory`, `temple-gold`, `heritage-red`), dark mode support (`dark:` variants), and responsive breakpoints (`sm:`, `md:`, `lg:`).
- **No Unverified Claims / Official Facts:** Never invent phone numbers, addresses, emails, official registrations, or personal names. Keep unverified fields clearly marked placeholders (e.g., `[President Name]`, `+91-XXXXXXXXXX`, `contact@example.org`).

## 4. External Service & Architecture Rules
- Feature components must **never** call third-party provider SDKs or raw `fetch` URLs directly. Call domain services (`services/*.js`), which delegate network/storage/media calls through `client/src/services/apiClient.js`.
- Name adapter functions by capability (`uploadFile`, `sendNotification`, `fetchPublicCollection`, `submitVisitorRecord`), not by vendor.
- Keep provider URLs and configuration keys in `.env` variables documented in `.env.example`.

## 5. Security & Privacy Standards (Section K)
- Never expose private athlete fields (`phoneNumber`, `emailAddress`, `dateOfBirth`, `guardianContactDetails`) or non-public coach contacts (`showContactPhonePublicly === false`) in public payloads. Always run public athlete/coach collections through `publicRecordPrivacyFilter.js`.
- Never place secrets, tokens, or private credentials in `client/` code or commit `.env`.
- Sanitize/validate all visitor form inputs cleanly (phone: 10-digit numeric cap; email: strict format & whitespace stripping; required consent checkbox).
- Never use `dangerouslySetInnerHTML`, `eval`, or `innerHTML`.
- All external links with `target="_blank"` must include `rel="noopener noreferrer"`.

## 6. Linting, Formatting, Testing & CI
- Always preserve working configs in `client/.oxlintrc.json`, `.editorconfig`, and `client/.prettierrc.json`.
- Before finishing any milestone or task, run the single CI command inside `client/`:
  ```powershell
  npm run ci
  ```
  (`npm run lint && npm run format:check && npm test && npm run build`).
- Never mark any milestone or task complete in `docs/PROGRESS_TRACKER.md` or `docs/MILESTONES_INDEX.md` until all CI checks pass and all task requirements are verified.
