import Button from '../../../components/common/Button';
import ModalShell from '../../../components/common/ModalShell';
import DojoFacilityGallerySlider from './DojoFacilityGallerySlider';
import SiteImage from '../../../components/common/SiteImage';

const hasSafeMapHref = (value) => {
  if (typeof value !== 'string') return false;
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code <= 0x1f || code === 0x7f) return false;
  }
  const trimmed = value.trim();
  return /^https:\/\//i.test(trimmed) || /^\/(?![/\\])/.test(trimmed);
};

/**
 * Full Dojo & Coach Info Modal displaying schedule, coaching staff, facilities, and gallery.
 */
export default function DojoDetailModal({ dojo, onClose }) {
  if (!dojo) return null;

  return (
    <ModalShell
      isOpen={Boolean(dojo)}
      onClose={onClose}
      eyebrow={`${dojo.locationLocality} Zone • ${dojo.disciplinesBadge}`}
      title={dojo.centreName}
      closeLabel="Close dojo and coach info"
      maxWidthClass="max-w-3xl"
    >
      <div className="p-gutter-xl flex flex-col gap-gutter-lg">
        <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted">
          {dojo.detailedOverview}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <div className="p-gutter-md rounded-xl bg-sand-ivory dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark">
            <span className="font-mono text-mono-sm text-ocean-teal dark:text-temple-gold uppercase block">
              Training Days
            </span>
            <span className="font-body text-body-md text-on-surface dark:text-on-dark font-medium">
              {dojo.trainingDays?.join(', ') || 'Schedule on enquiry'}
            </span>
          </div>
          <div className="p-gutter-md rounded-xl bg-sand-ivory dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark">
            <span className="font-mono text-mono-sm text-ocean-teal dark:text-temple-gold uppercase block">
              Disciplines Offered
            </span>
            <span className="font-body text-body-md text-on-surface dark:text-on-dark font-medium">
              {dojo.disciplinesOffered === 'Both'
                ? 'Both (Taolu & Sanda)'
                : dojo.disciplinesOffered}
            </span>
          </div>
        </div>

        <div>
          <h4 className="font-headline text-title-md text-on-surface dark:text-on-dark mb-gutter-sm flex items-center gap-2">
            <span
              className="material-symbols-outlined text-ocean-teal dark:text-temple-gold"
              aria-hidden="true"
            >
              sports_martial_arts
            </span>
            Coaching &amp; Technical Staff
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {dojo.coaches.map((coach) => (
              <div
                key={coach.id}
                className="p-gutter-md rounded-xl bg-sand-ivory dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark flex flex-col gap-gutter-sm"
              >
                <div className="flex items-center gap-gutter-sm">
                  <SiteImage
                    imagePath={coach.coachPhotograph}
                    alt={`${coach.coachName} portrait`}
                    className="w-12 h-12 rounded-full object-cover border border-temple-gold shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="font-mono text-mono-sm text-heritage-red dark:text-temple-gold uppercase block">
                      {coach.coachRole} • {coach.disciplinesCoached}
                    </span>
                    <h5 className="font-headline text-title-md text-on-surface dark:text-on-dark truncate">
                      {coach.coachName}
                    </h5>
                  </div>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant dark:text-on-dark-muted">
                  {coach.shortProfile}
                </p>
                <div className="font-mono text-mono-sm text-on-surface-variant dark:text-on-dark-muted pt-1 border-t border-outline dark:border-outline-dark flex flex-col gap-0.5">
                  {coach.coachingQualification ? (
                    <span>Qualification: {coach.coachingQualification}</span>
                  ) : null}
                  {coach.coachingExperienceYears ? (
                    <span>Experience: {coach.coachingExperienceYears} Years</span>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <div className="p-gutter-md rounded-xl bg-sand-ivory dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark">
            <h4 className="font-label text-label-lg text-deep-dark-teal dark:text-temple-gold uppercase mb-2">
              Training Batches
            </h4>
            <ul className="flex flex-col gap-1.5 font-body text-body-sm text-on-surface dark:text-on-dark">
              {dojo.batches.map((batch) => (
                <li key={batch}>• {batch}</li>
              ))}
            </ul>
          </div>
          <div className="p-gutter-md rounded-xl bg-sand-ivory dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark">
            <h4 className="font-label text-label-lg text-deep-dark-teal dark:text-temple-gold uppercase mb-2">
              Facilities &amp; Gear
            </h4>
            <ul className="flex flex-col gap-1.5 font-body text-body-sm text-on-surface dark:text-on-dark">
              {dojo.facilitiesList.map((facility) => (
                <li key={facility}>• {facility}</li>
              ))}
            </ul>
          </div>
        </div>

        <DojoFacilityGallerySlider key={dojo.id} items={dojo.gallery} />

        <div className="pt-gutter-md border-t border-outline dark:border-outline-dark flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-1 font-body text-body-sm text-on-surface-variant dark:text-on-dark-muted">
            <span className="text-on-surface dark:text-on-dark font-medium">
              Address: {dojo.fullAddress}
            </span>
            <span className="font-mono text-mono-sm text-ocean-teal dark:text-temple-gold">
              Contact: {dojo.contactPhone} • {dojo.contactEmail}
            </span>
            {hasSafeMapHref(dojo.mapLocationLink) ? (
              <a
                href={dojo.mapLocationLink.trim()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-label text-label-md text-heritage-red dark:text-temple-gold hover:underline pt-0.5 self-start"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  location_on
                </span>
                <span>Open in Google Maps</span>
              </a>
            ) : null}
          </div>

          <Button to="/contact-us" variant="primary" icon="arrow_forward" className="shrink-0">
            Join This Dojo / Trial Class
          </Button>
        </div>
      </div>
    </ModalShell>
  );
}
