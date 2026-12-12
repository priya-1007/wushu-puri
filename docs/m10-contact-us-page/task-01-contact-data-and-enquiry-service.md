# M10 — Task 01: Contact Details & Visitor Enquiry Submission Service

**Milestone:** M10 — Contact Us Page  
**Status:** Completed

## What Needs to Be Built
Create `contactData.js` and `contactService.js` covering Association Contact Information, Address & Map, Phone & Email list, Social Media Links, Contact Form Configuration, and Visitor Enquiry Form Submissions aligned with `DATAFIELD_PURI.docx` Section H.

## Why It Is Required
Centralizes official contact details, social links, map configuration, and enquiry form validation/persistence, keeping UI components decoupled from data storage and ready for future API integration.

## Functionality
- `contactService.getContactPageData()`: Returns `AssociationContactInfo`, `AddressAndMap`, visible `PhoneAndEmail` entries (`showContact === true` sorted by `displayOrder`), visible `SocialMediaLinks` (`showLink === true` sorted by `displayOrder`), and `ContactFormConfig`.
- `contactService.submitEnquiry(payload)`: Validates `visitorName`, `visitorEmail`, optional `visitorPhone` (when `phoneFieldEnabled`), `enquiryTopic`, `message`, optional `preferredContactMethod` (`Email`/`WhatsApp`), and `privacyConsentProvided`; stores immutable submission in `localStorage` (`pwa_enquiries`) and returns configured `confirmationMessage`.

## Components Involved
- `data/contactData.js`
- `services/contactService.js`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section H)
- **Association Contact Information:** `contactSectionHeading`, `contactIntroduction`, `officeAssociationDisplayName`, `officeHours`.
- **Address and Map:** `addressLine`, `locality`, `district`, `state`, `postalCode`, `mapEmbedLink`, `mapDisplayEnabled`.
- **Phone and Email:** `contactLabel`, `phoneNumber`, `emailAddress`, `preferredContactMethod`, `displayOrder`, `showContact`.
- **Social Media Links:** `platform`, `profileDisplayLabel`, `profileUrl`, `iconImage`, `displayOrder`, `showLink`.
- **Contact Form Configuration:** `formHeading`, `introductoryInstruction`, `enquiryTopicOptions`, `phoneFieldEnabled`, `enquiryEmailRecipient`, `confirmationMessage`, `privacyConsentWording`, `formEnabled`, `preferredContactMethodOptions`, `showPreferredContactMethodField`.
- **Visitor Enquiry Form Submissions:** `visitorName`, `visitorEmail`, `visitorPhone`, `enquiryTopic`, `message`, `preferredContactMethod`, `privacyConsentProvided`.

## How It Will Be Implemented
1. Populate `client/src/data/contactData.js` using placeholders (`[Verified office address], Puri, Odisha`, `+91-XXXXXXXXXX`, `7XXXXX`) and Stitch Contact copy.
2. Implement `client/src/services/contactService.js` using `apiClient.js`.
3. Update `siteService.js` so Footer contact/address lines and social links stay consistent with `contactData.js`.

## Files Created or Modified
- Create: `client/src/data/contactData.js`
- Create: `client/src/services/contactService.js`
- Modify: `client/src/services/siteService.js`

## Dependencies & Acceptance Criteria
- **Dependencies:** M1 Tasks 02–03.
- **Acceptance Criteria:**
  - Hidden phone/email entries (`showContact === false`) and social links (`showLink === false`) are omitted.
  - Validation catches empty required fields, invalid email format, and missing consent when required.
  - Valid submissions persist cleanly in `localStorage` (`pwa_enquiries`).
