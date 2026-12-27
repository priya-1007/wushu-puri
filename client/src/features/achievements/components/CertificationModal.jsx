import ModalShell from '../../../components/common/ModalShell';
import SiteImage from '../../../components/common/SiteImage';
import { isSafeExternalUrl } from '../../../services/mediaService';

/**
 * Official recognition & affiliation certificate viewer modal.
 */
export default function CertificationModal({ recognition, onClose }) {
  const hasExternalUrl = isSafeExternalUrl(recognition?.officialReferenceLink);

  return (
    <ModalShell
      isOpen={Boolean(recognition)}
      onClose={onClose}
      title={recognition?.modalTitle || recognition?.recognitionAffiliationName || ''}
      eyebrow={recognition?.eyebrow || recognition?.recognitionType}
      icon={recognition?.icon || 'verified'}
      closeLabel="Close certifications modal"
      maxWidthClass="max-w-2xl"
    >
      {recognition && (
        <div className="space-y-6">
          <div className="rounded-xl overflow-hidden border border-outline dark:border-outline-dark bg-surface-container dark:bg-surface-dark-elevated">
            <SiteImage
              imagePath={recognition.evidenceCertificateImage}
              alt={`${recognition.recognitionAffiliationName} official certificate`}
              className="w-full h-60 object-cover"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-body-sm bg-sand-ivory dark:bg-surface-dark-elevated p-4 rounded-xl border border-outline dark:border-outline-dark">
            <div>
              <span className="font-label text-label-sm text-on-surface-variant dark:text-on-dark-muted block">
                Issuing Organisation
              </span>
              <span className="font-semibold text-on-surface dark:text-on-dark">
                {recognition.issuingOrganisation}
              </span>
            </div>
            <div>
              <span className="font-label text-label-sm text-on-surface-variant dark:text-on-dark-muted block">
                Validity Period
              </span>
              <span className="font-semibold text-on-surface dark:text-on-dark">
                {recognition.effectiveDate}
                {recognition.expiryDate ? ` to ${recognition.expiryDate}` : ' — Ongoing'}
              </span>
            </div>
          </div>

          <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted leading-relaxed">
            {recognition.description}
          </p>

          {recognition.certificateItems?.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-label text-label-md text-on-surface dark:text-on-dark">
                Verified Certificate Records
              </h3>
              <div className="space-y-2.5">
                {recognition.certificateItems.map((cert) => (
                  <div
                    key={cert.code}
                    className="p-3.5 rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated flex flex-wrap items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-headline text-title-md text-on-surface dark:text-on-dark">
                        {cert.name}
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant dark:text-on-dark-muted">
                        {cert.issuer} • {cert.code}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-temple-gold/15 text-deep-dark-teal dark:text-temple-gold font-label text-label-sm">
                      {cert.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {recognition.officialReferenceLink && (
            <div className="pt-2 border-t border-outline dark:border-outline-dark flex items-center justify-between gap-3">
              <span className="font-body text-body-sm text-on-surface-variant dark:text-on-dark-muted">
                Official Verification Reference
              </span>
              {hasExternalUrl ? (
                <a
                  href={recognition.officialReferenceLink.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-label text-label-md text-ocean-teal dark:text-temple-gold hover:underline"
                >
                  Open Reference
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    open_in_new
                  </span>
                </a>
              ) : (
                <span className="px-3 py-1 rounded bg-surface-container dark:bg-surface-dark-elevated font-label text-label-sm text-on-surface-variant dark:text-on-dark-muted">
                  {recognition.officialReferenceLink}
                </span>
              )}
            </div>
          )}
        </div>
      )}
    </ModalShell>
  );
}
