import FeaturedActionSlider from './FeaturedActionSlider';
import GalleryFilterBar from './GalleryFilterBar';
import SiteImage from '../../../components/common/SiteImage';

/**
 * Filterable masonry-style photo collection + album directory cards.
 */
export default function MasonryPhotoSection({
  featuredSlides = [],
  tiles = [],
  albums = [],
  categoryOptions = [],
  activeCategory,
  onCategoryChange,
  onOpenAlbum,
}) {
  const showAll = activeCategory === 'all';
  const visibleTiles = tiles.filter((tile) => showAll || tile.category === activeCategory);

  return (
    <section
      id="photo-collection"
      className="bg-surface dark:bg-surface-dark pt-4 pb-section transition-colors duration-state-change"
    >
      <div className="max-w-7xl mx-auto px-page-margin">
        <GalleryFilterBar
          options={categoryOptions}
          activeCategory={activeCategory}
          onCategoryChange={onCategoryChange}
        />

        <div className="grid grid-cols-1 md:grid-cols-12 md:auto-rows-[256px] gap-gutter-md">
          {(showAll || activeCategory === 'Championships') && (
            <FeaturedActionSlider slides={featuredSlides} onOpenAlbum={onOpenAlbum} />
          )}

          {visibleTiles.map((tile) => (
            <figure
              key={tile.id}
              className={`${
                showAll ? tile.spanClass : 'md:col-span-6'
              } motion-card relative rounded-xl overflow-hidden shadow-md border border-outline dark:border-outline-dark hover:border-temple-gold group h-64 md:h-full`}
            >
              <button
                type="button"
                onClick={() => onOpenAlbum?.(tile.albumId, tile.photoIndex)}
                aria-label={`Open ${tile.alt} in gallery lightbox`}
                className="cine-frame cine-gallery-tile cine-sweep w-full h-full block text-left"
              >
                <SiteImage
                  imagePath={tile.src}
                  alt={tile.alt}
                  className="w-full h-full object-cover"
                />
                <figcaption className="z-10 absolute inset-x-0 bottom-0 px-gutter-md py-gutter-sm bg-deep-dark-teal/95 text-on-deep-dark-teal flex items-center justify-between">
                  <span className="font-mono text-mono-sm text-temple-gold uppercase">
                    {tile.badge}
                  </span>
                  <span className="font-label text-label-sm text-on-dark-muted group-hover:text-temple-gold transition-colors">
                    View Album →
                  </span>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>

        {/* Album Directory Quick Cards */}
        <div className="mt-12 pt-10 border-t border-outline dark:border-outline-dark">
          <h3 className="font-headline text-title-lg text-on-surface dark:text-on-dark mb-gutter-lg">
            Browse Complete Albums
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {albums.map((album) => (
              <button
                key={album.id}
                type="button"
                onClick={() => onOpenAlbum?.(album.id, 0)}
                className="group motion-card text-left rounded-xl overflow-hidden bg-sand-ivory dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark hover:border-temple-gold shadow-sm flex flex-col"
              >
                <div className="relative h-40 w-full overflow-hidden cine-frame cine-gallery-tile cine-sweep">
                  <SiteImage
                    imagePath={album.coverImage}
                    alt={album.albumTitle}
                    className="w-full h-full object-cover"
                  />
                  <span className="z-10 absolute bottom-2 left-2 px-2 py-0.5 rounded bg-deep-dark-teal/90 text-temple-gold font-mono text-mono-sm uppercase">
                    {album.albumCategory}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-headline text-title-md text-on-surface dark:text-on-dark group-hover:text-ocean-teal dark:group-hover:text-temple-gold transition-colors">
                      {album.albumTitle}
                    </h4>
                    <p className="font-body text-body-sm text-on-surface-variant dark:text-on-dark-muted mt-1 line-clamp-2">
                      {album.albumDescription}
                    </p>
                  </div>
                  <span className="mt-3 font-mono text-mono-sm text-ocean-teal dark:text-temple-gold">
                    {album.albumDate}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
