import Button from '../../../components/common/Button';
import { getImageUrl } from '../../../services/mediaService';

/**
 * Individual affiliated Wushu Dojo directory card.
 */
export default function DojoCard({ dojo, onOpenDetails }) {
  return (
    <article className="group motion-card bg-surface dark:bg-surface-dark-elevated rounded-xl overflow-hidden shadow-md border border-outline dark:border-outline-dark hover:border-temple-gold flex flex-col h-full">
      <div className="relative">
        <div className="cine-frame cine-sweep">
          <img
            src={getImageUrl(dojo.cardPhotograph)}
            alt={dojo.cardAlt}
            className="w-full h-64 object-cover"
          />
        </div>
        <div className="px-gutter-lg py-gutter-sm bg-deep-dark-teal flex items-center justify-between">
          <span className="font-mono text-mono-sm text-temple-gold uppercase">
            {dojo.locationLocality} Zone
          </span>
          <span className="font-mono text-mono-sm text-on-dark-muted uppercase">
            {dojo.disciplinesBadge}
          </span>
        </div>
      </div>

      <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
        <div className="flex flex-col gap-gutter-md">
          <div>
            <h3 className="font-headline text-headline-md text-on-surface dark:text-on-dark">
              {dojo.centreName}
            </h3>
            <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted mt-1 line-clamp-2">
              {dojo.shortOverview}
            </p>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-sm border-t border-outline dark:border-outline-dark font-body text-body-sm">
            <div className="flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-ocean-teal dark:text-temple-gold text-title-md shrink-0"
                aria-hidden="true"
              >
                person
              </span>
              <div>
                <dt className="font-label text-label-md text-on-surface-variant dark:text-on-dark-muted uppercase">
                  Head Coach
                </dt>
                <dd className="text-on-surface dark:text-on-dark font-medium">
                  {dojo.leadCoachName}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-ocean-teal dark:text-temple-gold text-title-md shrink-0"
                aria-hidden="true"
              >
                schedule
              </span>
              <div>
                <dt className="font-label text-label-md text-on-surface-variant dark:text-on-dark-muted uppercase">
                  Timings
                </dt>
                <dd className="text-on-surface dark:text-on-dark font-medium">
                  {dojo.trainingTimings}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-gutter-sm sm:col-span-2">
              <span
                className="material-symbols-outlined text-ocean-teal dark:text-temple-gold text-title-md shrink-0"
                aria-hidden="true"
              >
                location_on
              </span>
              <div>
                <dt className="font-label text-label-md text-on-surface-variant dark:text-on-dark-muted uppercase">
                  Address
                </dt>
                <dd className="text-on-surface dark:text-on-dark font-medium">{dojo.address}</dd>
              </div>
            </div>

            <div className="flex items-start gap-gutter-sm sm:col-span-2">
              <span
                className="material-symbols-outlined text-ocean-teal dark:text-temple-gold text-title-md shrink-0"
                aria-hidden="true"
              >
                call
              </span>
              <div>
                <dt className="font-label text-label-md text-on-surface-variant dark:text-on-dark-muted uppercase">
                  Contact
                </dt>
                <dd className="font-mono text-mono-sm text-on-surface dark:text-on-dark">
                  {dojo.contactPhone}
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="pt-gutter-xs flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <Button to="/contact-us" variant="primary" icon="arrow_forward">
              Join This Dojo
            </Button>
            <Button
              onClick={() => onOpenDetails?.(dojo.id)}
              variant="outlineTeal"
              icon="info"
            >
              Coach &amp; Info
            </Button>
          </div>
          <span className="font-mono text-mono-sm text-heritage-red dark:text-temple-gold uppercase">
            {dojo.focusBadge}
          </span>
        </div>
      </div>
    </article>
  );
}
