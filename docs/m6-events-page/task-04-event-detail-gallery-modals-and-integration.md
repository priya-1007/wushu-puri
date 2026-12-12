# M6 — Task 04: Event Detail/Sub-Events & Gallery Modals + Page Integration

**Milestone:** M6 — Events & Calendar Page  
**Status:** Completed

## What Needs to Be Built
Build `EventDetailModal.jsx`, `EventGalleryModal.jsx`, and assemble `EventsPage.jsx` wired into `App.jsx` at `/events`.

## Why It Is Required
Completes the Events experience by showing full event descriptions, venue map link, registration instructions, enquiry contact info, sorted `SubEvents` schedule, and event highlight photographs.

## Functionality
- `EventDetailModal`: Built on `ModalShell`; renders `eventLevel` & `eventType`, `eventStatus`, `eventName`, `fullEventDescription`, `additionalEventInformation`, venue name/address & `mapLink`, `registrationInformation` & `registrationLink`, `contactForEventEnquiries` & `enquiryEmailPhone`, `eventDetailMedia`, and sorted `SubEvents` cards (`subEventName`, `subEventDate`, `startTime`–`endTime`, `venueArea`, `participationInformation`).
- `EventGalleryModal`: Built on `ModalShell`; showcases `relatedPhotographs` across past events with lightbox browsing and link to `/gallery`.
- `EventsPage.jsx`: Coordinates filter state, calendar selection, event detail modal, gallery modal, and `?event=<id>` deep-linking (used by Achievements cross-links!).

## Components Involved
- `features/events/components/EventDetailModal.jsx`
- `features/events/components/EventGalleryModal.jsx`
- `pages/EventsPage.jsx`
- `App.jsx`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section F)
- All Event Records, Event Details, and Sub-Events fields.

## How It Will Be Implemented
1. Build `EventDetailModal.jsx` (< 200 lines) and `EventGalleryModal.jsx` (< 140 lines).
2. Assemble `client/src/pages/EventsPage.jsx` (< 120 lines) and update `/events` route in `App.jsx`.

## Files Created or Modified
- Create: `client/src/features/events/components/EventDetailModal.jsx`
- Create: `client/src/features/events/components/EventGalleryModal.jsx`
- Create: `client/src/pages/EventsPage.jsx`
- Modify: `client/src/App.jsx`

## Dependencies & Acceptance Criteria
- **Dependencies:** M6 Tasks 01–03.
- **Acceptance Criteria:**
  - Clicking `"Schedule & Sub-events"` or `"Event Details"` opens `EventDetailModal` with linked sub-events.
  - Deep link `/events?event=<id>` opens that event's modal automatically.
  - Zero console errors and responsive layout verified.
