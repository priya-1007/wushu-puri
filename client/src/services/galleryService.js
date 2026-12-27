import { FEATURED_GALLERY_SLIDES, GALLERY_MASONRY_TILES } from './publicViewConfig.js';
import { getEventDetailsById } from './eventService.js';
import { getPublicStore } from './publicApiStore.js';

const resolveHighlightMedia = (mediaItemId) => {
  const { albums, albumMediaItems } = getPublicStore();
  const mediaItem = (albumMediaItems || []).find(
    (item) => item.id === mediaItemId && item.mediaType === 'Photograph',
  );
  if (!mediaItem) return null;

  const album = (albums || []).find(
    (item) => item.id === mediaItem.parentAlbumId && item.isHidden !== true,
  );
  if (!album) return null;

  const albumPhotos = (albumMediaItems || [])
    .filter(
      (item) =>
        item.parentAlbumId === album.id &&
        item.mediaType === 'Photograph' &&
        item.isHidden !== true,
    )
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const photoIndex = albumPhotos.findIndex((item) => item.id === mediaItem.id);
  return {
    albumId: album.id,
    category: album.albumCategory,
    photoIndex: photoIndex >= 0 ? photoIndex : 0,
    src: mediaItem.photographFile,
    alt: mediaItem.alternativeText || mediaItem.mediaTitle,
  };
};

export function getGalleryHeroConfig() {
  return { ...getPublicStore().galleryHeroConfig };
}

export function getGalleryCategoryOptions() {
  const { albumCategories, albums } = getPublicStore();
  const categories =
    Array.isArray(albumCategories) && albumCategories.length > 0
      ? albumCategories
      : [
          ...new Set(
            (albums || [])
              .filter((album) => album.isHidden !== true && album.albumCategory)
              .map((album) => album.albumCategory),
          ),
        ];

  return [
    { value: 'all', label: 'All' },
    ...categories.map((category) => ({ value: category, label: category })),
  ];
}

export function getPublishedAlbums(category = 'all') {
  const { albums } = getPublicStore();
  return (albums || [])
    .filter((album) => {
      if (album.isHidden === true) return false;
      if (category && category !== 'all') {
        return album.albumCategory === category;
      }
      return true;
    })
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getFeaturedAlbumsPreview(limit = 4) {
  return getPublishedAlbums().slice(0, limit);
}

export function getAlbumWithMedia(albumId) {
  const { albums, albumMediaItems } = getPublicStore();
  const album = (albums || []).find((item) => item.id === albumId && item.isHidden !== true);
  if (!album) return null;

  const photos = (albumMediaItems || [])
    .filter(
      (media) =>
        media.parentAlbumId === album.id &&
        media.mediaType === 'Photograph' &&
        media.isHidden !== true,
    )
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const videos = (albumMediaItems || [])
    .filter(
      (media) =>
        media.parentAlbumId === album.id && media.mediaType === 'Video' && media.isHidden !== true,
    )
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const relatedEvent = album.relatedEventId ? getEventDetailsById(album.relatedEventId) : null;

  return {
    ...album,
    photos,
    videos,
    relatedEvent,
  };
}

export function getVideoHighlights() {
  const { albumMediaItems } = getPublicStore();
  const publishedAlbumIds = new Set(getPublishedAlbums().map((a) => a.id));
  return (albumMediaItems || [])
    .filter((media) => media.mediaType === 'Video' && publishedAlbumIds.has(media.parentAlbumId))
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getFeaturedActionSlides() {
  return FEATURED_GALLERY_SLIDES.map((slide) => {
    const resolved = resolveHighlightMedia(slide.mediaItemId);
    if (!resolved) return null;
    return {
      albumId: resolved.albumId,
      photoIndex: resolved.photoIndex,
      tag: slide.tag,
      title: slide.title,
      src: resolved.src,
      alt: slide.alt || resolved.alt,
    };
  }).filter(Boolean);
}

export function getGalleryMasonryTiles(category = 'all') {
  return GALLERY_MASONRY_TILES.map((tile) => {
    const resolved = resolveHighlightMedia(tile.mediaItemId);
    if (!resolved) return null;
    return {
      id: tile.id,
      category: resolved.category,
      albumId: resolved.albumId,
      photoIndex: resolved.photoIndex,
      badge: tile.badge,
      spanClass: tile.spanClass,
      src: resolved.src,
      alt: tile.alt || resolved.alt,
    };
  })
    .filter(Boolean)
    .filter((tile) => !category || category === 'all' || tile.category === category);
}
