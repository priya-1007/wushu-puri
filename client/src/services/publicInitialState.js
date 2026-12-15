import {
  ABOUT_ASSOCIATION_DATA,
  ABOUT_WUSHU_DATA,
  ASSOCIATION_BROCHURE_DATA,
} from '../data/aboutData.js';
import {
  ACHIEVEMENT_RECORDS,
  ACHIEVEMENTS_HERO_CONFIG,
  MEDAL_STATISTICS_CONFIG,
} from '../data/achievementsData.js';
import { ASSOCIATION_MEMBERS } from '../data/associationMembersData.js';
import {
  ADDRESS_AND_MAP,
  ASSOCIATION_CONTACT_INFO,
  CONTACT_FORM_CONFIG,
  PHONE_AND_EMAIL_LIST,
  SOCIAL_MEDIA_LINKS,
} from '../data/contactData.js';
import {
  DOJO_COACHES,
  DOJO_GALLERY_ITEMS,
  DOJO_TESTIMONIALS,
} from '../data/dojoCoachesAndMediaData.js';
import { DOJO_RECORDS, DOJOS_PAGE_CONFIG } from '../data/dojosData.js';
import { EVENT_CALENDAR_CONFIG, EVENT_RECORDS, EVENTS_HERO_CONFIG } from '../data/eventsData.js';
import { ASK_QUESTION_FORM_CONFIG, FAQ_ITEMS, FAQS_HERO_CONFIG } from '../data/faqsData.js';
import { ALBUM_MEDIA_ITEMS, GALLERY_ALBUMS, GALLERY_HERO_CONFIG } from '../data/galleryData.js';
import {
  ABOUT_PREVIEW_CONFIG,
  ABOUT_SLIDES,
  ABOUT_WUSHU_PREVIEW_CONFIG,
  ACHIEVEMENT_SLIDES,
  ACHIEVEMENTS_PREVIEW_CONFIG,
  GALLERY_PREVIEW_CONFIG,
  HERO_CONFIG,
  HOME_TESTIMONIALS,
  LIVE_UPDATES_CONFIG,
  NEWS_EVENTS_PREVIEW_CONFIG,
  PARTNERS_AND_SPONSORS,
  QUICK_NAV_CARDS,
  TESTIMONIALS_SECTION_CONFIG,
  WUSHU_PILLARS,
} from '../data/homeData.js';
import { ANNOUNCEMENTS_NOTICES, NEWS_ARTICLES, NEWS_HERO_CONFIG } from '../data/newsData.js';
import {
  ASSOCIATION_RECOGNITIONS,
  ATHLETE_SPOTLIGHTS,
} from '../data/recognitionsAndSpotlightsData.js';
import { FOOTER_CONFIG, NAVBAR_CONFIG } from '../data/siteConfigData.js';
import { SUB_EVENTS } from '../data/subEventsData.js';

export const createInitialPublicState = () => ({
  navbarConfig: NAVBAR_CONFIG,
  footerConfig: FOOTER_CONFIG,
  addressAndMap: ADDRESS_AND_MAP,
  contactInfo: ASSOCIATION_CONTACT_INFO,
  contactFormConfig: CONTACT_FORM_CONFIG,
  phoneAndEmailList: PHONE_AND_EMAIL_LIST,
  socialMediaLinks: SOCIAL_MEDIA_LINKS,
  faqHeroConfig: FAQS_HERO_CONFIG,
  askQuestionFormConfig: ASK_QUESTION_FORM_CONFIG,
  faqs: FAQ_ITEMS,
  heroConfig: HERO_CONFIG,
  quickNavCards: QUICK_NAV_CARDS,
  aboutPreview: ABOUT_PREVIEW_CONFIG,
  aboutSlides: ABOUT_SLIDES,
  aboutWushuPreview: ABOUT_WUSHU_PREVIEW_CONFIG,
  achievementSlides: ACHIEVEMENT_SLIDES,
  achievementsPreview: ACHIEVEMENTS_PREVIEW_CONFIG,
  galleryPreview: GALLERY_PREVIEW_CONFIG,
  newsEventsPreview: NEWS_EVENTS_PREVIEW_CONFIG,
  testimonialsSection: TESTIMONIALS_SECTION_CONFIG,
  wushuPillars: WUSHU_PILLARS,
  homeTestimonials: HOME_TESTIMONIALS,
  partnersAndSponsors: PARTNERS_AND_SPONSORS,
  liveUpdatesConfig: LIVE_UPDATES_CONFIG,
  aboutAssociation: ABOUT_ASSOCIATION_DATA,
  aboutWushu: ABOUT_WUSHU_DATA,
  brochure: ASSOCIATION_BROCHURE_DATA,
  members: ASSOCIATION_MEMBERS,
  dojosPageConfig: DOJOS_PAGE_CONFIG,
  dojos: DOJO_RECORDS,
  dojoCoaches: DOJO_COACHES,
  dojoGalleryItems: DOJO_GALLERY_ITEMS,
  dojoTestimonials: DOJO_TESTIMONIALS,
  newsHeroConfig: NEWS_HERO_CONFIG,
  news: NEWS_ARTICLES,
  announcements: ANNOUNCEMENTS_NOTICES,
  eventsHeroConfig: EVENTS_HERO_CONFIG,
  eventCalendarConfig: EVENT_CALENDAR_CONFIG,
  events: EVENT_RECORDS,
  subEvents: SUB_EVENTS,
  achievementsHeroConfig: ACHIEVEMENTS_HERO_CONFIG,
  medalStatsConfig: MEDAL_STATISTICS_CONFIG,
  achievements: ACHIEVEMENT_RECORDS,
  recognitions: ASSOCIATION_RECOGNITIONS,
  spotlights: ATHLETE_SPOTLIGHTS,
  galleryHeroConfig: GALLERY_HERO_CONFIG,
  albums: GALLERY_ALBUMS,
  albumMediaItems: ALBUM_MEDIA_ITEMS,
  siteStats: null,
});
