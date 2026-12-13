import { Link } from 'react-router-dom';
import ModalShell from '../../../components/common/ModalShell';
import { getAchievementWithRelations } from '../../../services/achievementService';
import { getImageUrl } from '../../../services/mediaService';

/**
 * Achievement detail modal displaying athlete, competition, supporting media,
 * and cross-links to related News Articles and Events.
 */
export default function AchievementDetailModal({
  achievementId,
  onClose,
  onInspectRecognitions,
}) {
  const record = achievementId ? getAchievementWithRelations(achievementId) : null;

  return (
    <ModalShell
      isOpen={Boolean(record)}
      onClose={onClose}
      title={record?.achievementTitle || ''}
      eyebrow={
        record ? `${record.achievementCategory} • ${record.medalType} Medal` : undefined
      }
      icon="emoji_events"
      closeLabel="Close achievement details modal"
      maxWidthClass="max-w-2xl"
    >
      {record && (
        <div className="space-y-6">
          <div className="rounded-xl overflow-hidden border border-outline dark:border-outline-dark">
            <img
              src={getImageUrl(record.achievementPhotograph)}
              alt={record.achievementTitle}
              className="w-full h-64 object-cover"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-sand-ivory dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark text-body-sm">
            <div>
              <span className="font-label text-label-sm text-on-surface-variant dark:text-on-dark-muted block">
                Athlete / Recipient
              </span>
              <span className="font-semibold text-on-surface dark:text-on-dark">
                {record.athleteDisplayName}
              </span>
            </div>
            <div>
              <span className="font-label text-label-sm text-on-surface-variant dark:text-on-dark-muted block">
                Competition & Year
              </span>
              <span className="font-semibold text-on-surface dark:text-on-dark">
                {record.competitionName} ({record.competitionYear})
              </span>
            </div>
            <div>
              <span className="font-label text-label-sm text-on-surface-variant dark:text-on-dark-muted block">
                Discipline & Age Group
              </span>
              <span className="font-semibold text-on-surface dark:text-on-dark">
                {record.disciplineType} — {record.disciplineEvent} ({record.ageCategory})
              </span>
            </div>
            <div>
              <span className="font-label text-label-sm text-on-surface-variant dark:text-on-dark-muted block">
                Location & Date
              </span>
              <span className="font-semibold text-on-surface dark:text-on-dark">
                {record.competitionLocation} • {record.competitionDate}
              </span>
            </div>
          </div>

          <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted leading-relaxed">
            {record.detailedAchievementDescription || record.shortAchievementSummary}
          </p>

          {record.supportingPhotographs?.length > 0 && (
            <div>
              <h3 className="font-label text-label-md text-on-surface dark:text-on-dark mb-2.5">
                Supporting Photographs
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {record.supportingPhotographs.map((photo, index) => (
                  <img
                    key={`${record.id}-photo-${index}`}
                    src={getImageUrl(photo)}
                    alt={`${record.achievementTitle} moment ${index + 1}`}
                    className="w-full h-36 object-cover rounded-lg border border-outline dark:border-outline-dark"
                  />
                ))}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-outline dark:border-outline-dark flex flex-wrap gap-3">
            {record.relatedNewsArticle && (
              <Link
                to={`/news?article=${record.relatedNewsArticle.id}`}
                onClick={onClose}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-deep-dark-teal text-on-deep-dark-teal font-label text-label-md hover:bg-ocean-teal transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  newspaper
                </span>
                Read Related News
              </Link>
            )}
            {record.relatedEvent && (
              <Link
                to={`/events?event=${record.relatedEvent.id}`}
                onClick={onClose}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated text-on-surface dark:text-on-dark font-label text-label-md hover:border-temple-gold transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  event
                </span>
                View Event Record
              </Link>
            )}
            {record.certificateResultLink && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onInspectRecognitions?.();
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-temple-gold text-on-temple-gold font-label text-label-md hover:opacity-90 transition-opacity"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  verified
                </span>
                Official Credentials
              </button>
            )}
          </div>
        </div>
      )}
    </ModalShell>
  );
}
