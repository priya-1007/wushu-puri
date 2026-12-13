import { useState } from 'react';
import EmptyState from '../../../components/common/EmptyState';
import FilterPills from '../../../components/common/FilterPills';
import { getCalendarMonthData } from '../../../services/eventService';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const TIMEFRAME_OPTIONS = [
  { value: 'All', label: 'All' },
  { value: 'Upcoming', label: 'Upcoming' },
  { value: 'Past', label: 'Past' },
];

/**
 * Visual Event Calendar widget reusing EventRecords with Month/List views,
 * timeframe filter, month navigation, and clickable event dates.
 */
export default function EventCalendarWidget({
  calendarConfig,
  timeframe,
  onTimeframeChange,
  onSelectEvent,
}) {
  const [cursor, setCursor] = useState({ year: 2026, month: 11 });
  const [viewMode, setViewMode] = useState(
    calendarConfig.showCalendarView ? 'calendar' : 'list'
  );
  const [selectedDateStr, setSelectedDateStr] = useState(null);

  const monthData = getCalendarMonthData(cursor.year, cursor.month, timeframe);

  const shiftMonth = (delta) => {
    setSelectedDateStr(null);
    setCursor((prev) => {
      const next = new Date(prev.year, prev.month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  };

  const activeListEvents = selectedDateStr
    ? monthData.days.find((d) => d.dateStr === selectedDateStr)?.events || []
    : monthData.eventsInMonth;

  return (
    <aside className="lg:col-span-5 bg-sand-ivory dark:bg-surface-dark-elevated rounded-xl p-gutter-lg border border-outline dark:border-outline-dark shadow-sm h-full flex flex-col gap-gutter-md">
      <div className="flex flex-col gap-gutter-md flex-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <FilterPills
            options={TIMEFRAME_OPTIONS}
            value={timeframe}
            onChange={(val) => {
              setSelectedDateStr(null);
              onTimeframeChange?.(val);
            }}
            ariaLabel="Filter calendar events"
            size="sm"
          />

          {calendarConfig.showCalendarView && calendarConfig.showListView ? (
            <div className="inline-flex rounded-lg border border-outline dark:border-outline-dark overflow-hidden">
              <button
                type="button"
                onClick={() => setViewMode('calendar')}
                className={`px-2.5 py-1 font-mono text-mono-sm ${
                  viewMode === 'calendar'
                    ? 'bg-deep-dark-teal text-temple-gold'
                    : 'bg-surface dark:bg-surface-dark text-on-surface-variant dark:text-on-dark-muted'
                }`}
              >
                Month
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`px-2.5 py-1 font-mono text-mono-sm ${
                  viewMode === 'list'
                    ? 'bg-deep-dark-teal text-temple-gold'
                    : 'bg-surface dark:bg-surface-dark text-on-surface-variant dark:text-on-dark-muted'
                }`}
              >
                List
              </button>
            </div>
          ) : null}
        </div>

        <div className="flex items-center justify-between gap-2">
          <h3 className="font-headline text-title-lg text-on-surface dark:text-on-dark">
            {monthData.monthLabel}
          </h3>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => shiftMonth(-1)}
              aria-label="Previous month"
              className="w-8 h-8 rounded-lg bg-surface dark:bg-surface-dark border border-outline dark:border-outline-dark flex items-center justify-center hover:border-temple-gold"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_left
              </span>
            </button>
            <button
              type="button"
              onClick={() => shiftMonth(1)}
              aria-label="Next month"
              className="w-8 h-8 rounded-lg bg-surface dark:bg-surface-dark border border-outline dark:border-outline-dark flex items-center justify-center hover:border-temple-gold"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>
        </div>

        {viewMode === 'calendar' ? (
          <>
            <div className="grid grid-cols-7 gap-1 text-center font-mono text-mono-sm text-on-surface-variant dark:text-on-dark-muted">
              {WEEKDAYS.map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1 text-center font-body text-body-sm tabular-nums text-on-surface dark:text-on-dark">
              {monthData.days.map((cell) => {
                if (cell.empty) return <span key={cell.key} className="py-2" />;
                const hasEvents = cell.events.length > 0;
                const isSelected = selectedDateStr === cell.dateStr;
                const primaryEv = cell.events[0];

                return (
                  <button
                    key={cell.key}
                    type="button"
                    onClick={() =>
                      setSelectedDateStr((prev) =>
                        prev === cell.dateStr ? null : cell.dateStr
                      )
                    }
                    aria-label={`${cell.dateStr}${hasEvents ? `, ${cell.events.length} event(s)` : ''}`}
                    className={`py-2 rounded transition-all ${
                      hasEvents
                        ? `${primaryEv.calendarColorClass} font-bold`
                        : 'hover:bg-surface dark:hover:bg-surface-dark'
                    } ${isSelected ? 'ring-2 ring-ocean-teal dark:ring-temple-gold' : ''}`}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <div className="flex flex-col gap-gutter-sm flex-1">
            {activeListEvents.length > 0 ? (
              activeListEvents.map((ev) => (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => onSelectEvent?.(ev.id)}
                  className="w-full text-left p-gutter-md rounded-xl bg-surface dark:bg-surface-dark border border-outline dark:border-outline-dark hover:border-temple-gold transition-colors flex flex-col gap-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-mono-sm text-ocean-teal dark:text-temple-gold">
                      <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${ev.calendarDotClass}`} />
                      {ev.displayDate || ev.startDate}
                    </span>
                    <span className="font-mono text-mono-sm text-heritage-red dark:text-temple-gold uppercase">
                      {ev.eventType}
                    </span>
                  </div>
                  <h4 className="font-headline text-title-md text-on-surface dark:text-on-dark">
                    {ev.eventName}
                  </h4>
                  <p className="font-body text-body-sm text-on-surface-variant dark:text-on-dark-muted line-clamp-2">
                    {ev.venueName} — {ev.shortSummary}
                  </p>
                </button>
              ))
            ) : (
              <EmptyState
                icon="event_busy"
                title="No scheduled events"
                message={calendarConfig.emptyStateMessage}
                className="p-gutter-md my-auto"
              />
            )}
          </div>
        )}
      </div>

      {viewMode === 'calendar' ? (
        <div className="pt-gutter-md border-t border-outline dark:border-outline-dark flex flex-col gap-gutter-xs mt-auto">
          {selectedDateStr ? (
            <div className="flex items-center justify-between text-mono-sm font-mono text-ocean-teal dark:text-temple-gold mb-1">
              <span>Events on {selectedDateStr}</span>
              <button
                type="button"
                onClick={() => setSelectedDateStr(null)}
                className="underline"
              >
                Show Month
              </button>
            </div>
          ) : null}

          {activeListEvents.length > 0 ? (
            activeListEvents.map((ev) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => onSelectEvent?.(ev.id)}
                className="flex items-center justify-between gap-gutter-sm text-left px-2.5 py-1.5 rounded-lg hover:bg-surface dark:hover:bg-surface-dark transition-colors"
              >
                <span className="flex items-center gap-gutter-sm min-w-0">
                  <span className={`w-3 h-3 rounded-full shrink-0 ${ev.calendarDotClass}`} />
                  <span className="font-body text-body-sm text-on-surface dark:text-on-dark truncate">
                    {ev.eventName}
                  </span>
                </span>
                <span className="font-mono text-mono-sm text-on-surface-variant dark:text-on-dark-muted shrink-0">
                  {ev.startDate}
                </span>
              </button>
            ))
          ) : (
            <EmptyState
              icon="event_busy"
              title="No scheduled events"
              message={calendarConfig.emptyStateMessage}
              className="p-gutter-md"
            />
          )}
        </div>
      ) : null}
    </aside>
  );
}
