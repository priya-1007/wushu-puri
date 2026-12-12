import {
  ALBUM_MEDIA_ITEMS,
  GALLERY_ALBUMS,
  GALLERY_HERO_CONFIG,
} from '../data/galleryData.js';
import { getEventDetailsById } from './eventService.js';

/**
 * Visitor-facing Gallery Albums & Media Items service.
 */
export function getGalleryHeroConfig() {
  return { ...GALLERY_HERO_CONFIG };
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
