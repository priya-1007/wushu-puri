# M3 — Task 04: Organisational Hierarchy Tree & Member Profile Modal

**Milestone:** M3 — About Us Page  
**Status:** Completed

## What Needs to Be Built
Build `HierarchyTreeSection.jsx` (`id="hierarchy"` / `#members` anchor support) and `MemberProfileModal.jsx` inside `client/src/features/about/components/`.

## Why It Is Required
Visitors need to inspect the association's leadership structure and reporting lines (`President` -> `Vice President`, `Secretary`, `Treasurer` -> `Executive Members`), and click any member card to read their full role profile.

## Functionality
- `HierarchyTreeSection`: Renders the hierarchical org tree computed by `aboutService.getHierarchyTree()` with desktop branch connectors and responsive mobile stacking. Each visible member card (`showMemberProfile === true`) opens the detail modal on click/Enter.
- `MemberProfileModal`: Built on `ModalShell`, displays member photograph, designation badge, display name, short profile/bio, reporting line (`Reports to: [Supervisor]`), zone/tenure/credentials where provided.

## Components Involved
- `features/about/components/HierarchyTreeSection.jsx`
- `features/about/components/MemberProfileModal.jsx`
- `components/common/ModalShell.jsx`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section B)
- `memberDisplayName`, `designation`, `shortProfile`, `memberPhotograph`, `displayOrder`, `showMemberProfile`, `reportsTo`.

## How It Will Be Implemented
1. Build `HierarchyTreeSection.jsx` accepting tree tiers and `onSelectMember(member)` callback.
2. Build `MemberProfileModal.jsx` wrapping `ModalShell` and rendering member details + resolved supervisor name.

## Files Created or Modified
- Create: `client/src/features/about/components/HierarchyTreeSection.jsx`
- Create: `client/src/features/about/components/MemberProfileModal.jsx`

## Dependencies & Acceptance Criteria
- **Dependencies:** M1 Task 01 (`ModalShell`); M3 Task 01 (`getHierarchyTree`).
- **Acceptance Criteria:**
  - Clicking any member card opens `MemberProfileModal` with accurate `reportsTo` info.
  - Members with `showMemberProfile === false` do not appear.
  - Modal closes via Close button, Escape key, or backdrop click.
