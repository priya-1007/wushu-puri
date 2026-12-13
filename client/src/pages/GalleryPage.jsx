import { useEffect, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import AlbumLightboxModal from '../features/gallery/components/AlbumLightboxModal';
import GalleryHeroSection from '../features/gallery/components/GalleryHeroSection';
import MasonryPhotoSection from '../features/gallery/components/MasonryPhotoSection';
import VideoHighlightsSection from '../features/gallery/components/VideoHighlightsSection';
import VideoPreviewModal from '../features/gallery/components/VideoPreviewModal';
import {
  getAlbumWithMedia,
  getFeaturedActionSlides,
  getGalleryCategoryOptions,
  getGalleryHeroConfig,
  getGalleryMasonryTiles,
  getPublishedAlbums,
  getVideoHighlights,
} from '../services/galleryService';

/**
 * Visitor-facing Photo & Video Gallery page.
 */
export default function GalleryPage() {
  const { hash } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxSelection, setLightboxSelection] = useState(null);
  const [activeVideoIdx, setActiveVideoIdx] = useState(null);

  const albumParam = searchParams.get('album');
  const effectiveAlbumId = lightboxSelection?.albumId ?? albumParam;
  const activeAlbum = effectiveAlbumId ? getAlbumWithMedia(effectiveAlbumId) : null;
  const initialPhotoIndex = lightboxSelection?.photoIndex ?? 0;

  const hero = getGalleryHeroConfig();
  const categoryOptions = getGalleryCategoryOptions();
  const featuredSlides = getFeaturedActionSlides();
  const masonryTiles = getGalleryMasonryTiles(activeCategory);
  const albums = getPublishedAlbums(activeCategory);
  const videos = getVideoHighlights();

  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.replace('#', ''));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [hash]);

  const handleCloseLightbox = () => {
    setLightboxSelection(null);
    if (albumParam) {
      setSearchParams({}, { replace: true });
    }
  };

  return (
    <>
      <GalleryHeroSection hero={hero} />

      <MasonryPhotoSection
        featuredSlides={featuredSlides}
        tiles={masonryTiles}
        albums={albums}
        categoryOptions={categoryOptions}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        onOpenAlbum={(albumId, photoIndex = 0) => setLightboxSelection({ albumId, photoIndex })}
      />

      <VideoHighlightsSection videos={videos} onSelectVideo={(idx) => setActiveVideoIdx(idx)} />

      <AlbumLightboxModal
        key={activeAlbum ? `${activeAlbum.id}-${initialPhotoIndex}` : 'closed-album'}
        album={activeAlbum}
        initialPhotoIndex={initialPhotoIndex}
        onClose={handleCloseLightbox}
      />

      <VideoPreviewModal
        key={activeVideoIdx !== null ? `video-${activeVideoIdx}` : 'closed-video'}
        videos={videos}
        activeIndex={activeVideoIdx}
        onSelectIndex={setActiveVideoIdx}
        onClose={() => setActiveVideoIdx(null)}
      />
    </>
  );
}
