import { getImageUrl } from '../../../services/mediaService';
/**
 * Secondary News article card.
 */
export default function NewsCard({ article, onReadMore }) {
  return (
    <article className="group motion-card bg-surface dark:bg-surface-dark-elevated rounded-xl overflow-hidden shadow-sm border border-outline dark:border-outline-dark hover:border-temple-gold flex flex-col h-full">
      {article.mainPhotograph ? (
        <div className="cine-frame cine-sweep">
          <img
            src={getImageUrl(article.mainPhotograph)}
            alt={article.mainPhotoAlt || article.headline}
            className="w-full h-52 object-cover"
          />
        </div>
      ) : null}
      <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
        <div>
          <span className="font-mono text-mono-sm text-ocean-teal dark:text-temple-gold uppercase">
            {article.newsCategory} • {article.displayDate}
          </span>
          <h3 className="font-headline text-title-lg text-on-surface dark:text-on-dark mt-1">
            {article.headline}
          </h3>
          <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted mt-2">
            {article.summary}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onReadMore?.(article.id)}
          className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-ocean-teal dark:text-temple-gold hover:text-deep-dark-teal dark:hover:text-on-dark self-start"
        >
          <span>Read More</span>
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </div>
    </article>
  );
}
