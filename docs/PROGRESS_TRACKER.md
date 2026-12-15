# Puri District Wushu Association — Progress Tracker

## Phase 1 — Public Visitor Website (`M1`–`M11`)

| Milestone | Title | Tasks Completed | Status | Last Verified |
| --- | --- | --- | --- | --- |
| M1 | Architecture, Shared UI, Data Layer & Global Shell | 3 / 3 | Completed | 2026-12-13 |
| M2 | Home Page Refactor & Dynamic Previews | 3 / 3 | Completed | 2026-12-13 |
| M3 | About Us Page | 5 / 5 | Completed | 2026-12-13 |
| M4 | Explore Dojos Page | 4 / 4 | Completed | 2026-12-13 |
| M5 | News & Announcements Page | 4 / 4 | Completed | 2026-12-13 |
| M6 | Events & Calendar Page | 4 / 4 | Completed | 2026-12-13 |
| M7 | Achievements & Medal Archive Page | 4 / 4 | Completed | 2026-12-13 |
| M8 | Gallery Page | 4 / 4 | Completed | 2026-12-13 |
| M9 | FAQs Page | 3 / 3 | Completed | 2026-12-13 |
| M10 | Contact Us Page | 3 / 3 | Completed | 2026-12-13 |
| M11 | Cross-Page Integration & End-to-End QA | 2 / 3 | In Progress | 2026-12-13 |

## Phase 2 — Backend API & Admin CMS Panel (`m12`–`m18`)

| Milestone | Title | Tasks Completed | Status | Last Verified |
| --- | --- | --- | --- | --- |
| m12 | Backend Data Layer, Seeder & Media Upload Adapter | 3 / 3 | Completed | 2026-12-15 |
| m13 | Database-Backed Public Website & Visitor Forms | 3 / 3 | Completed | 2026-12-15 |
| m14 | Admin Auth, Session Security, My Account & 5-Door Protection | 3 / 3 | Completed | 2026-12-15 |
| m15 | Custom Roles & Users Management (RBAC Core) | 3 / 3 | Completed | 2026-12-15 |
| m16 | CMS Content Editors: Home, About Us, Dojos & Members | 3 / 3 | Completed | 2026-12-15 |
| m17 | Dynamic CMS Editors & Read-Only Visitor Inboxes | 3 / 3 | Completed | 2026-12-15 |
| m18 | Navbar, Shared Logo, Footer, Platform Settings & QA | 3 / 3 | Completed | 2026-12-15 |

## Core Setup & Invariants
- Every source file (`.js`, `.jsx`, `.css`) stays under 400 lines with clear, self-explanatory names.
- All authorization checks lowercase `<word>.<action>` permissions on live MongoDB state — never role names.
- Brochure renders exclusively on `/about-us`; Contact details & `navbar_logo` each live in one source reused by Footer.
- Single CI verification runs cleanly via `npm run ci` in both `client/` and `server/`.
