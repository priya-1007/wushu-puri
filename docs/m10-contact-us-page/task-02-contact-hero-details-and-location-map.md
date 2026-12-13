# M10 — Task 02: Contact Hero, Association Contact Card & Location Map

**Milestone:** M10 — Contact Us Page  
**Status:** Completed

## What Needs to Be Built
Build `ContactHeroSection.jsx`, `ContactDetailsCard.jsx`, and `LocationMapSection.jsx` inside `client/src/features/contact/components/`.

## Why It Is Required
Presents the association's office hours, address, phone/email directory, social media channels, and Puri District Headquarters map matching the Stitch Contact Us design.

## Functionality
- `ContactHeroSection`: Deep-teal top banner (`"Connect With Puri Wushu"`) framing the two-column Contact Details + Enquiry Form cards.
- `ContactDetailsCard`: Displays `officeAssociationDisplayName`, `officeHours`, full formatted `AddressAndMap`, visible `PhoneAndEmail` rows with `tel:`/`mailto:` links, and visible `SocialMediaLinks` icon buttons.
- `LocationMapSection` (`id="location-map-section"`): Renders only when `mapDisplayEnabled === true`; displays district headquarters address card, interactive map preview/embed or approved external map link, and link to `/explore-dojos`.

## Components Involved
- `features/contact/components/ContactHeroSection.jsx`
- `features/contact/components/ContactDetailsCard.jsx`
- `features/contact/components/LocationMapSection.jsx`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section H)
- `contactSectionHeading`, `contactIntroduction`, `officeAssociationDisplayName`, `officeHours`, `addressLine`, `locality`, `district`, `state`, `postalCode`, `mapEmbedLink`, `mapDisplayEnabled`, `PhoneAndEmail` items, `SocialMediaLinks` items.

## How It Will Be Implemented
1. Build the 3 focused components (< 160 lines each) preserving Stitch dual-card overlap styling on the dark-teal backdrop.

## Files Created or Modified
- Create: `client/src/features/contact/components/ContactHeroSection.jsx`
- Create: `client/src/features/contact/components/ContactDetailsCard.jsx`
- Create: `client/src/features/contact/components/LocationMapSection.jsx`

## Dependencies & Acceptance Criteria
- **Dependencies:** M10 Task 01.
- **Acceptance Criteria:**
  - All visible phone, email, and social links render properly and remain accessible in both light and dark modes.
  - Setting `mapDisplayEnabled = false` cleanly hides `LocationMapSection`.
