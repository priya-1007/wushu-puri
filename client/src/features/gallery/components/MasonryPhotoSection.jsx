import FeaturedActionSlider from './FeaturedActionSlider';
import GalleryFilterBar from './GalleryFilterBar';

const MASONRY_TILES = [
  {
    id: 'tile-floor',
    category: 'competitions',
    albumId: 'competitions',
    photoIndex: 1,
    badge: 'Competitions',
    spanClass: 'md:col-span-7',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBZdqpQ6T0AicRa70PdqSqvC4dCUQ_ojGolRI7_TV2Eu7OsdpWc9Klf3VFOZUwrQFjbu-s6kMOcIO0e73Necuy-JhGw0F_cm4Quo0e4BMvNcbvgCbbSwYh4R1MAjGBIYYuEjvpLrqLJs4yyiuupMpA3M5WfRFAM-ElHJIcZ3S--jpZ9EHKm_z81bfpZGMHuLkk0BQkDCbEYb2JkfVQNgds01nH1yKOM3N9gzCMfzGOEh18WeOI1UwGSUA',
    alt: 'Championship Taolu competition floor',
  },
  {
    id: 'tile-weapon',
    category: 'training',
    albumId: 'training',
    photoIndex: 0,
    badge: 'Training',
    spanClass: 'md:col-span-4',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAhrxvGvuBx5q5JrVqKzfB4efa2KD0wYnjAQ5y8RyNPJ7Ap4GV-Zq_9N8CYqtD_C6EPC1iX4ohAMsOFfE5tBwlGfCOYU5Wmplrz-ediUli-g2d6fIdf-I9Y9T39kNjhQG3CvX3DGXe6JYWQBoy8aGIiHLyszAOK1GTy3cEO7xPJoHESvTOAZvPEWdPh-PVETkdMPbWNsfIfEBSnON7viaLtEYBy1WGfDYuANpCofNU_WyW7DhaMvOtcuA',
    alt: 'Dojo weapon and form practice',
  },
  {
    id: 'tile-sanda',
    category: 'competitions',
    albumId: 'competitions',
    photoIndex: 2,
    badge: 'Sanda',
    spanClass: 'md:col-span-3',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAUQBCYUKM2RZIklCc2fpJeFDF3Zo5LKbk4h-jQyu7U3QAnqPDEiNQy1vxMiysWz1vcDf2-5ulkpquZXRczyehWrYt9gYpoXY29X6LOC4tA4ljlKpzSmO-IlB0hU0sVGzG7sYG9IW1xgyHDER6W8I661oV1gp6F3Y_JWjiINfDSGmHDlCh6L5tW9nzTdwz5vgv1rhzRywteE6yFqBYRPz8vWYxu4wKxsKvQhA70_s3Fajy8_wc5gx44nQ',
    alt: 'Sanda lei tai sparring',
  },
  {
    id: 'tile-awards',
    category: 'achievements',
    albumId: 'achievements',
    photoIndex: 0,
    badge: 'Achievements',
    spanClass: 'md:col-span-4',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAdPpuedzU0Ejrqn1JgoxpnbpibNcN0FQt-axzkYVWvUMZNMaCwvVH0iVzh0HdWyAHoaVS1heqqREo1VPRr0pnBH3xks_hI1RScknPlWuJ5KNPSxo-jBbjdsouJavNwUhfPKhPPhsmW1Gl5vI3xZCVDOQyfH-k8CyNbmviFl8h9Sk0A1hIU5GcumJMdztGQ4eJ9yFY0s55KJm-qlYdsMlcju1_UrwIYmOeyvSCXvawR3cbwVeEiu59LEIM',
    alt: 'Award ceremony with trophies and medals',
  },
  {
    id: 'tile-workshop',
    category: 'workshops',
    albumId: 'workshops',
    photoIndex: 0,
    badge: 'Workshops',
    spanClass: 'md:col-span-4',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDLJcjhpk6fAK1A9O9w-5t7HUVli4BjO_b10Le60AGxdrHe7PleS-7Lng2uuxPK0VA0bPFKkTAyTkcF2kO55IRFeXKEAdscYc-GsSr-LaVBm3sxXonMTNWTLLN7lMhYmooy4uQU8fn6iEsDntHfKy8nr4V-GCmr0uvKr3VnCQqBTNK34ZG7rHbwlh4TBV0EWM26ON5ENS3cYvJnAY1ji-J1SDPaYmAlCg7FqQzRHniEnIKnrKZa27lpF4IWqw',
    alt: 'Coaches and referees technical workshop',
  },
  {
    id: 'tile-squad',
    category: 'training',
    albumId: 'training',
    photoIndex: 1,
    badge: 'Team Puri',
    spanClass: 'md:col-span-4',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDsNbXtSX2lQTkO094d0baDqMDG1DNeqjnk0HhCl3-GXFqXcg0HTtHZnxaGAnnmohw2RogPxkfM_xAGjAgGz6l6vEK_7tQ80RDJhr4s6GpCXh37WggSMlirCsb4rCdzv4qbNxUb0Qc14fDurJJCC8dfOZNjBUHegz-IHaes9Wecjo-rY8tWYfZc5ZCxKvDjqi7CwSbHX89OuAuuYjgeAzXWKp_bNsb7NTGomJcJVMkT9zS3qLzwqsxs',
    alt: 'Puri District Wushu squad formation',
  },
];

/**
 * Filterable masonry-style photo collection + album directory cards.
 */
export default function MasonryPhotoSection({
  albums = [],
  activeCategory,
  onCategoryChange,
  onOpenAlbum,
}) {
  const showAll = activeCategory === 'all';
  const visibleTiles = MASONRY_TILES.filter(
    (tile) => showAll || tile.category === activeCategory,
  );

  return (
    <section
      id="photo-collection"
      className="bg-surface dark:bg-surface-dark pt-4 pb-section transition-colors duration-state-change"
    >
      <div className="max-w-7xl mx-auto px-page-margin">
        <GalleryFilterBar
          activeCategory={activeCategory}
          onCategoryChange={onCategoryChange}
        />

        <div className="grid grid-cols-1 md:grid-cols-12 md:auto-rows-[256px] gap-gutter-md">
          {(showAll || activeCategory === 'competitions') && (
            <FeaturedActionSlider onOpenAlbum={onOpenAlbum} />
          )}

          {visibleTiles.map((tile) => (
            <figure
              key={tile.id}
              className={`${
                showAll ? tile.spanClass : 'md:col-span-6'
              } relative rounded-xl overflow-hidden shadow-md border border-outline dark:border-outline-dark group h-64 md:h-full`}
            >
              <button
                type="button"
                onClick={() => onOpenAlbum?.(tile.albumId, tile.photoIndex)}
                aria-label={`Open ${tile.alt} in gallery lightbox`}
                className="w-full h-full block text-left"
              >
                <img
                  src={tile.src}
                  alt={tile.alt}
                  className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 px-gutter-md py-gutter-sm bg-deep-dark-teal/95 text-on-deep-dark-teal flex items-center justify-between">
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
                className="group text-left rounded-xl overflow-hidden bg-sand-ivory dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark hover:border-temple-gold shadow-sm transition-colors flex flex-col"
              >
                <div className="relative h-40 w-full overflow-hidden">
                  <img
                    src={album.coverImage}
                    alt={album.albumTitle}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-deep-dark-teal/90 text-temple-gold font-mono text-mono-sm uppercase">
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
