import { GALLERY_ALBUMS_FALLBACK } from '../data/homeData.js';
import { getLocalityOptions, getPublishedDojos } from './dojoService.js';
import { getUpcomingEvents } from './eventService.js';
import { getFeaturedAlbumsPreview } from './galleryService.js';
import { getPublishedNews } from './newsService.js';
import { getPublicStore, hasPublicDomainLoaded } from './publicApiStore.js';

export function getHomepageSections() {
  return [...(getPublicStore().homepageSections || [])];
}

export function getHomepageSection(sectionKey) {
  return getHomepageSections().find((section) => section.sectionKey === sectionKey) || null;
}

export function isHomepageSectionVisible(sectionKey) {
  const section = getHomepageSection(sectionKey);
  if (!section) return true;
  return section.isVisible !== false;
}

export function getHomepageSectionPreviewLimit(sectionKey, fallback) {
  const section = getHomepageSection(sectionKey);
  const limit = Number(section?.previewLimit);
  if (section && Number.isFinite(limit) && limit >= 1) return Math.floor(limit);
  return fallback;
}

export function getHomeHero() {
  return { ...getPublicStore().heroConfig };
}

export function getAboutAssociationPreview() {
  const { aboutPreview, aboutSlides } = getPublicStore();
  return {
    ...aboutPreview,
    slides: aboutSlides,
  };
}

export function getDiscoverPuriWushuData() {
  const { quickNavCards, aboutWushuPreview, wushuPillars } = getPublicStore();
  const allDojos = getPublishedDojos();
  const zones = getLocalityOptions()
    .filter((opt) => opt.value !== 'all')
    .map((opt) => opt.label);
  const zonesLabel =
    zones.length > 1
      ? `${zones.slice(0, -1).join(', ')} & ${zones[zones.length - 1]}`
      : zones[0] || 'Puri District';

  const quickCards = (quickNavCards || [])
    .filter((card) => card.showCard !== false && card.isHidden !== true)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .slice(0, getHomepageSectionPreviewLimit('quick_nav', Infinity))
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
    ...aboutWushuPreview,
    pillars: (wushuPillars || []).slice(0, getHomepageSectionPreviewLimit('about_wushu', Infinity)),
    quickCards,
  };
}

export function getNewsEventsPreview() {
  const { newsEventsPreview } = getPublicStore();
  const featuredNews = getPublishedNews().find((a) => a.showOnHomepage) || getPublishedNews()[0];
  const featuredEvent = getUpcomingEvents().find((e) => e.showOnHomepage) || getUpcomingEvents()[0];
  return {
    ...newsEventsPreview,
    cards: [
      {
        title: newsEventsPreview.latestNewsLabel,
        to: newsEventsPreview.latestNewsDestination,
        image: newsEventsPreview.latestNewsImage,
        alt: newsEventsPreview.latestNewsAlt,
        featuredHeadline: featuredNews?.headline || null,
      },
      {
        title: newsEventsPreview.upcomingEventsLabel,
        to: newsEventsPreview.upcomingEventsDestination,
        image: newsEventsPreview.upcomingEventsImage,
        alt: newsEventsPreview.upcomingEventsAlt,
        featuredHeadline: featuredEvent?.eventName || null,
      },
    ],
  };
}

export function getAchievementsPreview() {
  const { achievementsPreview, achievementSlides } = getPublicStore();
  return {
    ...achievementsPreview,
    slides: (achievementSlides || []).slice(
      0,
      getHomepageSectionPreviewLimit('achievements', Infinity),
    ),
  };
}

export function getGalleryPreview() {
  const { galleryPreview } = getPublicStore();
  const fallbackLimit = galleryPreview.numberOfItemsToShow || 3;
  const limit = getHomepageSectionPreviewLimit('gallery', fallbackLimit);
  const featuredAlbums = getFeaturedAlbumsPreview(limit).map((album) => ({
    id: album.id,
    title: album.albumTitle,
    description: album.albumDescription,
    badge: album.albumCategory,
    image: album.coverImage,
    alt: album.albumTitle,
    to: `/gallery?album=${album.id}`,
  }));

  const apiLoaded = hasPublicDomainLoaded('home') || hasPublicDomainLoaded('gallery');
  return {
    ...galleryPreview,
    albums:
      featuredAlbums.length > 0 || apiLoaded
        ? featuredAlbums
        : GALLERY_ALBUMS_FALLBACK.slice(0, limit),
  };
}

export function getHomeTestimonialsSlides() {
  const { homeTestimonials } = getPublicStore();
  const visible = (homeTestimonials || [])
    .filter((item) => item.showTestimonialOnHomepage !== false && item.isHidden !== true)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .slice(0, getHomepageSectionPreviewLimit('testimonials', Infinity));
  const groups = [];
  for (let i = 0; i < visible.length; i += 3) {
    groups.push(visible.slice(i, i + 3));
  }
  return groups;
}

export function getHomeTestimonialsSection() {
  const { testimonialsSection } = getPublicStore();
  return {
    ...testimonialsSection,
    slides: getHomeTestimonialsSlides(),
  };
}

export function getPartnersAndSponsors() {
  const { partnersAndSponsors } = getPublicStore();
  const visiblePartners = (partnersAndSponsors.items || [])
    .filter((item) => item.showLogo !== false && item.isHidden !== true)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .slice(0, getHomepageSectionPreviewLimit('partners', Infinity));
  return {
    ...partnersAndSponsors,
    items: visiblePartners,
  };
}
