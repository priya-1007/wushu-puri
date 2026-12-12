# M6 — Task 03: Upcoming Competitions, Workshops & Past Events Slider

**Milestone:** M6 — Events & Calendar Page  
**Status:** Completed

## What Needs to Be Built
Build `UpcomingEventsSection.jsx`, `WorkshopsSection.jsx`, and `PastEventsSection.jsx` inside `client/src/features/events/components/`.

## Why It Is Required
Implements the Stitch Events layout: featured upcoming championship card alongside the calendar, Sand-Ivory Workshops & Training Camps cards, and Deep-Dark-Teal Past Events & Highlights slider with `"View Full Gallery"` trigger.

## Functionality
- `UpcomingEventsSection`: Displays upcoming competition cards with `eventLevel`, `eventType`, date/time, `venueName`, `eventStatus`, and `"Schedule & Sub-events"` modal button.
- `WorkshopsSection`: Displays workshops, training camps, and seminars with registration notes and `"Event Details"` trigger.
- `PastEventsSection`: Interactive multi-slide carousel showcasing past district/state events + `"View Full Gallery"` button opening `EventGalleryModal` or linking to `/gallery`.

## Components Involved
- `features/events/components/UpcomingEventsSection.jsx`
- `features/events/components/WorkshopsSection.jsx`
- `features/events/components/PastEventsSection.jsx`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section F)
- `eventName`, `shortSummary`, `startDate`, `endDate`, `startTime`, `endTime`, `venueName`, `eventLevel`, `eventType`, `poster`, `relatedPhotographs`, `eventStatus`.

## How It Will Be Implemented
1. Build each section as a focused component (< 150 lines each) following Stitch spacing and dark/light tokens.
2. Reuse slider controls/dots ergonomics consistent with `TestimonialsSection`.

## Files Created or Modified
- Create: `client/src/features/events/components/UpcomingEventsSection.jsx`
- Create: `client/src/features/events/components/WorkshopsSection.jsx`
- Create: `client/src/features/events/components/PastEventsSection.jsx`

## Dependencies & Acceptance Criteria
- **Dependencies:** M6 Tasks 01–02.
- **Acceptance Criteria:**
  - Upcoming competitions, workshops/camps, and past event slides render from `eventService.js`.
  - Past Events slider prev/next buttons and pagination dots work on all screen sizes.
