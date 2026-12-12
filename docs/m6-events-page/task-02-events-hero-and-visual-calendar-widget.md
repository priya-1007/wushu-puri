# M6 — Task 02: Events Hero & Interactive Event Calendar Widget

**Milestone:** M6 — Events & Calendar Page  
**Status:** Completed

## What Needs to Be Built
Build `EventsHeroSection.jsx` and `EventCalendarWidget.jsx` inside `client/src/features/events/components/`.

## Why It Is Required
Allows visitors to switch between `All` / `Upcoming` / `Past` filters and Calendar vs List views, navigate months, inspect highlighted event dates, and click a date or event entry to view full schedule details.

## Functionality
- `EventsHeroSection`: Full-width competition hero (`"Competitions & Camps"`) with `PageHeroWave`.
- `EventCalendarWidget`: Honors `showCalendarView`, `showListView`, `defaultEventFilter`, and `emptyStateMessage`. Supports prev/next month navigation, highlights dates with scheduled events, shows selected date's events or empty state, and triggers `onSelectEvent(eventId)`.

## Components Involved
- `features/events/components/EventsHeroSection.jsx`
- `features/events/components/EventCalendarWidget.jsx`
- `components/common/FilterPills.jsx`, `EmptyState.jsx`, `PageHeroWave.jsx`

## Relevant Data Fields (`DATAFIELD_PURI.docx` Section F)
- `calendarHeading`, `calendarIntroduction`, `defaultEventFilter`, `showCalendarView`, `showListView`, `calendarDisplayRange`, `emptyStateMessage`, `eventName`, `startDate`, `endDate`, `eventLevel`, `eventType`, `eventStatus`.

## How It Will Be Implemented
1. Build `EventsHeroSection.jsx` (< 70 lines) and `EventCalendarWidget.jsx` (< 240 lines) using clean date helper utilities.
2. Ensure keyboard accessibility on calendar day buttons (`aria-label` with full date and event count).

## Files Created or Modified
- Create: `client/src/features/events/components/EventsHeroSection.jsx`
- Create: `client/src/features/events/components/EventCalendarWidget.jsx`

## Dependencies & Acceptance Criteria
- **Dependencies:** M1 Task 01; M6 Task 01.
- **Acceptance Criteria:**
  - Switching months updates highlighted event days accurately.
  - Clicking a highlighted date shows matching events; empty filter states display `emptyStateMessage`.
  - Calendar/List view toggles work smoothly on desktop and mobile.
