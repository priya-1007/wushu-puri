import { getImageUrl } from '../../../services/mediaService';
/**
 * Featured Editorial Lead Story card.
 */
export default function LeadStoryCard({ article, onReadMore }) {
  if (!article) return null;

  return (
    <div className="mb-gutter-xl">
      <article className="group motion-card cine-gold-border rounded-xl overflow-hidden shadow-md border border-outline dark:border-outline-dark hover:border-temple-gold bg-sand-ivory dark:bg-surface-dark-elevated grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {article.mainPhotograph ? (
          <div className="lg:col-span-7 cine-frame cine-sweep">
            <img
              src={getImageUrl(article.mainPhotograph)}
              alt={article.mainPhotoAlt || article.headline}
              className="w-full h-80 lg:h-96 object-cover"
            />
          </div>
        ) : null}
        <div
          className={`${
            article.mainPhotograph ? 'lg:col-span-5' : 'lg:col-span-12'
          } p-gutter-xl flex flex-col gap-gutter-sm justify-between`}
        >
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-gutter-sm flex-wrap">
              <span className="px-gutter-sm py-0.5 rounded bg-temple-gold text-on-temple-gold font-label text-label-md">
                {article.newsCategory}
              </span>
              <span className="font-mono text-mono-sm text-on-surface-variant dark:text-on-dark-muted">
                {article.displayDate}
              </span>
            </div>
            <h3 className="font-headline text-headline-md text-on-surface dark:text-on-dark mt-1">
              {article.headline}
            </h3>
            <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted text-pretty">
              {article.summary}
            </p>
            {article.authorSourceCredit ? (
              <span className="font-mono text-mono-sm text-ocean-teal dark:text-temple-gold pt-1">
                {article.authorSourceCredit}
              </span>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => onReadMore?.(article.id)}
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-ocean-teal dark:text-temple-gold hover:text-deep-dark-teal dark:hover:text-on-dark pt-gutter-sm self-start"
          >
            <span>Read More</span>
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </article>
    </div>
  );
}
