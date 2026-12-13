import {
  ALBUM_MEDIA_ITEMS,
  GALLERY_ALBUMS,
  GALLERY_FILTER_OPTIONS,
  GALLERY_HERO_CONFIG,
} from '../data/galleryData.js';
import { FEATURED_GALLERY_SLIDES, GALLERY_MASONRY_TILES } from '../data/galleryHighlightsData.js';
import { getEventDetailsById } from './eventService.js';

const resolveHighlightMedia = (mediaItemId) => {
  const mediaItem = ALBUM_MEDIA_ITEMS.find(
    (item) => item.id === mediaItemId && item.mediaType === 'Photograph',
  );
  if (!mediaItem) return null;

  const album = GALLERY_ALBUMS.find(
    (item) => item.id === mediaItem.parentAlbumId && item.publishAlbum,
  );
  if (!album) return null;

  const albumPhotos = ALBUM_MEDIA_ITEMS.filter(
    (item) => item.parentAlbumId === album.id && item.mediaType === 'Photograph',
  ).sort((a, b) => a.displayOrder - b.displayOrder);

  const photoIndex = albumPhotos.findIndex((item) => item.id === mediaItem.id);
  return {
    albumId: album.id,
    category: album.filterKey || album.albumCategory,
    photoIndex: photoIndex >= 0 ? photoIndex : 0,
    src: mediaItem.photographFile,
    alt: mediaItem.alternativeText || mediaItem.mediaTitle,
  };
};

/**
 * Visitor-facing Gallery Albums & Media Items service.
 */
export function getGalleryHeroConfig() {
  return { ...GALLERY_HERO_CONFIG };
}

export function getGalleryCategoryOptions() {
  return [...GALLERY_FILTER_OPTIONS];
}

export function getPublishedAlbums(filterKey = 'all') {
  return GALLERY_ALBUMS.filter((album) => {
    if (!album.publishAlbum) return false;
    if (filterKey && filterKey !== 'all') {
      return album.filterKey === filterKey || album.albumCategory === filterKey;
    }
    return true;
  }).sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getFeaturedAlbumsPreview(limit = 4) {
  return getPublishedAlbums()
    .filter((album) => album.showOnHomepage)
    .slice(0, limit);
}

export function getAlbumWithMedia(albumId) {
  const album = GALLERY_ALBUMS.find((item) => item.id === albumId && item.publishAlbum);
  if (!album) return null;

  const photos = ALBUM_MEDIA_ITEMS.filter(
    (media) => media.parentAlbumId === album.id && media.mediaType === 'Photograph',
  ).sort((a, b) => a.displayOrder - b.displayOrder);

  const videos = ALBUM_MEDIA_ITEMS.filter(
    (media) => media.parentAlbumId === album.id && media.mediaType === 'Video',
  ).sort((a, b) => a.displayOrder - b.displayOrder);

  const relatedEvent = album.relatedEventId ? getEventDetailsById(album.relatedEventId) : null;

  return {
    ...album,
    photos,
    videos,
    relatedEvent,
  };
}

export function getVideoHighlights() {
  const publishedAlbumIds = new Set(getPublishedAlbums().map((a) => a.id));
  return ALBUM_MEDIA_ITEMS.filter(
    (media) => media.mediaType === 'Video' && publishedAlbumIds.has(media.parentAlbumId),
  ).sort((a, b) => a.displayOrder - b.displayOrder);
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

export function getGalleryMasonryTiles(filterKey = 'all') {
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
    .filter((tile) => !filterKey || filterKey === 'all' || tile.category === filterKey);
}
