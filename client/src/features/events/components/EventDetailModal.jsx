import Button from '../../../components/common/Button';
import { isSafeExternalUrl } from '../../../services/mediaService';
import ModalShell from '../../../components/common/ModalShell';

/**
 * Full Event Detail & Sub-Events Schedule modal.
 */
export default function EventDetailModal({ event, onClose }) {
  if (!event) return null;

  const statusBadge = (
    <span
      className={`px-2.5 py-0.5 rounded-full font-mono text-mono-sm ${
        event.eventStatus === 'Cancelled'
          ? 'bg-heritage-red text-on-heritage-red'
          : 'bg-temple-gold text-on-temple-gold'
      }`}
    >
      {event.statusBadge || event.eventStatus}
    </span>
  );

  return (
    <ModalShell
      isOpen={Boolean(event)}
      onClose={onClose}
      eyebrow={`${event.eventLevel} ${event.eventType} • ${event.venueName}`}
      title={event.eventName}
      headerBadge={statusBadge}
      closeLabel="Close event details"
      maxWidthClass="max-w-3xl"
    >
      <div className="p-gutter-xl flex flex-col gap-gutter-lg">
        <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted">
          {event.fullEventDescription || event.shortSummary}
        </p>

        {event.details?.additionalEventInformation ? (
          <p className="font-body text-body-sm text-on-surface dark:text-on-dark bg-sand-ivory dark:bg-surface-dark-elevated p-gutter-md rounded-xl border border-outline dark:border-outline-dark">
            {event.details.additionalEventInformation}
          </p>
        ) : null}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md bg-sand-ivory dark:bg-surface-dark-elevated p-gutter-md rounded-xl border border-outline dark:border-outline-dark">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-mono-sm text-ocean-teal dark:text-temple-gold uppercase">
              Registration Info
            </span>
            <p className="font-body text-body-sm text-on-surface dark:text-on-dark">
              {event.registrationInformation}
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-mono text-mono-sm text-ocean-teal dark:text-temple-gold uppercase">
              Event Enquiry Contact
            </span>
            <p className="font-body text-body-sm text-on-surface dark:text-on-dark">
              {event.details?.contactForEventEnquiries || 'Association Office'}
              {event.details?.enquiryEmailPhone ? ` • ${event.details.enquiryEmailPhone}` : ''}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-gutter-sm text-body-sm font-body text-on-surface-variant dark:text-on-dark-muted">
          <span>
            <strong className="text-on-surface dark:text-on-dark">Venue:</strong>{' '}
            {event.venueAddress || event.venueName}
          </span>
          {isSafeExternalUrl(event.mapLink) ? (
            <a
              href={event.mapLink.trim()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-label text-label-md text-ocean-teal dark:text-temple-gold hover:underline"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                location_on
              </span>
              Open Venue Map
            </a>
          ) : null}
        </div>

        {event.subEvents?.length > 0 ? (
          <div>
            <h4 className="font-headline text-title-md text-on-surface dark:text-on-dark mb-gutter-sm">
              Sub-Events &amp; Schedule
            </h4>
            <div className="flex flex-col gap-gutter-sm">
              {event.subEvents.map((sub) => (
                <div
                  key={sub.id}
                  className="p-gutter-md rounded-xl border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated flex flex-col gap-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h5 className="font-headline text-title-md text-on-surface dark:text-on-dark">
                      {sub.subEventName}
                    </h5>
                    <span className="font-mono text-mono-sm text-heritage-red dark:text-temple-gold">
                      {sub.displayDate || sub.subEventDate} • {sub.startTime} – {sub.endTime}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant dark:text-on-dark-muted">
                    {sub.subEventDescription}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 font-body text-body-sm text-on-surface dark:text-on-dark">
                    <span>
                      <strong>Venue:</strong> {sub.venueArea}
                    </span>
                    <span>
                      <strong>Participation:</strong> {sub.participationInformation}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {event.registrationLink ? (
          <div className="pt-gutter-sm border-t border-outline dark:border-outline-dark flex justify-end">
            <Button to={event.registrationLink} variant="primary" icon="arrow_forward">
              Enquire / Register
            </Button>
          </div>
        ) : null}
      </div>
    </ModalShell>
  );
}
