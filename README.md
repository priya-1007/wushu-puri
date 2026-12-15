# Puri District Wushu Association — Official Website & Admin CMS

Full-stack web portal and custom CMS platform for the **Puri District Wushu Association (Odisha, India)**.

- **Phase 1 (`M1`–`M11` — Completed):** Visitor-facing public website (`/` routes in `client/`).
- **Phase 2 (`M12`–`M18` — Planned & Configured):** Express + MongoDB backend (`server/`), API-backed public data & visitor forms, Cloudinary media uploads, and Admin CMS Panel (`/admin/*`) with custom dynamic Roles & `<word>.<action>` Permissions ([`CMS_Requirements_Puri_v0.1.pdf`](CMS_Requirements_Puri_v0.1.pdf)).

---

## 1. Technology Stack

- **Frontend (`client/`):** React 19, React Router DOM 7, Vite 8, Tailwind CSS 3 (`@tailwindcss/forms`)
- **Backend (`server/`):** Node.js 20+, Express 5, Mongoose 9, `bcryptjs`, CORS, cookie/JWT session auth, Cloudinary SDK (`M12+`)
- **Code Quality & Testing:** Oxlint, `.editorconfig` + `.prettierrc.json`, Node native test runner (`node --test`), CI workflow (`.github/workflows/ci.yml`)

Stack rationale and Phase 2 trade-offs are documented in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) and [`docs/ADMIN_IMPLEMENTATION_PLAN.md`](docs/ADMIN_IMPLEMENTATION_PLAN.md).

---

## 2. Project Folder Structure

```text
wushu-puri/
├── AGENTS.md                         # Mandatory AI agent & contributor rules
├── README.md                         # Setup, run commands & CI guide
├── CMS_Requirements_Puri_v0.1.pdf    # Approved CMS requirements specification
├── .github/workflows/ci.yml          # Automated CI running client & server checks
├── docs/
│   ├── ARCHITECTURE.md               # System architecture & stack trade-offs
│   ├── IMPLEMENTATION_PLAN.md        # Phase 1 visitor website plan (M1–M11)
│   ├── ADMIN_IMPLEMENTATION_PLAN.md  # Phase 2 Backend & Admin CMS plan (M12–M18)
│   ├── MILESTONES_INDEX.md           # Full M1–M18 milestone & task index
│   ├── PROGRESS_TRACKER.md           # Live milestone verification status
│   └── m1-* ... m18-*                # Milestone task specification folders
├── client/                           # React + Vite frontend (`client/.env.example`)
│   ├── public/images/                # Optimized local WebP images
│   ├── scripts/                      # Hygiene & file-limit verification
│   ├── tests/                        # Service, privacy & SSR render tests
│   └── src/
│       ├── components/common/        # Shared UI primitives & Navbar/Footer
│       ├── data/                     # Local fallback datasets
│       ├── services/                 # Domain rules, privacy filters & apiClient
│       ├── features/<domain>/        # Public feature modules (+ future admin modules)
│       └── pages/                    # Route-level page orchestrators
└── server/                           # Express + MongoDB backend (`server/.env.example`)
    ├── tests/                        # API, RBAC & security tests
    └── src/
        ├── app.js                    # Express app configuration & routes
        ├── index.js                  # HTTP server entry point
        ├── config/                   # DB & service configuration
        ├── models/                   # Planned M12 Mongoose models
        ├── middleware/               # Planned M14/M15 auth & permission guards
        ├── services/                 # Planned business & security rules
        └── routes/                   # REST endpoints
```

---

## 3. Prerequisites & Local Environment Setup

### Prerequisites
- **Node.js 20+** (verified with Node v26) and **npm**
- **MongoDB** (local MongoDB Community Server or MongoDB Atlas URI — needed starting `M12`)

### 1. Configure Environment Templates
```powershell
# Frontend (optional overrides; runs in local mode by default)
copy client\.env.example client\.env

# Backend (fill MONGODB_URI and secrets when working on server/M12+)
copy server\.env.example server\.env
```
> Never commit `.env` or `.env.local` files, and never put private keys into `client/` (`VITE_*`).

### 2. Install Dependencies
```powershell
cd client
npm install

cd ..\server
npm install
```

---

## 4. Running Locally

### Frontend (Visitor Website)
```powershell
cd client
npm run dev
# Opens at http://localhost:5173/
```

### Backend API Server
```powershell
cd server
npm run dev
# Starts API on http://localhost:4000 (health check: GET /api/health)
```

---

## 5. Linting, Formatting, Testing & Single CI Command

Run `npm run ci` inside **both** `client/` and `server/` before every commit/PR:

### Client CI (`client/`)
```powershell
cd client
npm run ci
```
Runs sequentially:
1. `npm run lint` — Oxlint static analysis
2. `npm run format:check` — Prettier formatting check
3. `npm run hygiene:check` — `< 400` line limit, 2-space indent, outside-image ban, privacy/security pattern checks
4. `npm test` — Node test suite (`client/tests/*.test.js`)
5. `npm run build` — Production Vite bundle build

### Server CI (`server/`)
```powershell
cd server
npm run ci
```
Runs sequentially:
1. `npm run lint` — Oxlint static analysis
2. `npm run format:check` — Prettier formatting check
3. `npm test` — Node backend test suite (`server/tests/*.test.js`)

---

## 6. Roadmap & Documentation

- Master index of all milestones (`M1`–`M18`): [`docs/MILESTONES_INDEX.md`](docs/MILESTONES_INDEX.md)
- Phase 2 Backend & Admin CMS architecture plan (`M12`–`M18`): [`docs/ADMIN_IMPLEMENTATION_PLAN.md`](docs/ADMIN_IMPLEMENTATION_PLAN.md)
- Progress tracker: [`docs/PROGRESS_TRACKER.md`](docs/PROGRESS_TRACKER.md)
