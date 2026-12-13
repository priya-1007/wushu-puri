# Puri District Wushu Association — Visitor-Facing Website Implementation Plan

## 1. Scope & Guiding Principles

This document defines the complete implementation plan for the **public, visitor-facing website** of the **Puri District Wushu Association (Odisha, India)**.

### Strict Scope Boundaries
- **In Scope:** All 10 public page routes (`/`, `/about-us`, `/explore-dojos`, `/dojos/:slug`, `/news`, `/events`, `/achievements`, `/gallery`, `/faqs`, `/contact-us`) plus the `*` 404 fallback (`NotFoundPage`), interactive UI features (filters, search, carousels, maps, calendars, modals, visitor enquiry & FAQ question submission forms), automatic calculations (medal statistics, live updates aggregation, hierarchy tree resolution), responsive desktop/tablet/mobile layouts, and light/dark mode support.
- **Out of Scope (Future Phase Only):** Admin dashboard, admin login/authentication, admin registration, CMS editing UI, role management, permission enforcement UI, and admin CRUD interfaces.
- **Reference Documents:**
  - `DATAFIELD_PURI.docx` — Primary schema and content reference for every page, section, field, relationship, and privacy rule.
  - `PERMISSIONS_PURI.docx` — Future-phase admin reference only; informs data-service separation (One-item vs Many-item vs Visitor-submitted collections) without implementing admin features now.
  - `stitch_puri_wushu_association_website.zip` — Visual identity, color palette, typography, spacing, and section layout reference across the 9 Stitch HTML templates.

### Key Architectural Corrections Identified During Project Inspection
1. **Brochure Placement:** The existing `client/src/pages/Home.jsx` and `AboutAssociationSection.jsx` rendered a `View Brochure` button and `BrochureModal` on the Home page. Per scope rules and the Stitch Home design, **the Association Brochure must appear only on the About Us page, not on the Home page**.
2. **Feature-Based Folder Structure:** The current `client/src/components/home/` + `client/src/data/homeData.js` layout will be reorganized into a clean feature-based architecture (`features/`, `pages/`, `components/common/`, `data/`, `services/`).
3. **400-Line Limit & Single Responsibility:** Every file must have one clear responsibility and remain strictly under 400 lines. Large modals, pages, or widgets will be split into focused sub-components.
4. **Placeholder & Official Info Integrity:** No official association claims, phone numbers, addresses, or personal names are fabricated. All unverified values remain clearly marked placeholders (e.g., `[President Name]`, `[Athlete Name]`, `+91 XXXXXXXXXX`, `[Approved PDF File URL]`) matching the supplied documents.
5. **Privacy Rules (Section K of Data Fields):** Athlete private details (phone, email, full date of birth, guardian contact details) are excluded from public payloads and gated by `publicVisibility` / `consentStatus` flags in the data/service layer.

---

## 2. Target Feature-Based Directory Structure

```text
client/src/
├── App.jsx                         # Root router (10 public page routes incl. /dojos/:slug + 404) & layout shell
├── main.jsx                        # Vite React entry point
├── index.css / App.css             # Tailwind layers & keyframe animations (sparkle, live-ticker)
├── assets/images/                  # Local visual assets (emblem-logo.png, sponsors-strip.png)
├── components/
│   └── common/                     # Shared primitives & layout (consistent with AGENTS.md)
│       ├── Navbar.jsx
│       ├── HeaderAnnouncementBar.jsx
│       ├── Footer.jsx
│       ├── Button.jsx
│       ├── SectionHeading.jsx
│       ├── PhotoSlider.jsx
│       ├── PageHeroWave.jsx
│       ├── ModalShell.jsx
│       ├── BrochureModal.jsx       # Used exclusively on About Us page
│       ├── FilterPills.jsx
│       ├── SearchInput.jsx
│       └── EmptyState.jsx
├── data/                           # Local datasets (current mode) aligned with DATAFIELD_PURI.docx
│   ├── siteConfigData.js           # Navbar, header message, footer, global contact/socials, brochure
│   ├── homeData.js                 # Home hero, quick nav cards, about preview, testimonials, partners
│   ├── aboutData.js                # Association profile, Wushu info, mission/vision, history, members
│   ├── dojosData.js                # Dojos, linked coaches, district map config, dojo gallery & reviews
│   ├── newsData.js                 # News articles & announcements/notices
│   ├── eventsData.js               # Events, event details, sub-events, calendar config
│   ├── achievementsData.js         # Achievement records, medal stats config, recognitions, spotlights
│   ├── galleryData.js              # Gallery albums & album media items (photos + videos)
│   ├── faqsData.js                 # Published FAQs & Ask a Question form configuration
│   └── contactData.js              # Contact details, address/map, phones/emails, enquiry form config
├── services/                       # Data-access, relationships, auto-calculations & form persistence
│   ├── apiClient.js                # Local storage & future API mode boundary adapter (`local` mode active; `api` mode is future capability)
│   ├── publicRecordPrivacyFilter.js # Section K privacy & consent record sanitizer
│   ├── siteService.js              # Navbar, footer, header message, auto+manual Live Updates
│   ├── homeService.js              # Dynamic homepage previews from source records
│   ├── aboutService.js             # About data, hierarchy tree builder (reportsTo), brochure
│   ├── dojoService.js              # Dojo search/filter, linked coaches, privacy-safe coach contacts
│   ├── newsService.js              # Published news & active pinned notices filtering/search
│   ├── eventService.js             # Upcoming/past filtering, calendar grouping, sorted sub-events
│   ├── achievementService.js       # Auto medal calculations, filtering, news/event cross-links
│   ├── galleryService.js           # Published albums, sorted media items, related event links
│   ├── faqService.js               # Published FAQs search/filter & visitor question submissions
│   └── contactService.js           # Contact info & visitor enquiry submission with validation
├── features/                       # Feature-specific UI components (1 folder per page/domain)
│   ├── home/components/
│   ├── about/components/
│   ├── dojos/components/           # DojosHeroSection, DojoDirectorySection, DojoCard, DistrictMapSection, TrainingStandardsSection, DojoTestimonialsSection, DojoDetailModal, DojoFacilityGallerySlider
│   ├── news/components/
│   ├── events/components/
│   ├── achievements/components/
│   ├── gallery/components/
│   ├── faqs/components/
│   └── contact/components/
└── pages/                          # Thin route page orchestrators (10 public page routes + 404 fallback)
    ├── HomePage.jsx
    ├── AboutUsPage.jsx
    ├── ExploreDojosPage.jsx
    ├── NewsPage.jsx
    ├── EventsPage.jsx
    ├── AchievementsPage.jsx
    ├── GalleryPage.jsx
    ├── FaqsPage.jsx
    ├── ContactUsPage.jsx
    └── NotFoundPage.jsx
```

---

## 3. Data Relationships & Automatic Calculations

1. **Live Updates Ticker (`siteService.js`):**
   - Automatically pulls published `NewsArticles` and active `Announcements` (within display dates) when `updateSource === 'Automatic'`, merges optional `headerMessage` when `alsoShowHeaderMessageInLiveUpdates` is true, and includes manual ticker items sorted by `displayPriority`.
2. **Dynamic Homepage Previews (`homeService.js`):**
   - Pulls records marked `showOnHomepage` from `newsData`, `eventsData`, `dojosData`, `achievementsData`, and `galleryData`, respecting configured `numberOfItemsToShow` and display order.
3. **Organisational Hierarchy Tree (`aboutService.js`):**
   - Builds the multi-tier hierarchy dynamically from `AssociationMembers` using `reportsTo` parent references and `displayOrder`, showing only records where `showMemberProfile === true`.
4. **Dojo → Coaches, Gallery & Testimonials (`dojoService.js`):**
   - Joins `Coaches`, `DojoGalleryItems`, and `DojoTestimonials` (only `approvedForPublication === true`) to each `Dojo` via `dojoId`. Enforces coach contact privacy defaults unless explicitly authorized for public display.
5. **Events → Event Details & Sub-Events (`eventService.js`):**
   - Joins `SubEvents` to parent `EventRecord` via `parentEventId`, sorted by `subEventDate` and `displayOrder`. Reuses the exact same `EventRecord` array for both the Event Calendar widget and Event lists.
6. **Achievements → Medal Statistics & Cross-Links (`achievementService.js`):**
   - Automatically calculates `competitionYear` from `competitionDate`, total medals, Gold/Silver/Bronze totals, totals by `achievementCategory` (International/National/State/District), and totals by `ageCategory` (Super Junior/Sub-Junior/Junior/Senior) directly from published `AchievementRecords`.
   - Links Achievement Details to related `NewsArticles` (`relatedNewsId`) and `EventRecords` (`relatedEventId`).
7. **Gallery → Related Events (`galleryService.js`):**
   - Joins `AlbumMediaItems` to `GalleryAlbums` via `parentAlbumId` and links albums to `EventRecords` via `relatedEventId`.
8. **Visitor Form Submissions (`contactService.js`, `faqService.js`):**
   - Validates visitor inputs against each form's configuration (`formEnabled`, optional fields, consent requirement) and stores submitted records in the visitor's browser `localStorage` (`pwa_enquiries`, `pwa_submitted_questions`) in the current `local` operating mode. These local submissions remain in the visitor's browser and are **not automatically delivered to association administrators**. Switching to backend `POST` endpoints via `apiClient.js` (`api` mode) is a future integration capability.

---

## 4. Visual Identity & Design System Preservation

Preserved from `client/tailwind.config.js` and Stitch HTML templates:
- **Colors:** `deep-dark-teal` (`#0F3139`), `ocean-teal` (`#15525E`), `sand-ivory` (`#FAF3E6`), `temple-gold` (`#E5A94C`), `heritage-red` (`#B93A32`), `surface` (`#FFFFFF`), `surface-dark` (`#0B1114`), `surface-dark-elevated` (`#141D22`).
- **Typography:** `Wix Madefor Display` (display/headline), `Instrument Sans` (title/body/label), `Spline Sans Mono` (mono tags/dates), Material Symbols Outlined icons.
- **Dark Mode:** Class-based (`dark` on `<html>`) persisted via `localStorage` (`pwa-theme`).

---

## 5. Milestone Execution Order

1. **M1:** Architecture, Shared UI, Data Schemas & Global Shell
2. **M2:** Home Page Refactor & Dynamic Previews (Brochure removed from Home)
3. **M3:** About Us Page (Includes Association Brochure, Hierarchy Tree & About Wushu)
4. **M4:** Explore Dojos Page (Directory, Interactive District Map, Coaches & Modal)
5. **M5:** News & Announcements Page (Ticker, Search, Filters, Notices & Article Modal)
6. **M6:** Events & Calendar Page (Visual Calendar, Upcoming/Workshops/Past & Sub-Events Modal)
7. **M7:** Achievements & Medal Archive Page (Auto Medal Stats, Roll of Honor, Archive, Spotlights & Recognitions)
8. **M8:** Gallery Page (Category Filters, Masonry Grid, Action Slider, Lightbox & Video Reels)
9. **M9:** FAQs Page (Category Filters, Search, Accordion & Ask a Question Form)
10. **M10:** Contact Us Page (Contact Details, Enquiry Form & Headquarters Location Map)
11. **M11:** Cross-Page Integration, Responsiveness, Accessibility & End-to-End QA *(M11 Task 03 live browser end-to-end verification remains pending until completed in an isolated, safe browser environment)*
