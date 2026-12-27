import {
  AchievementModel,
  AnnouncementModel,
  EventModel,
  FaqItemModel,
  LiveUpdateModel,
  NewsArticleModel,
  RecognitionModel,
  SpotlightModel,
  SubEventModel,
} from '../models/ContentManyModels.js';
import {
  AssociationMemberModel,
  DojoGalleryItemModel,
  DojoModel,
  DojoTestimonialModel,
  GalleryAlbumModel,
  GalleryPhotoModel,
  PartnerModel,
  TestimonialModel,
} from '../models/DirectoryAndGalleryModels.js';
import { SiteContentOneModel } from '../models/SiteContentOneModel.js';
import { GALLERY_CATEGORIES } from '../models/DirectoryAndGalleryModels.js';
import { WebsiteSettingsModel } from '../models/WebsiteSettingsModel.js';
import {
  calculateDojoDirectoryStats,
  calculateMedalStatistics,
  filterConsentedAthleteRecords,
  sanitizePublicDojos,
  sanitizePublicMembers,
  stripHiddenRecords,
} from './publicRecordPrivacyFilter.js';

export const computeEventTimeframe = (event, referenceNow = new Date()) => {
  const todayDay = referenceNow.toISOString().slice(0, 10);
  const startDate = event?.startDate ? new Date(event.startDate) : null;
  const endDate = event?.endDate ? new Date(event.endDate) : startDate;
  const endDay =
    endDate && !Number.isNaN(endDate.getTime()) ? endDate.toISOString().slice(0, 10) : '';
  if (!endDay) return 'upcoming';
  return endDay < todayDay ? 'past' : 'upcoming';
};

const decoratePublicEvents = (events = [], referenceNow = new Date()) =>
  stripHiddenRecords(events).map((ev) => {
    const plain = typeof ev.toJSON === 'function' ? ev.toJSON() : { ...ev };
    return {
      ...plain,
      timeframe: computeEventTimeframe(plain, referenceNow),
      eventStatus: plain.eventStatus === 'Cancelled' ? 'Cancelled' : plain.eventStatus,
    };
  });

const toOneMap = (oneDocs = []) => {
  const map = new Map();
  for (const doc of oneDocs) {
    map.set(doc.sectionKey, doc.content);
  }
  return map;
};

const previewLimitFor = (settings, sectionKey, fallback) => {
  const section = (settings?.homepageSections || []).find((s) => s.sectionKey === sectionKey);
  const limit = Number(section?.previewLimit);
  if (section && Number.isFinite(limit) && limit >= 1) return Math.floor(limit);
  return fallback;
};

const composeFooterPayload = (oneMap) => {
  const logo = oneMap.get('navbar_logo') || {};
  const navbar = oneMap.get('navbar') || {};
  const address = oneMap.get('association_address') || {};
  const footer = oneMap.get('footer') || {};

  return {
    ...footer,
    imageUrl: logo.imageUrl || '',
    imageAlt: logo.imageAlt || '',
    organizationName: logo.organizationName || '',
    quickLinks: navbar.navigationItems || [],
    formattedAddress: address.formattedAddress || '',
    phoneAndEmailList: (address.phoneAndEmailList || []).filter((c) => c.showContact !== false),
    socialLinks: (address.socialMediaLinks || []).filter((s) => s.showLink !== false),
  };
};

const DOMAIN_ONE_KEYS = {
  'site-chrome': ['navbar_logo', 'navbar', 'association_address', 'footer'],
  home: ['home', 'brochure'],
  about: ['brochure'],
  events: ['event_calendar'],
  achievements: ['achievement_medal_stats'],
  contact: ['association_address', 'location', 'send_enquiry'],
  faqs: ['question_form'],
};

const loadDomainPublicStoreData = async (domain = 'all') => {
  const oneKeys = DOMAIN_ONE_KEYS[domain];
  const oneQuery = oneKeys
    ? SiteContentOneModel.find({ sectionKey: { $in: oneKeys } }).lean()
    : domain === 'news' || domain === 'dojos' || domain === 'dojo-detail' || domain === 'gallery'
      ? Promise.resolve([])
      : SiteContentOneModel.find().lean();

  const need = (domains) => domain === 'all' || domains.includes(domain);

  const [
    settingsDoc,
    oneDocs,
    liveUpdates,
    testimonials,
    partners,
    members,
    dojos,
    dojoGalleryItems,
    dojoTestimonials,
    events,
    subEvents,
    achievements,
    recognitions,
    spotlights,
    news,
    announcements,
    albums,
    galleryPhotos,
    faqs,
  ] = await Promise.all([
    WebsiteSettingsModel.findOne({ settingsKey: 'default' }).lean(),
    oneQuery,
    need(['site-chrome', 'home'])
      ? LiveUpdateModel.find({ isHidden: false }).sort({ displayOrder: 1 }).lean()
      : Promise.resolve([]),
    need(['home'])
      ? TestimonialModel.find({ isHidden: false }).sort({ displayOrder: 1 }).lean()
      : Promise.resolve([]),
    need(['home'])
      ? PartnerModel.find({ isHidden: false }).sort({ displayOrder: 1 }).lean()
      : Promise.resolve([]),
    need(['about'])
      ? AssociationMemberModel.find({ isHidden: false }).sort({ displayOrder: 1 }).lean()
      : Promise.resolve([]),
    need(['home', 'dojos', 'dojo-detail'])
      ? DojoModel.find({ isHidden: false }).sort({ displayOrder: 1 }).lean()
      : Promise.resolve([]),
    need(['dojos', 'dojo-detail'])
      ? DojoGalleryItemModel.find({ isHidden: false }).sort({ displayOrder: 1 }).lean()
      : Promise.resolve([]),
    need(['dojos', 'dojo-detail'])
      ? DojoTestimonialModel.find({ isHidden: false }).sort({ displayOrder: 1 }).lean()
      : Promise.resolve([]),
    need(['home', 'events'])
      ? EventModel.find({ isHidden: false }).sort({ startDate: -1 }).lean()
      : Promise.resolve([]),
    need(['events'])
      ? SubEventModel.find({ isHidden: false }).sort({ subEventDate: 1, displayOrder: 1 }).lean()
      : Promise.resolve([]),
    need(['home', 'achievements'])
      ? AchievementModel.find({ isHidden: false }).sort({ competitionDate: -1 }).lean()
      : Promise.resolve([]),
    need(['about', 'achievements'])
      ? RecognitionModel.find({ isHidden: false }).sort({ displayOrder: 1 }).lean()
      : Promise.resolve([]),
    need(['about', 'achievements'])
      ? SpotlightModel.find({ isHidden: false }).sort({ displayOrder: 1 }).lean()
      : Promise.resolve([]),
    need(['home', 'news'])
      ? NewsArticleModel.find({ isHidden: false }).sort({ publicationDate: -1 }).lean()
      : Promise.resolve([]),
    need(['home', 'news'])
      ? AnnouncementModel.find({
          isHidden: false,
          $or: [{ expiryDisplayUntilDate: null }, { expiryDisplayUntilDate: { $gte: new Date() } }],
        })
          .sort({ pinToTop: -1, noticeDate: -1 })
          .lean()
      : Promise.resolve([]),
    need(['home', 'gallery'])
      ? GalleryAlbumModel.find({ isHidden: false }).sort({ displayOrder: 1 }).lean()
      : Promise.resolve([]),
    need(['gallery'])
      ? GalleryPhotoModel.find({ isHidden: false }).sort({ displayOrder: 1 }).lean()
      : Promise.resolve([]),
    need(['home', 'faqs'])
      ? FaqItemModel.find({ isHidden: false }).sort({ displayOrder: 1 }).lean()
      : Promise.resolve([]),
  ]);

  return {
    settings: settingsDoc || {},
    oneMap: toOneMap(oneDocs),
    liveUpdates,
    testimonials,
    partners,
    members,
    dojos,
    dojoGalleryItems,
    dojoTestimonials,
    events,
    subEvents,
    achievements,
    recognitions,
    spotlights,
    news,
    announcements,
    albums,
    galleryPhotos,
    faqs,
  };
};

export function createPublicContentService(loadData = loadDomainPublicStoreData) {
  const buildDomain = async (domain) => {
    const raw = await loadData(domain);
    const oneMap = raw.oneMap instanceof Map ? raw.oneMap : toOneMap(raw.oneSections || []);
    const settings = raw.settings || {};

    const visibleDojos = sanitizePublicDojos(raw.dojos);
    const visibleDojoIds = new Set(visibleDojos.map((d) => String(d._id || d.seedKey)));
    const visibleEvents = decoratePublicEvents(raw.events);
    const visibleEventIds = new Set(visibleEvents.map((e) => String(e._id || e.seedKey)));
    const visibleAlbums = stripHiddenRecords(raw.albums);
    const visibleAlbumIds = new Set(visibleAlbums.map((a) => String(a._id || a.seedKey)));
    const visibleAchievements = filterConsentedAthleteRecords(raw.achievements);
    const visibleSpotlights = filterConsentedAthleteRecords(raw.spotlights);
    const visibleNews = stripHiddenRecords(raw.news);
    const visibleFaqs = stripHiddenRecords(raw.faqs);

    return {
      settings,
      oneMap,
      footer: composeFooterPayload(oneMap),
      liveUpdates: stripHiddenRecords(raw.liveUpdates),
      testimonials: stripHiddenRecords(raw.testimonials),
      partners: stripHiddenRecords(raw.partners),
      members: sanitizePublicMembers(raw.members),
      dojos: visibleDojos,
      dojoGalleryItems: stripHiddenRecords(raw.dojoGalleryItems).filter((item) =>
        visibleDojoIds.has(String(item.dojoId)),
      ),
      dojoTestimonials: stripHiddenRecords(raw.dojoTestimonials).filter((item) =>
        visibleDojoIds.has(String(item.dojoId)),
      ),
      dojoDirectoryStats: calculateDojoDirectoryStats(visibleDojos),
      events: visibleEvents,
      subEvents: stripHiddenRecords(raw.subEvents).filter((sub) =>
        visibleEventIds.has(String(sub.parentEventId)),
      ),
      achievements: visibleAchievements,
      medalStatistics: calculateMedalStatistics(visibleAchievements),
      recognitions: stripHiddenRecords(raw.recognitions),
      spotlights: visibleSpotlights,
      news: visibleNews,
      announcements: stripHiddenRecords(raw.announcements).filter((notice) => {
        if (!notice.expiryDisplayUntilDate) return true;
        const expiryMs = new Date(notice.expiryDisplayUntilDate).getTime();
        return Number.isNaN(expiryMs) || expiryMs >= Date.now();
      }),
      albums: visibleAlbums,
      galleryPhotos: stripHiddenRecords(raw.galleryPhotos).filter((photo) =>
        visibleAlbumIds.has(String(photo.parentAlbumId)),
      ),
      faqs: visibleFaqs,
    };
  };

  return {
    async getSiteChrome() {
      const data = await buildDomain('site-chrome');
      return {
        navbarLogo: data.oneMap.get('navbar_logo') || {},
        navbar: data.oneMap.get('navbar') || {},
        footer: data.footer,
        settings: data.settings,
        liveUpdates: data.liveUpdates,
      };
    },
    async getHome() {
      const data = await buildDomain('home');
      const settings = data.settings || {};
      return {
        home: data.oneMap.get('home') || {},
        brochure: data.oneMap.get('brochure') || {},
        liveUpdates: data.liveUpdates,
        news: data.news.slice(0, previewLimitFor(settings, 'news_events', 3)),
        events: data.events.slice(0, previewLimitFor(settings, 'news_events', 3)),
        dojos: data.dojos.slice(0, previewLimitFor(settings, 'dojos', 4)),
        achievements: data.achievements.slice(0, previewLimitFor(settings, 'achievements', 4)),
        albums: data.albums.slice(0, previewLimitFor(settings, 'gallery', 3)),
        testimonials: data.testimonials.slice(
          0,
          previewLimitFor(settings, 'testimonials', data.testimonials.length),
        ),
        partners: data.partners.slice(
          0,
          previewLimitFor(settings, 'partners', data.partners.length),
        ),
        faqs: data.faqs.slice(0, previewLimitFor(settings, 'faqs', 4)),
        stats: {
          ...data.medalStatistics,
          ...data.dojoDirectoryStats,
        },
        homepageSections: data.settings.homepageSections || [],
      };
    },
    async getAbout() {
      const data = await buildDomain('about');
      return {
        brochure: data.oneMap.get('brochure') || {},
        members: data.members,
        recognitions: data.recognitions,
        spotlights: data.spotlights,
        pageHeader: (data.settings.pageHeaders || []).find((h) => h.pageKey === 'about') || {},
      };
    },
    async getNews() {
      const data = await buildDomain('news');
      return {
        news: data.news,
        announcements: data.announcements,
        pageHeader: (data.settings.pageHeaders || []).find((h) => h.pageKey === 'news') || {},
      };
    },
    async getEvents() {
      const data = await buildDomain('events');
      return {
        eventCalendar: data.oneMap.get('event_calendar') || { enabledViews: ['month', 'list'] },
        events: data.events,
        subEvents: data.subEvents,
        pageHeader: (data.settings.pageHeaders || []).find((h) => h.pageKey === 'events') || {},
      };
    },
    async getAchievements() {
      const data = await buildDomain('achievements');
      return {
        medalStatsConfig: data.oneMap.get('achievement_medal_stats') || {},
        medalStatistics: data.medalStatistics,
        achievements: data.achievements,
        recognitions: data.recognitions,
        spotlights: data.spotlights,
        pageHeader:
          (data.settings.pageHeaders || []).find((h) => h.pageKey === 'achievements') || {},
      };
    },
    async getDojos() {
      const data = await buildDomain('dojos');
      return {
        dojos: data.dojos,
        dojoGalleryItems: data.dojoGalleryItems,
        dojoTestimonials: data.dojoTestimonials,
        stats: data.dojoDirectoryStats,
        pageHeader: (data.settings.pageHeaders || []).find((h) => h.pageKey === 'dojos') || {},
      };
    },
    async getDojoBySlug(slug) {
      const data = await buildDomain('dojo-detail');
      const dojo = data.dojos.find((d) => d.slug === slug);
      if (!dojo) return null;
      const dojoKey = String(dojo._id || dojo.seedKey);
      return {
        dojo,
        galleryItems: data.dojoGalleryItems.filter((g) => String(g.dojoId) === dojoKey),
        testimonials: data.dojoTestimonials.filter((t) => String(t.dojoId) === dojoKey),
      };
    },
    async getGallery() {
      const data = await buildDomain('gallery');
      return {
        albums: data.albums,
        photos: data.galleryPhotos,
        albumCategories: [...GALLERY_CATEGORIES],
        pageHeader: (data.settings.pageHeaders || []).find((h) => h.pageKey === 'gallery') || {},
      };
    },
    async getContact() {
      const data = await buildDomain('contact');
      const { enquiryEmailRecipient: _internalRecipient, ...publicSendEnquiryForm } =
        data.oneMap.get('send_enquiry') || {};
      return {
        associationAddress: data.oneMap.get('association_address') || {},
        location: data.oneMap.get('location') || {},
        sendEnquiryForm: publicSendEnquiryForm,
        contactOptions: data.settings.contactOptions || {},
        formSettings: data.settings.formSettings || {},
        pageHeader: (data.settings.pageHeaders || []).find((h) => h.pageKey === 'contact') || {},
      };
    },
    async getFaqs() {
      const data = await buildDomain('faqs');
      return {
        faqs: data.faqs,
        questionForm: data.oneMap.get('question_form') || {},
        formSettings: data.settings.formSettings || {},
        pageHeader: (data.settings.pageHeaders || []).find((h) => h.pageKey === 'faqs') || {},
      };
    },
  };
}
