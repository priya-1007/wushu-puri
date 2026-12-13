# M1 — Task 03: Global Navbar, Header Message, Footer & Routing Shell

**Milestone:** M1 — Architecture, Shared UI, Data Layer & Global Shell  
**Status:** Completed

## What Needs to Be Built
Upgrade `Navbar.jsx`, add `HeaderAnnouncementBar.jsx` (for optional admin-configured header messages), upgrade `Footer.jsx` to consume `siteService.js`, and wire all 9 public page routes plus 404 fallback in `App.jsx`.

## Why It Is Required
Every visitor-facing page shares the sticky global header, optional header announcement bar, responsive mobile menu, share/dark-mode controls, and footer. Wiring navigation from `siteService.js` guarantees single-source consistency with Section J data fields.

## Functionality
- `siteService.js`: Returns visible top-level nav items and nested `More` submenu items sorted by `displayOrder`, `headerMessage` when `showHeaderMessage` is true, Join Us button config, and footer details.
- `HeaderAnnouncementBar.jsx`: Conditionally renders `navbarAnnouncementLabel` and `headerMessage` above/inside the header only when `showHeaderMessage === true`.
- `Navbar.jsx`: Renders brand emblem + name, desktop primary nav + `More` dropdown (`Explore Dojos`, `FAQs`), Share button (Web Share API / clipboard fallback), Dark/Light toggle (`pwa-theme`), Join Us CTA (`showJoinUsButton`), and mobile hamburger drawer.
- `Footer.jsx`: Renders association summary, emblem, Quick Links, contact & address lines, social links, and copyright line.
- `App.jsx`: Maps `/`, `/about-us`, `/explore-dojos`, `/news`, `/events`, `/achievements`, `/gallery`, `/faqs`, `/contact-us`, and `*` (NotFoundPage).

## Components Involved
- `HeaderAnnouncementBar.jsx`
- `Navbar.jsx`
- `Footer.jsx`
- `App.jsx`
- `NotFoundPage.jsx`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section J)
- `associationLogo`, `associationNameInNavbar`, `navigationItemLabel`, `navigationItemDestination`, `navigationItemDisplayOrder`, `showNavigationItem`, `parentNavigationItem`, `navbarAnnouncementLabel`, `headerMessage`, `showHeaderMessage`, `joinUsButtonLabel`, `joinUsButtonDestination`, `showJoinUsButton`, `footerAssociationSummary`, `footerLogo`, `copyrightLegalWording`, `footerContactLine`, `footerAddressLine`, `footerLinkGroupHeading`.

## How It Will Be Implemented
1. Create `client/src/services/siteService.js` reading from `siteConfigData.js` (and later merging News/Announcements for Live Updates).
2. Create `client/src/components/common/HeaderAnnouncementBar.jsx`.
3. Refactor `Navbar.jsx` and `Footer.jsx` to read configuration from `siteService.js`.
4. Rename/refactor `PlaceholderPage.jsx` to `NotFoundPage.jsx` for unmatched `*` routes and incrementally replace placeholder routes as each page milestone completes.

## Files Created or Modified
- Create: `client/src/services/siteService.js`
- Create: `client/src/components/common/HeaderAnnouncementBar.jsx`
- Create: `client/src/pages/NotFoundPage.jsx`
- Modify: `client/src/components/common/Navbar.jsx`
- Modify: `client/src/components/common/Footer.jsx`
- Modify: `client/src/App.jsx`

## Dependencies & Acceptance Criteria
- **Dependencies:** M1 Tasks 01–02.
- **Acceptance Criteria:**
  - All 9 primary & `More` navigation links route correctly without full page reloads.
  - Dark mode toggle persists across page reloads via `localStorage`.
  - Mobile drawer opens/closes cleanly and closes when any link is clicked.
  - Optional `HeaderAnnouncementBar` toggles cleanly based on `showHeaderMessage`.
