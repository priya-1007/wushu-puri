# M13 — Task 01: Migrate Public Domain Services to API Mode

**Milestone:** M13 — Database-Backed Public Website & Visitor Forms  
**Status:** Pending

## What Needs to Be Built
Wire `client/src/services/apiClient.js` and domain services (`siteService`, `homeService`, `aboutService`, `dojoService`, `newsService`, `eventService`, `achievementService`, `galleryService`, `faqService`, `contactService`) to load live records from `/api/public/*` when `VITE_DATA_SOURCE_MODE=api`, while preserving clean `local` demo mode fallback.

## Key Rules
- Feature components (`client/src/features/**`) never import `apiClient.js` directly; they read exclusively from domain services.
- Configure Vite dev proxy (`/api` -> `http://localhost:4000`) in `client/vite.config.js` so frontend & backend share one origin cleanly.
- Footer dynamically reads Navbar menu labels (Quick Links), `navbar_logo` image, and Contact screens (`association_address`, `contact_channels`, `social_links`).

## Acceptance Criteria
- Switching `VITE_DATA_SOURCE_MODE=api` renders all 10 public pages seamlessly from MongoDB with zero broken images or console errors.
- Local demo mode still runs cleanly when no backend is started.
