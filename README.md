# Puri District Wushu Association — Official Website

Visitor-facing web portal for the **Puri District Wushu Association (Odisha, India)** — showcasing Wushu disciplines (Taolu & Sanda), affiliated district dojos, association leadership, achievements & medal archives, news & announcements, events calendar, photo/video gallery, FAQs, and visitor enquiries.

> **Current Phase Scope:** Visitor-facing public website only. Admin dashboard, authentication, CMS editors, and RBAC permission interfaces are intentionally excluded from this phase and documented for the future Admin phase inside [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

---

## 1. Technology Stack

- **Frontend:** React 19, React Router DOM 7, Vite 8, Tailwind CSS 3 (`@tailwindcss/forms`)
- **Code Quality & Testing:** Oxlint, `.editorconfig` + `.prettierrc.json` formatting rules, Node.js native test runner (`node --test`) + Vite SSR component render verification
- **Future Backend Scaffold (`server/`):** Node.js, Express 5, Mongoose 9 (not required for running the visitor website in `local` mode)

Full stack trade-offs and architectural design are documented in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

---

## 2. Project Folder Structure

```text
wushu-puri/
├── AGENTS.md                        # Mandatory AI agent & contributor rules
├── README.md                        # Repository setup, workflow & CI guide
├── docs/                            # Project architecture, milestones (M1–M11) & task docs
│   ├── ARCHITECTURE.md
│   ├── IMPLEMENTATION_PLAN.md
│   ├── MILESTONES_INDEX.md
│   ├── PROGRESS_TRACKER.md
│   ├── requirements/
│   │   ├── DATAFIELD_PURI.docx      # Content & data schema reference
│   │   └── PERMISSIONS_PURI.docx    # Future Admin RBAC reference (out of current scope)
│   └── m1-* ... m11-*               # Individual task specification files
├── server/                          # Express + MongoDB backend scaffold (.env.example)
└── client/                          # Public visitor React + Vite application
    ├── .env.example                 # Frontend environment variable template
    ├── .oxlintrc.json                # Oxlint rules
    ├── .prettierrc.json             # Code formatting rules
    ├── scripts/                     # Formatting & hygiene verification scripts
    ├── tests/                       # Service, security, and SSR component tests
    └── src/
        ├── App.jsx                  # Public routes (10 page routes + 404 fallback)
        ├── components/common/       # Shared Navbar, Footer, ModalShell, FilterPills, SearchInput, EmptyState
        ├── data/                    # Domain datasets aligned with docs/requirements/DATAFIELD_PURI.docx
        ├── services/                # Business rules, auto-calculations, privacy filters & apiClient adapter
        ├── features/<domain>/       # Feature-scoped components per page/domain
        └── pages/                   # Thin page orchestrators
```

---

## 3. Installation & Environment Setup

### Prerequisites
- **Node.js 20+** (verified with Node v26) and **npm**

### Install Frontend Dependencies
```powershell
cd client
npm install
```

### Environment Configuration
1. Copy the frontend template if customizing mode or API endpoints:
   ```powershell
   copy .env.example .env
   ```
2. Default frontend configuration runs cleanly in `VITE_DATA_SOURCE_MODE=local` without external credentials or API secrets.
3. Never commit `.env` files or place private tokens inside `VITE_*` variables.

*(For the future backend scaffold in `server/`, see `server/.env.example`.)*

---

## 4. Development Server & Build Commands

Run all commands inside `client/`:

```powershell
# Start local development server (http://localhost:5173/)
npm run dev

# Start dev server exposed on Wi-Fi network for mobile preview
npx vite --host

# Build production bundle into client/dist/
npm run build

# Preview production bundle locally
npm run preview
```

---

## 5. Linting, Formatting, Testing & Single CI Command

Run these commands inside `client/`:

```powershell
# Run Oxlint static analysis
npm run lint

# Run Prettier formatting check
npm run format:check

# Run 400-line limit, security & scope hygiene checks
npm run hygiene:check

# Run automated service, validation, privacy & SSR component tests
npm test

# Single CI command (runs lint + format:check + hygiene:check + tests + production build)
npm run ci
```

Run these commands inside `server/` before every pull request:

```powershell
# Run Oxlint static analysis and Node tests
npm run ci
```

---

## 6. Coding, Security & Agent Workflow Standards

- Read [`AGENTS.md`](AGENTS.md) at the start of every session.
- Maintain **single responsibility** per file, descriptive filenames, and **strictly `< 400` lines** per `.js`/`.jsx`/`.css` file.
- Association Brochure renders **only** on `/about-us`, **never** on `/`.
- All public athlete/coach records pass through [`client/src/services/publicRecordPrivacyFilter.js`](client/src/services/publicRecordPrivacyFilter.js) (Section K privacy rules).
- Feature code interacts with external storage/APIs strictly through capability-named adapters in [`client/src/services/apiClient.js`](client/src/services/apiClient.js).
- Track milestone and task statuses inside [`docs/MILESTONES_INDEX.md`](docs/MILESTONES_INDEX.md) and [`docs/PROGRESS_TRACKER.md`](docs/PROGRESS_TRACKER.md).
