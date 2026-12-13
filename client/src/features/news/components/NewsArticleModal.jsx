import { Link } from 'react-router-dom';
import ModalShell from '../../../components/common/ModalShell';
import { getImageUrl } from '../../../services/mediaService';

/**
 * Full News Article & Official Notice detail modal with extra photos, video preview,
 * key highlights, and clickable related articles/notices.
 */
export default function NewsArticleModal({
  article,
  notice,
  onClose,
  onSelectArticle,
  onSelectNotice,
}) {
  const isNotice = Boolean(notice && !article);
  const item = article || notice;
  if (!item) return null;

  const title = isNotice ? notice.noticeTitle : article.headline;
  const category = isNotice ? notice.noticeCategory : article.newsCategory;
  const dateLabel = item.displayDate;
  const heroImg = isNotice ? notice.attachmentPoster : article.mainPhotograph;

  return (
    <ModalShell
      isOpen={Boolean(item)}
      onClose={onClose}
      eyebrow={`${category} • ${dateLabel}`}
      title={title}
      closeLabel={isNotice ? 'Close notice' : 'Close news article'}
      maxWidthClass="max-w-2xl"
    >
      <div className="p-gutter-xl flex flex-col gap-gutter-md">
        {heroImg ? (
          <div className="rounded-xl overflow-hidden border border-outline dark:border-outline-dark">
            <img src={getImageUrl(heroImg)} alt={title} className="w-full h-56 object-cover" />
          </div>
        ) : null}

        <div className="flex flex-col gap-1">
          {!isNotice && article.authorSourceCredit ? (
            <span className="font-mono text-mono-sm text-ocean-teal dark:text-temple-gold uppercase">
              {article.authorSourceCredit}
            </span>
          ) : null}
          <h3 className="font-headline text-headline-md text-on-surface dark:text-on-dark">
            {title}
          </h3>
        </div>

        {isNotice ? (
          <div className="flex flex-col gap-gutter-sm">
            <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted text-pretty">
              {notice.noticeContent}
            </p>
            {notice.relatedDocumentLink ? (
              <div className="bg-sand-ivory dark:bg-surface-dark-elevated rounded-xl p-gutter-md border border-outline dark:border-outline-dark">
                <span className="font-mono text-mono-sm text-ocean-teal dark:text-temple-gold uppercase block">
                  Related Document Link
                </span>
                <span className="font-body text-body-sm text-on-surface dark:text-on-dark break-all">
                  {notice.relatedDocumentLink}
                </span>
              </div>
            ) : null}
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-gutter-sm">
              {article.fullArticleContent.map((para, idx) => (
                <p
                  key={idx}
                  className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted text-pretty"
                >
                  {para}
                </p>
              ))}
            </div>

            {article.additionalPhotographs?.length > 0 ? (
              <div className="grid grid-cols-2 gap-gutter-sm">
                {article.additionalPhotographs.map((photo) => (
                  <img
                    key={photo.alt}
                    src={getImageUrl(photo.src)}
                    alt={photo.alt}
                    className="w-full h-32 object-cover rounded-lg border border-outline dark:border-outline-dark"
                  />
                ))}
              </div>
            ) : null}

            {article.videoPoster ? (
              <div className="relative rounded-xl overflow-hidden border border-outline dark:border-outline-dark bg-deep-dark-teal h-36 flex items-center justify-between px-gutter-lg gap-gutter-md">
                <img
                  src={getImageUrl(article.videoPoster)}
                  alt="News video highlight"
                  className="absolute inset-0 w-full h-full object-cover opacity-35"
                />
                <div className="relative z-10 flex items-center gap-gutter-md min-w-0">
                  <span className="w-11 h-11 rounded-full bg-temple-gold text-on-temple-gold flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      play_arrow
                    </span>
                  </span>
                  <div className="min-w-0">
                    <span className="font-mono text-mono-sm text-temple-gold uppercase block">
                      Video Highlight
                    </span>
                    <span className="font-headline text-title-md text-on-deep-dark-teal truncate block">
                      {article.videoLabel}
                    </span>
                  </div>
                </div>
                <Link
                  to={article.videoLink || '/gallery#video-highlights'}
                  onClick={onClose}
                  className="relative z-10 font-label text-label-md text-temple-gold hover:underline shrink-0"
                >
                  Watch Reel →
                </Link>
              </div>
            ) : null}

            {article.highlights?.length > 0 ? (
              <ul className="bg-sand-ivory dark:bg-surface-dark-elevated rounded-xl p-gutter-md border border-outline dark:border-outline-dark flex flex-col gap-gutter-xs">
                {article.highlights.map((itemText) => (
                  <li
                    key={itemText}
                    className="flex items-start gap-gutter-sm font-body text-body-sm text-on-surface dark:text-on-dark"
                  >
                    <span
                      className="material-symbols-outlined text-title-md text-temple-gold shrink-0"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span>{itemText}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-xs">
              {article.relatedNotices?.length > 0 ? (
                <div className="bg-sand-ivory dark:bg-surface-dark-elevated rounded-xl p-gutter-md border border-outline dark:border-outline-dark">
                  <h4 className="font-label text-label-md text-ocean-teal dark:text-temple-gold uppercase mb-2">
                    Related Notices
                  </h4>
                  <ul className="flex flex-col gap-1.5">
                    {article.relatedNotices.map((relNotice) => (
                      <li key={relNotice.id}>
                        <button
                          type="button"
                          onClick={() => onSelectNotice?.(relNotice)}
                          className="text-left font-body text-body-sm text-on-surface dark:text-on-dark hover:text-ocean-teal dark:hover:text-temple-gold flex items-center gap-1.5"
                        >
                          <span
                            className="material-symbols-outlined text-body-md text-heritage-red dark:text-temple-gold shrink-0"
                            aria-hidden="true"
                          >
                            campaign
                          </span>
                          <span>{relNotice.noticeTitle}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {article.relatedArticles?.length > 0 ? (
                <div className="bg-sand-ivory dark:bg-surface-dark-elevated rounded-xl p-gutter-md border border-outline dark:border-outline-dark">
                  <h4 className="font-label text-label-md text-ocean-teal dark:text-temple-gold uppercase mb-2">
                    Related Articles
                  </h4>
                  <div className="flex flex-col gap-2">
                    {article.relatedArticles.map((rel) => (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => onSelectArticle?.(rel.id)}
                        className="text-left px-3 py-2 rounded-lg bg-surface dark:bg-surface-dark border border-outline dark:border-outline-dark hover:border-temple-gold font-label text-label-md text-ocean-teal dark:text-temple-gold transition-colors"
                      >
                        {rel.headline} →
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </>
        )}
      </div>
    </ModalShell>
  );
}
