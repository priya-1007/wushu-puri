# M6 — Task 01: Events, Event Details & Sub-Events Data + Service Layer

**Milestone:** M6 — Events & Calendar Page  
**Status:** Completed

## What Needs to Be Built
Create `eventsData.js` and `eventService.js` covering Event Records, Event Details, Sub-Events (`parentEventId`), and Event Calendar display configuration aligned with `DATAFIELD_PURI.docx` Section F.

## Why It Is Required
`DATAFIELD_PURI.docx` Section F specifies that the Event Calendar reuses `EventRecords` directly (no duplicate calendar entries), distinguishes `Draft` / `Published` / `Cancelled` status, and links `SubEvents` to each parent event.

## Functionality
- `eventService.getVisibleEvents({ timeframe, eventType })`: Excludes `Draft` events (`Published` and `Cancelled` visible with clear status badge), classifies Upcoming vs Past using `startDate`/`endDate`, filters by `All`/`Upcoming`/`Past` and `eventType`, sorts chronologically.
- `eventService.getEventDetailsWithSubEvents(eventId)`: Joins Event Record + Event Details (`additionalEventInformation`, `contactForEventEnquiries`, `enquiryEmailPhone`, `eventDetailMedia`) + sorted `SubEvents`.
- `eventService.getCalendarEventsByMonth(year, month)`: Maps published/cancelled events onto calendar dates using `startDate`/`endDate`.
- `eventService.getCalendarConfig()`: Returns `calendarHeading`, `calendarIntroduction`, `defaultEventFilter`, `showCalendarView`, `showListView`, `calendarDisplayRange`, `emptyStateMessage`.

## Components Involved
- `data/eventsData.js`
- `services/eventService.js`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section F)
- **Event Records:** `eventName`, `shortSummary`, `fullEventDescription`, `startDate`, `endDate`, `startTime`, `endTime`, `venueName`, `venueAddress`, `mapLink`, `eventLevel` (`District`/`State`/`National`/`International`/`Other`), `eventType` (`Championship`/`Workshop`/`Training Camp`/`Seminar`/`Demonstration`/`Other`), `registrationInformation`, `registrationLink`, `poster`, `relatedPhotographs`, `eventStatus` (`Draft`/`Published`/`Cancelled`), `showOnHomepage`.
- **Event Details:** `relatedEventRecordId`, `additionalEventInformation`, `contactForEventEnquiries`, `enquiryEmailPhone`, `eventDetailMedia`.
- **Sub-Events:** `parentEventId`, `subEventName`, `subEventDescription`, `subEventDate`, `startTime`, `endTime`, `venueArea`, `participationInformation`, `displayOrder`.
- **Event Calendar Config:** `calendarHeading`, `calendarIntroduction`, `defaultEventFilter`, `showCalendarView`, `showListView`, `calendarDisplayRange`, `emptyStateMessage`.

## How It Will Be Implemented
1. Populate `client/src/data/eventsData.js` using Stitch Events copy, sub-events, and past event highlights.
2. Implement `client/src/services/eventService.js` and ensure `homeService.js` reads `showOnHomepage` events from `eventService.js`.

## Files Created or Modified
- Create: `client/src/data/eventsData.js`
- Create: `client/src/services/eventService.js`
- Modify: `client/src/services/homeService.js`

## Dependencies & Acceptance Criteria
- **Dependencies:** M1 Task 02; M2 Task 02.
- **Acceptance Criteria:**
  - `Draft` events never appear publicly; `Cancelled` events display a clear cancelled badge.
  - Sub-events sort accurately by `subEventDate` and `displayOrder`.
  - Calendar widget and event list derive from the exact same `EventRecords` array.
