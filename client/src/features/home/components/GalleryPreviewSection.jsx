import { Link } from 'react-router-dom';
import Button from '../../../components/common/Button';
import SectionHeading from '../../../components/common/SectionHeading';
import { getGalleryPreview } from '../../../services/homeService';
import { getImageUrl } from '../../../services/mediaService';

/**
 * Section 05: Featured Gallery Albums preview grid.
 */
export default function GalleryPreviewSection() {
  const preview = getGalleryPreview();

  return (
    <section className="bg-sand-ivory dark:bg-surface-dark py-section border-t border-outline dark:border-outline-dark transition-colors duration-state-change">
      <div className="max-w-7xl mx-auto px-page-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <SectionHeading
            eyebrow={preview.eyebrow}
            title={preview.sectionHeading}
            subtitle={preview.subtitle}
            className="max-w-xl"
          />
          <Button
            to={preview.viewAllDestination}
            variant="primary"
            icon="arrow_forward"
            className="self-start md:self-auto"
          >
            {preview.viewAllButtonLabel}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
          {preview.albums.map((album) => (
            <Link
              key={album.id || album.title}
              to={album.to || preview.viewAllDestination}
              className="group motion-card bg-surface dark:bg-surface-dark-elevated rounded-xl overflow-hidden shadow-md border border-outline dark:border-outline-dark hover:border-temple-gold flex flex-col h-full"
            >
              <div className="relative h-56 overflow-hidden cine-frame cine-gallery-tile cine-sweep">
                <img
                  src={getImageUrl(album.image)}
                  alt={album.alt}
                  className="w-full h-full object-cover"
                />
                <span className="z-10 absolute bottom-3 left-3 px-2.5 py-1 rounded bg-deep-dark-teal/90 text-temple-gold font-mono text-mono-sm uppercase">
                  {album.badge}
                </span>
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                <h3 className="font-headline text-title-lg text-on-surface dark:text-on-dark group-hover:text-ocean-teal dark:group-hover:text-temple-gold transition-colors">
                  {album.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted">
                  {album.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
