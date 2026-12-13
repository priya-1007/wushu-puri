import ModalShell from '../../../components/common/ModalShell';
import { getImageUrl } from '../../../services/mediaService';

/**
 * Modal displaying full profile details and reporting line for an Association Member.
 */
export default function MemberProfileModal({ member, onClose }) {
  if (!member) return null;

  const displayRole = member.roleTitle || member.designation;

  return (
    <ModalShell
      isOpen={Boolean(member)}
      onClose={onClose}
      title={member.memberDisplayName}
      eyebrow={displayRole}
      closeLabel="Close member details"
      maxWidthClass="max-w-xl"
    >
      <div className="p-gutter-xl flex flex-col gap-gutter-md">
        <div className="flex items-center gap-gutter-md pb-gutter-md border-b border-outline dark:border-outline-dark">
          <img
            src={getImageUrl(member.memberPhotograph)}
            alt={`${displayRole} portrait`}
            className="cine-portrait w-20 h-20 rounded-full object-cover border-2 border-temple-gold shrink-0"
          />
          <div>
            <span className="inline-block px-gutter-sm py-0.5 rounded-full bg-temple-gold text-on-temple-gold font-label text-label-md uppercase mb-1">
              {displayRole}
            </span>
            <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted">
              {member.subtitle}
            </p>
          </div>
        </div>

        <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted text-pretty">
          {member.shortProfile}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
          <div className="bg-sand-ivory dark:bg-surface-dark-elevated rounded-xl p-gutter-md border border-outline dark:border-outline-dark">
            <span className="font-mono text-mono-sm text-ocean-teal dark:text-temple-gold uppercase block">
              Zone / Jurisdiction
            </span>
            <span className="font-body text-body-md text-on-surface dark:text-on-dark font-medium">
              {member.zone}
            </span>
          </div>
          <div className="bg-sand-ivory dark:bg-surface-dark-elevated rounded-xl p-gutter-md border border-outline dark:border-outline-dark">
            <span className="font-mono text-mono-sm text-ocean-teal dark:text-temple-gold uppercase block">
              Tenure
            </span>
            <span className="font-body text-body-md text-on-surface dark:text-on-dark font-medium">
              {member.tenure}
            </span>
          </div>
          <div className="bg-sand-ivory dark:bg-surface-dark-elevated rounded-xl p-gutter-md border border-outline dark:border-outline-dark">
            <span className="font-mono text-mono-sm text-ocean-teal dark:text-temple-gold uppercase block">
              Accreditation
            </span>
            <span className="font-body text-body-md text-on-surface dark:text-on-dark font-medium">
              {member.credentials}
            </span>
          </div>
          <div className="bg-sand-ivory dark:bg-surface-dark-elevated rounded-xl p-gutter-md border border-outline dark:border-outline-dark">
            <span className="font-mono text-mono-sm text-ocean-teal dark:text-temple-gold uppercase block">
              Contact
            </span>
            <span className="font-body text-body-md text-on-surface dark:text-on-dark font-medium break-all">
              {member.contact}
            </span>
          </div>
          <div className="bg-sand-ivory dark:bg-surface-dark-elevated rounded-xl p-gutter-md border border-outline dark:border-outline-dark sm:col-span-2">
            <span className="font-mono text-mono-sm text-ocean-teal dark:text-temple-gold uppercase block">
              Reporting Relationship
            </span>
            <span className="font-body text-body-md text-on-surface dark:text-on-dark font-medium">
              {member.reportsToLabel}
            </span>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}
