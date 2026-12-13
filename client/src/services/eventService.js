import { EVENT_CALENDAR_CONFIG, EVENT_RECORDS, EVENTS_HERO_CONFIG } from '../data/eventsData.js';
import { SUB_EVENTS } from '../data/subEventsData.js';

/**
 * Events, Event Details, Sub-Events, and Calendar service.
 */
export function getEventsHeroConfig() {
  return { ...EVENTS_HERO_CONFIG };
}

export function getCalendarConfig() {
  return { ...EVENT_CALENDAR_CONFIG };
}

export function getVisibleEvents({ timeframe = 'All', eventType = 'All' } = {}) {
  return EVENT_RECORDS.filter((ev) => ev.eventStatus !== 'Draft')
    .filter((ev) => {
      if (timeframe === 'All') return true;
      return ev.timeframe === timeframe.toLowerCase();
    })
    .filter((ev) => {
      if (eventType === 'All') return true;
      return ev.eventType === eventType;
    })
    .sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
}

export function getUpcomingEvents() {
  return getVisibleEvents({ timeframe: 'Upcoming' });
}

export function getPastEventsSlides() {
  const past = getVisibleEvents({ timeframe: 'Past' }).sort(
    (a, b) => new Date(b.startDate) - new Date(a.startDate),
  );
  const slides = [];
  for (let i = 0; i < past.length; i += 3) {
    slides.push(past.slice(i, i + 3));
  }
  return { slides, allPastEvents: past };
}

export function getEventDetailsById(eventId) {
  if (!eventId) return null;
  const event = EVENT_RECORDS.find((ev) => ev.eventStatus !== 'Draft' && ev.id === eventId);
  if (!event) return null;

  const subEvents = SUB_EVENTS.filter((sub) => sub.parentEventId === event.id).sort((a, b) => {
    const dateDiff = new Date(a.subEventDate) - new Date(b.subEventDate);
    if (dateDiff !== 0) return dateDiff;
    return (a.displayOrder ?? 99) - (b.displayOrder ?? 99);
  });

  return {
    ...event,
    subEvents,
  };
}

/**
 * Builds calendar grid metadata for a given year/month (0-indexed month) reusing EventRecords.
 */
export function getCalendarMonthData(year, month, timeframe = 'All') {
  const events = getVisibleEvents({ timeframe });
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const leadingEmptyDays = firstDay.getDay();

  const days = [];
  for (let i = 0; i < leadingEmptyDays; i += 1) {
    days.push({ empty: true, key: `empty-${i}` });
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const dayEvents = events.filter((ev) => {
      const end = ev.endDate || ev.startDate;
      return dateStr >= ev.startDate && dateStr <= end;
    });
    days.push({
      empty: false,
      key: dateStr,
      day,
      dateStr,
      events: dayEvents,
    });
  }

  const monthLabel = firstDay.toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });

  return {
    monthLabel,
    days,
    eventsInMonth: events.filter((ev) => {
      const prefix = `${year}-${String(month + 1).padStart(2, '0')}`;
      return ev.startDate.startsWith(prefix) || (ev.endDate || '').startsWith(prefix);
    }),
  };
}
