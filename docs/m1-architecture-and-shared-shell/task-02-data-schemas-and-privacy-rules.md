# M1 — Task 02: Data Schemas, Placeholder Rules & Privacy Filtering

**Milestone:** M1 — Architecture, Shared UI, Data Layer & Global Shell  
**Status:** Completed

## What Needs to Be Built
Create the base API/data-service boundary (`apiClient.js`), global site configuration dataset (`siteConfigData.js`), and privacy/consent filtering utilities enforcing Section K ("Privacy and Access Rules") of `DATAFIELD_PURI.docx`.

## Why It Is Required
Separating data definitions (`src/data/`) and data-access/transformation logic (`src/services/`) keeps UI components purely presentational and allows seamless future migration to a backend CMS API without modifying components or exposing private athlete fields.

## Functionality
- `apiClient.js`: Defines a clean async/sync data provider wrapper (and `localStorage` helper for visitor form submissions) ready for future REST API integration.
- `siteConfigData.js`: Holds Global Website Elements (`Navbar Content and Logo`, `Header message`, `Footer Content`, `Brochure` metadata) using supplied copy and clearly marked placeholders (`[Approved PDF File URL]`, `+91 XXXXX XXXXX`, etc.).
- Privacy guard helpers: Ensure private personal attributes (`phoneNumber`, `emailAddress`, `dateOfBirth`, `guardianDetails`) are stripped or omitted from public responses unless explicitly marked public and approved (`publicVisibility === 'Public'` and `consentStatus === 'Approved'`).

## Components Involved
- Data & Service foundation consumed by `Navbar`, `Footer`, and all 9 page features.

## Relevant Data Fields (`DATAFIELD_PURI.docx` Sections J & K)
- **Navbar Content and Logo:** `associationLogo`, `associationNameInNavbar`, `navigationItems` (`label`, `destination`, `displayOrder`, `showNavigationItem`, `parentNavigationItem`), `navbarAnnouncementLabel`, `headerMessage`, `showHeaderMessage`, `alsoShowHeaderMessageInLiveUpdates`, `joinUsButtonLabel`, `joinUsButtonDestination`, `showJoinUsButton`.
- **Footer Content:** `footerAssociationSummary`, `footerLogo`, `copyrightLegalWording`, `footerContactLine`, `footerAddressLine`, `footerLinkGroupHeading`.
- **Privacy and Access Rules (Section K):** `athleteDisplayName`, `publicVisibility` (`Public` / `Admin only`), `consentStatus` (`Pending` / `Approved` / `Not approved`); private fields (`phoneNumber`, `emailAddress`, `dateOfBirth`, `guardianContactDetails`) excluded from public outputs.

## How It Will Be Implemented
1. Create `client/src/services/apiClient.js` with `readLocalCollection`, `appendLocalSubmission`, and a `DATA_SOURCE_MODE` config constant (`'local'`).
2. Create `client/src/services/publicRecordPrivacyFilter.js` providing `isPubliclyApproved(record)` and `sanitizePublicAthleteRecord(record)`.
3. Create `client/src/data/siteConfigData.js` matching Section J fields and Stitch navbar/footer content.

## Files Created or Modified
- Create: `client/src/services/apiClient.js`
- Create: `client/src/services/publicRecordPrivacyFilter.js`
- Create: `client/src/data/siteConfigData.js`

## Dependencies & Acceptance Criteria
- **Dependencies:** Task 01 (folder structure).
- **Acceptance Criteria:**
  - `sanitizePublicAthleteRecord` removes private keys (`phoneNumber`, `emailAddress`, `dateOfBirth`, `guardianContactDetails`) from any athlete/spotlight/achievement payload.
  - `isPubliclyApproved` blocks records whose `consentStatus !== 'Approved'` or `publicVisibility !== 'Public'`.
  - No invented official details appear in `siteConfigData.js`; placeholders are explicitly marked.
