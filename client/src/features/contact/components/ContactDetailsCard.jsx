import { isSafeExternalUrl } from '../../../services/mediaService';

/**
 * Association Contact Details card showing office hours, address, phone/email rows, and socials.
 */
export default function ContactDetailsCard({ info, addressAndMap, contacts = [], socials = [] }) {
  return (
    <aside className="lg:col-span-5 flex flex-col gap-gutter-lg">
      <div className="bg-sand-ivory dark:bg-surface-dark-elevated text-on-surface dark:text-on-dark rounded-xl p-gutter-xl shadow-md border border-outline dark:border-outline-dark flex flex-col gap-gutter-lg">
        <div>
          <h2 className="font-headline text-headline-md text-on-surface dark:text-on-dark">
            {info.contactSectionHeading}
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant dark:text-on-dark-muted mt-1">
            {info.officeAssociationDisplayName}
          </p>
        </div>

        <div className="flex flex-col gap-gutter-md">
          <div className="flex items-start gap-gutter-md">
            <div className="w-10 h-10 rounded-lg bg-surface dark:bg-surface-dark border border-outline dark:border-outline-dark flex items-center justify-center text-ocean-teal dark:text-temple-gold shrink-0">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                location_on
              </span>
            </div>
            <div>
              <span className="font-label text-label-md text-ocean-teal dark:text-temple-gold uppercase block">
                Address
              </span>
              <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted">
                {addressAndMap.formattedAddress}
              </p>
            </div>
          </div>

          {contacts.map((contact) => {
            const isPhone = Boolean(contact.phoneNumber);
            const value = contact.phoneNumber || contact.emailAddress;
            const href = isPhone
              ? `tel:${contact.phoneNumber.replace(/[^+\d]/g, '')}`
              : `mailto:${contact.emailAddress}`;

            return (
              <div key={contact.id} className="flex items-start gap-gutter-md">
                <div className="w-10 h-10 rounded-lg bg-surface dark:bg-surface-dark border border-outline dark:border-outline-dark flex items-center justify-center text-ocean-teal dark:text-temple-gold shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    {isPhone ? 'call' : 'mail'}
                  </span>
                </div>
                <div>
                  <span className="font-label text-label-md text-ocean-teal dark:text-temple-gold uppercase block">
                    {contact.contactLabel}
                  </span>
                  <a
                    href={href}
                    className={`text-body-md text-on-surface-variant dark:text-on-dark-muted hover:text-ocean-teal dark:hover:text-temple-gold transition-colors ${
                      isPhone ? 'font-mono tabular-nums' : 'font-body'
                    }`}
                  >
                    {value}
                  </a>
                </div>
              </div>
            );
          })}

          <div className="flex items-start gap-gutter-md">
            <div className="w-10 h-10 rounded-lg bg-surface dark:bg-surface-dark border border-outline dark:border-outline-dark flex items-center justify-center text-ocean-teal dark:text-temple-gold shrink-0">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                schedule
              </span>
            </div>
            <div>
              <span className="font-label text-label-md text-ocean-teal dark:text-temple-gold uppercase block">
                Office Hours
              </span>
              <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted">
                {info.officeHours}
              </p>
            </div>
          </div>
        </div>

        {socials.length > 0 && (
          <div className="pt-gutter-md border-t border-outline dark:border-outline-dark flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-on-surface-variant dark:text-on-dark-muted uppercase">
              Official Channels
            </span>
            <div className="flex flex-wrap items-center gap-gutter-md">
              {socials
                .filter((soc) => isSafeExternalUrl(soc.profileUrl))
                .map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.profileUrl.trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.profileDisplayLabel || soc.platform}
                    className="px-gutter-md py-2 rounded-lg bg-deep-dark-teal text-on-deep-dark-teal font-label text-label-md hover:bg-temple-gold hover:text-on-temple-gold transition-colors"
                  >
                    {soc.platform}
                  </a>
                ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
