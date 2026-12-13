import {
  ABOUT_PREVIEW_CONFIG,
  ABOUT_SLIDES,
  ABOUT_WUSHU_PREVIEW_CONFIG,
  ACHIEVEMENT_SLIDES,
  ACHIEVEMENTS_PREVIEW_CONFIG,
  GALLERY_ALBUMS_FALLBACK,
  GALLERY_PREVIEW_CONFIG,
  HERO_CONFIG,
  HOME_TESTIMONIALS,
  NEWS_EVENTS_PREVIEW_CONFIG,
  PARTNERS_AND_SPONSORS,
  QUICK_NAV_CARDS,
  TESTIMONIALS_SECTION_CONFIG,
  WUSHU_PILLARS,
} from '../data/homeData.js';

import { getLocalityOptions, getPublishedDojos } from './dojoService.js';
import { getUpcomingEvents } from './eventService.js';
import { getFeaturedAlbumsPreview } from './galleryService.js';
import { getPublishedNews } from './newsService.js';

/**
 * Dynamic Homepage data & preview resolver.
 * Aggregates canonical feature previews once their datasets are wired, with safe defaults.
 */
export function getHomeHero() {
  return { ...HERO_CONFIG };
}

export function getAboutAssociationPreview() {
  return {
    ...ABOUT_PREVIEW_CONFIG,
    slides: ABOUT_SLIDES,
  };
}

export function getDiscoverPuriWushuData() {
  const allDojos = getPublishedDojos();
  const zones = getLocalityOptions()
    .filter((opt) => opt.value !== 'all')
    .map((opt) => opt.label);
  const zonesLabel =
    zones.length > 1
      ? `${zones.slice(0, -1).join(', ')} & ${zones[zones.length - 1]}`
      : zones[0] || 'Puri District';

  const quickCards = QUICK_NAV_CARDS.filter((card) => card.showCard)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((card) => {
      if (card.id === 'quick-dojos' && allDojos.length > 0) {
        return {
          ...card,
          cardDescription: `Find ${allDojos.length} affiliated Wushu training centres across ${zonesLabel}.`,
        };
      }
      return card;
    });

  return {
    ...ABOUT_WUSHU_PREVIEW_CONFIG,
    pillars: WUSHU_PILLARS,
    quickCards,
  };
}

export function getNewsEventsPreview() {
  const featuredNews = getPublishedNews().find((a) => a.showOnHomepage) || getPublishedNews()[0];
  const featuredEvent = getUpcomingEvents().find((e) => e.showOnHomepage) || getUpcomingEvents()[0];
  return {
    ...NEWS_EVENTS_PREVIEW_CONFIG,
    cards: [
      {
        title: NEWS_EVENTS_PREVIEW_CONFIG.latestNewsLabel,
        to: NEWS_EVENTS_PREVIEW_CONFIG.latestNewsDestination,
        image: NEWS_EVENTS_PREVIEW_CONFIG.latestNewsImage,
        alt: NEWS_EVENTS_PREVIEW_CONFIG.latestNewsAlt,
        featuredHeadline: featuredNews?.headline || null,
      },
      {
        title: NEWS_EVENTS_PREVIEW_CONFIG.upcomingEventsLabel,
        to: NEWS_EVENTS_PREVIEW_CONFIG.upcomingEventsDestination,
        image: NEWS_EVENTS_PREVIEW_CONFIG.upcomingEventsImage,
        alt: NEWS_EVENTS_PREVIEW_CONFIG.upcomingEventsAlt,
        featuredHeadline: featuredEvent?.eventName || null,
      },
    ],
  };
}

export function getAchievementsPreview() {
  return {
    ...ACHIEVEMENTS_PREVIEW_CONFIG,
    slides: ACHIEVEMENT_SLIDES,
  };
}

export function getGalleryPreview() {
  const limit = GALLERY_PREVIEW_CONFIG.numberOfItemsToShow || 3;
  const featuredAlbums = getFeaturedAlbumsPreview(limit).map((album) => ({
    id: album.id,
    title: album.albumTitle,
    description: album.albumDescription,
    badge: album.albumCategory,
    image: album.coverImage,
    alt: album.albumTitle,
    to: `/gallery?album=${album.id}`,
  }));

  return {
    ...GALLERY_PREVIEW_CONFIG,
    albums: featuredAlbums.length > 0 ? featuredAlbums : GALLERY_ALBUMS_FALLBACK.slice(0, limit),
  };
}

export function getHomeTestimonialsSlides() {
  const visible = HOME_TESTIMONIALS.filter((item) => item.showTestimonialOnHomepage).sort(
    (a, b) => a.displayOrder - b.displayOrder,
  );
  const groups = [];
  for (let i = 0; i < visible.length; i += 3) {
    groups.push(visible.slice(i, i + 3));
  }
  return groups;
}

export function getHomeTestimonialsSection() {
  return {
    ...TESTIMONIALS_SECTION_CONFIG,
    slides: getHomeTestimonialsSlides(),
  };
}

export function getPartnersAndSponsors() {
  const visiblePartners = PARTNERS_AND_SPONSORS.items
    .filter((item) => item.showLogo)
    .sort((a, b) => a.displayOrder - b.displayOrder);
  return {
    ...PARTNERS_AND_SPONSORS,
    items: visiblePartners,
  };
}
