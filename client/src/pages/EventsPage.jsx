import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SectionHeading from '../components/common/SectionHeading';
import EventCalendarWidget from '../features/events/components/EventCalendarWidget';
import EventDetailModal from '../features/events/components/EventDetailModal';
import EventGalleryModal from '../features/events/components/EventGalleryModal';
import EventsHeroSection from '../features/events/components/EventsHeroSection';
import PastEventsSection from '../features/events/components/PastEventsSection';
import UpcomingEventsSection from '../features/events/components/UpcomingEventsSection';
import WorkshopsSection from '../features/events/components/WorkshopsSection';
import {
  getCalendarConfig,
  getEventDetailsById,
  getEventsHeroConfig,
  getPastEventsSlides,
  getUpcomingEvents,
} from '../services/eventService';

/**
 * Public Events & Calendar page with visual calendar, upcoming championships,
 * workshops/camps, past events slider, and Sub-Events detail modal.
 */
export default function EventsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const heroConfig = getEventsHeroConfig();
  const calendarConfig = getCalendarConfig();
  const upcomingEvents = getUpcomingEvents();
  const { slides: pastSlides, allPastEvents } = getPastEventsSlides();

  const [timeframe, setTimeframe] = useState(calendarConfig.defaultEventFilter || 'Upcoming');
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [galleryOpen, setGalleryOpen] = useState(false);

  const paramEventId = searchParams.get('event');
  const activeEventId = selectedEventId ?? paramEventId;
  const activeEventDetails = getEventDetailsById(activeEventId);

  const handleCloseEventModal = () => {
    setSelectedEventId(null);
    if (paramEventId) {
      searchParams.delete('event');
      setSearchParams(searchParams, { replace: true });
    }
  };

  return (
    <>
      <EventsHeroSection config={heroConfig} />

      <section className="bg-surface dark:bg-surface-dark pt-4 pb-section transition-colors duration-state-change">
        <div className="max-w-7xl mx-auto px-page-margin">
          <SectionHeading
            eyebrow="Schedule"
            title={calendarConfig.calendarHeading}
            subtitle={calendarConfig.calendarIntroduction}
            className="mb-gutter-xl"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            <EventCalendarWidget
              calendarConfig={calendarConfig}
              timeframe={timeframe}
              onTimeframeChange={setTimeframe}
              onSelectEvent={(id) => setSelectedEventId(id)}
            />

            <UpcomingEventsSection
              events={upcomingEvents}
              onSelectEvent={(id) => setSelectedEventId(id)}
            />
          </div>
        </div>
      </section>

      <WorkshopsSection
        events={upcomingEvents}
        onSelectEvent={(id) => setSelectedEventId(id)}
      />

      <PastEventsSection
        slides={pastSlides}
        onOpenGallery={() => setGalleryOpen(true)}
        onSelectEvent={(id) => setSelectedEventId(id)}
      />

      <EventDetailModal
        event={activeEventDetails}
        onClose={handleCloseEventModal}
      />

      <EventGalleryModal
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        pastEvents={allPastEvents}
      />
    </>
  );
}
