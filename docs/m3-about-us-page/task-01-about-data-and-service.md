# M3 — Task 01: About Us Data Schemas & Hierarchy Service

**Milestone:** M3 — About Us Page  
**Status:** Completed

## What Needs to Be Built
Create `aboutData.js` and `aboutService.js` covering Association Profile, Mission & Vision, History Milestones, Core Values, About Wushu (Taolu & Sanda), Association Members with `reportsTo` hierarchy relationships, and the Association Brochure record.

## Why It Is Required
The About Us page aggregates four major data entities from `DATAFIELD_PURI.docx` Section B, including a dynamic organisational hierarchy tree computed from `reportsTo` parent references and the exclusive Association Brochure section.

## Functionality
- `aboutService.getAssociationProfile()`: Returns heading, intro, official name, logo, mission, vision, foundation narrative, history milestones, and core values.
- `aboutService.getAboutWushu()`: Returns section heading, overview, Taolu & Sanda descriptions, feature image, additional Wushu photos, and approved governing-body external link.
- `aboutService.getHierarchyTree()`: Filters `showMemberProfile === true`, sorts by `displayOrder`, and groups members into tree tiers using `reportsTo` (root nodes with `reportsTo === null`, direct reports, and sub-tiers).
- `aboutService.getMemberById(id)` & `getSupervisorName(reportsToId)`.
- `aboutService.getBrochureData()`: Returns brochure title, cover, file link, description, and button label.

## Components Involved
- `data/aboutData.js`
- `services/aboutService.js`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section B)
- **About the Association:** `pageHeading`, `associationIntroduction`, `officialAssociationName`, `associationLogo`, `missionStatement`, `visionStatement`, `foundationHistoryNarrative`, `historyMilestone`, `milestoneYear`, `milestoneDescription`, `coreValueTitle`, `coreValueExplanation`.
- **About Wushu:** `sectionHeading`, `wushuOverview`, `taoluDescription`, `sandaDescription`, `wushuFeatureImage`, `additionalWushuPhotographs`, `externalWushuInformationLink`.
- **Association Members / Organisational Hierarchy:** `memberDisplayName`, `designation` (`President` / `Vice President` / `Secretary` / `Treasurer` / `Executive Member` / `Other`), `shortProfile`, `memberPhotograph`, `displayOrder`, `showMemberProfile`, `reportsTo`.
- **Association Brochure:** `brochureTitle`, `brochureCover`, `brochureFileLink`, `shortDescription`, `buttonLabel`.

## How It Will Be Implemented
1. Extract member profiles, images, and copy from `about_us_puri_wushu_association/code.html` into `client/src/data/aboutData.js`, keeping placeholder member names (`[President Name]`, `[Vice President Name]`, etc.) and unverified milestone years clearly marked.
2. Implement `client/src/services/aboutService.js` with `reportsTo` tree builder and visibility filtering.

## Files Created or Modified
- Create: `client/src/data/aboutData.js`
- Create: `client/src/services/aboutService.js`

## Dependencies & Acceptance Criteria
- **Dependencies:** M1 Tasks 01–02.
- **Acceptance Criteria:**
  - `getHierarchyTree()` dynamically resolves multi-tier hierarchy from `reportsTo` and excludes hidden members (`showMemberProfile === false`).
  - No unverified official names or years are fabricated; placeholders match the supplied docs/Stitch copy.
