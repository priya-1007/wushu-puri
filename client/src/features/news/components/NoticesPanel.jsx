import SectionHeading from '../../../components/common/SectionHeading';

/**
 * Official Announcements & Notices panel displaying active pinned and regular notices.
 */
export default function NoticesPanel({ notices = [], onSelectNotice }) {
  if (!notices.length) return null;

  return (
    <section className="bg-sand-ivory dark:bg-surface-dark-elevated py-section border-t border-outline dark:border-outline-dark transition-colors duration-state-change">
      <div className="max-w-7xl mx-auto px-page-margin">
        <SectionHeading
          eyebrow="Official Circulars"
          title="Announcements & Notices"
          subtitle="Active district circulars, athlete registration notices, and camp instructions."
          className="mb-gutter-xl"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {notices.map((notice) => (
            <article
              key={notice.id}
              className={`motion-card rounded-xl p-gutter-lg border flex flex-col justify-between gap-gutter-md h-full ${
                notice.pinToTop
                  ? 'bg-surface dark:bg-surface-dark border-temple-gold shadow-md'
                  : 'bg-surface dark:bg-surface-dark border-outline dark:border-outline-dark hover:border-temple-gold shadow-sm'
              }`}
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
                  <span className="px-2.5 py-0.5 rounded bg-deep-dark-teal text-temple-gold font-mono text-mono-sm uppercase">
                    {notice.noticeCategory}
                  </span>
                  {notice.pinToTop ? (
                    <span className="inline-flex items-center gap-1 font-mono text-mono-sm text-heritage-red dark:text-temple-gold uppercase">
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        push_pin
                      </span>
                      Pinned
                    </span>
                  ) : null}
                </div>

                <span className="font-mono text-mono-sm text-on-surface-variant dark:text-on-dark-muted">
                  {notice.displayDate}
                </span>

                <h3 className="font-headline text-title-md text-on-surface dark:text-on-dark">
                  {notice.noticeTitle}
                </h3>

                <p className="font-body text-body-sm text-on-surface-variant dark:text-on-dark-muted text-pretty">
                  {notice.noticeSummary}
                </p>
              </div>

              <div className="pt-gutter-sm border-t border-outline dark:border-outline-dark flex items-center justify-between gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => onSelectNotice?.(notice)}
                  className="inline-flex items-center gap-1 font-label text-label-md text-ocean-teal dark:text-temple-gold hover:underline"
                >
                  <span>View Notice</span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>

                {notice.relatedDocumentLink ? (
                  <span className="font-mono text-mono-sm text-on-surface-variant dark:text-on-dark-muted truncate max-w-[150px]">
                    {notice.relatedDocumentLink}
                  </span>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
