import Button from '../../../components/common/Button';
import ModalShell from '../../../components/common/ModalShell';
import { getImageUrl } from '../../../services/mediaService';

/**
 * Past Events archive gallery modal with direct link to the full Gallery page.
 */
export default function EventGalleryModal({ isOpen, onClose, pastEvents = [] }) {
  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      eyebrow="Event Archive"
      title="Full Event Gallery"
      closeLabel="Close event gallery"
      maxWidthClass="max-w-4xl"
    >
      <div className="p-gutter-xl flex flex-col gap-gutter-lg">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-gutter-md">
          {pastEvents.map((ev) => (
            <figure
              key={ev.id}
              className="rounded-xl overflow-hidden border border-outline dark:border-outline-dark bg-deep-dark-teal"
            >
              <img
                src={getImageUrl(ev.poster)}
                alt={ev.eventName}
                className="w-full h-40 object-cover"
              />
              <figcaption className="px-3 py-2 font-body text-body-sm text-on-deep-dark-teal">
                {ev.eventName}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="flex justify-end">
          <Button to="/gallery" variant="primary" icon="arrow_forward" onClick={onClose}>
            Open Complete Gallery
          </Button>
        </div>
      </div>
    </ModalShell>
  );
}
