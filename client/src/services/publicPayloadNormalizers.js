import { normalizeSubpageDomain } from './publicSubpageNormalizers.js';

const formatDisplayDate = (value) => {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

const toIsoDay = (value) => {
  if (!value) return '';
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10);
};

const toUiAlbumFilterKey = (category) => {
  if (category === 'Training Camps') return 'Training Sessions';
  if (category === 'Community & Demonstrations') return 'Events';
  if (category === 'Grading & Seminars') return 'Association Gatherings';
  return category || 'Championships';
};

const toRecordId = (doc) => String(doc?.seedKey || doc?.slug || doc?._id || doc?.id || '');

const normalizeDojoDocs = (rawDojos = []) => {
  const coaches = [];
  const dojos = rawDojos.map((doc) => {
    const id = toRecordId(doc);
    if (doc.isHidden !== true) {
      (doc.coaches || []).forEach((coach, index) => {
        coaches.push({
          ...coach,
          id: `${id}-coach-${index + 1}`,
          trainingCentreId: id,
          showCoachProfile: true,
          displayOrder: index + 1,
        });
      });
    }
    return {
      ...doc,
      id,
      publishListing: doc.isHidden !== true,
      featuredOnDirectory: doc.isHidden !== true,
      showOnHomepage: doc.isHidden !== true,
      showOnDistrictMap: Boolean(doc.mapCoords),
    };
  });
  return { dojos, dojoCoaches: coaches };
};

const normalizeNewsDocs = (items = []) =>
  items.map((n) => ({
    ...n,
    id: toRecordId(n),
    publicationDate: toIsoDay(n.publicationDate),
    displayDate: formatDisplayDate(n.publicationDate),
    publishArticle: n.isHidden !== true,
  }));

const normalizeEventDocs = (items = [], referenceNow = new Date()) => {
  const todayDay = referenceNow.toISOString().slice(0, 10);
  return items.map((e) => {
    const startDay = toIsoDay(e.startDate);
    const endDay = toIsoDay(e.endDate || e.startDate) || startDay;
    const timeframe =
      e.timeframe === 'past' || e.timeframe === 'upcoming'
        ? e.timeframe
        : endDay && endDay < todayDay
          ? 'past'
          : 'upcoming';
    return {
      ...e,
      id: toRecordId(e),
      startDate: startDay,
      endDate: endDay,
      displayDate: formatDisplayDate(e.startDate),
      timeframe,
      eventStatus: e.eventStatus === 'Cancelled' ? 'Cancelled' : e.eventStatus,
    };
  });
};

const normalizeAlbumDocs = (items = []) =>
  items.map((a) => ({
    ...a,
    id: toRecordId(a),
    filterKey: toUiAlbumFilterKey(a.albumCategory),
    publishAlbum: a.isHidden !== true,
    showOnHomepage: a.isHidden !== true,
  }));

const extractHomepageSections = (payload = {}) => {
  const candidates = [payload.homepageSections, payload.settings?.homepageSections];
  for (const candidate of candidates) {
    if (!Array.isArray(candidate)) continue;
    return candidate
      .filter((entry) => entry && typeof entry.sectionKey === 'string' && entry.sectionKey)
      .map((entry) => {
        const limit = Number(entry.previewLimit);
        return {
          sectionKey: entry.sectionKey,
          label: entry.label || entry.sectionKey,
          isVisible: entry.isVisible !== false,
          order: Number(entry.order) || 0,
          previewLimit: Number.isFinite(limit) && limit >= 1 ? Math.min(12, Math.floor(limit)) : 3,
        };
      });
  }
  return null;
};

export function normalizeDomainPayload(domain, payload, prev, loadedDomains) {
  const next = { ...prev };
  const homepageSections = extractHomepageSections(payload);
  if (homepageSections !== null) next.homepageSections = homepageSections;

  if (domain === 'site-chrome') {
    const logo = payload.navbarLogo || {};
    const nav = payload.navbar || {};
    const footer = payload.footer || {};
    next.navbarConfig = {
      ...nav,
      associationLogo: logo.imageUrl || '',
      associationLogoAlt: logo.imageAlt || '',
      associationNameInNavbar: logo.organizationName || '',
      showHeaderMessage: Boolean(nav.headerMessage),
      showJoinUsButton: Boolean(nav.joinUsButtonLabel),
      navigationItems: Array.isArray(nav.navigationItems) ? nav.navigationItems : [],
    };
    next.footerConfig = {
      ...footer,
      footerLogo: footer.footerLogo || logo.imageUrl || '',
      footerLogoAlt: footer.footerLogoAlt || logo.imageAlt || '',
      brandTitle: footer.brandTitle || logo.organizationName || '',
      quickLinks: footer.quickLinks?.length
        ? footer.quickLinks
        : nav.navigationItems?.length
          ? nav.navigationItems
          : [],
      footerAddressLine: footer.formattedAddress || '',
      footerContactLines: Array.isArray(footer.footerContactLines) ? footer.footerContactLines : [],
      socialLinks: Array.isArray(footer.socialLinks) ? footer.socialLinks : [],
    };
    if (Array.isArray(footer.phoneAndEmailList)) {
      next.phoneAndEmailList = footer.phoneAndEmailList;
    }
    if (Array.isArray(footer.socialLinks)) {
      next.socialMediaLinks = footer.socialLinks;
    }
    if (footer.formattedAddress) {
      next.addressAndMap = {
        ...next.addressAndMap,
        formattedAddress: footer.formattedAddress,
      };
    }
    next.liveUpdatesConfig = {
      updateSource: payload.updateSource || 'Automatic',
      automaticallyIncludeNewPublishedUpdates:
        payload.automaticallyIncludeNewPublishedUpdates ?? true,
      manualItems: Array.isArray(payload.liveUpdates)
        ? payload.liveUpdates.map((item) => ({
            id: toRecordId(item),
            tickerMessage: item.title,
            relatedDestination: item.link || '/news',
            messageCategory: item.category || 'General',
            displayPriority: item.displayOrder || 0,
            showInTicker: item.isHidden !== true,
          }))
        : [],
    };
  } else if (domain === 'home') {
    const home = payload.home || {};
    next.heroConfig = home.hero ? { ...home.hero } : {};
    next.quickNavCards = Array.isArray(home.quickNavCards)
      ? home.quickNavCards.map((c) => ({
          ...c,
          showCard: c.showCard !== false && c.isHidden !== true,
        }))
      : [];
    next.aboutPreview = home.aboutPreview ? { ...home.aboutPreview } : {};
    next.aboutSlides = Array.isArray(home.aboutSlides) ? home.aboutSlides : [];
    next.aboutWushuPreview = home.aboutWushuPreview ? { ...home.aboutWushuPreview } : {};
    next.achievementSlides = Array.isArray(home.achievementSlides) ? home.achievementSlides : [];
    next.wushuPillars = Array.isArray(home.wushuPillars) ? home.wushuPillars : [];
    next.achievementsPreview = home.achievementsPreview ? { ...home.achievementsPreview } : {};
    next.galleryPreview = home.galleryPreview ? { ...home.galleryPreview } : {};
    next.newsEventsPreview = home.newsEventsPreview ? { ...home.newsEventsPreview } : {};
    next.testimonialsSection = home.testimonialsHeading
      ? { ...home.testimonialsHeading }
      : home.testimonialsSection
        ? { ...home.testimonialsSection }
        : {};
    next.homeTestimonials = Array.isArray(payload.testimonials)
      ? payload.testimonials.map((t) => ({
          ...t,
          id: toRecordId(t),
          showTestimonialOnHomepage: t.isHidden !== true,
        }))
      : [];
    next.partnersAndSponsors = {
      sectionHeading: home.partnersHeading || '',
      stripImage: home.partnersStripImage || '',
      stripAlt: home.partnersStripAlt || '',
      items: Array.isArray(payload.partners)
        ? payload.partners.map((p) => ({
            ...p,
            id: toRecordId(p),
            partnerSponsorName: p.partnerName,
            websiteLink: p.websiteUrl || null,
            showLogo: p.isHidden !== true,
          }))
        : [],
    };
    next.siteStats = payload.stats || null;
    if (!loadedDomains.has('dojos')) {
      Object.assign(next, normalizeDojoDocs(Array.isArray(payload.dojos) ? payload.dojos : []));
    }
    if (!loadedDomains.has('news')) {
      next.news = normalizeNewsDocs(Array.isArray(payload.news) ? payload.news : []);
    }
    if (!loadedDomains.has('events')) {
      next.events = normalizeEventDocs(Array.isArray(payload.events) ? payload.events : []);
    }
    if (!loadedDomains.has('gallery')) {
      next.albums = normalizeAlbumDocs(Array.isArray(payload.albums) ? payload.albums : []);
    }
    return next;
  }

  return normalizeSubpageDomain(domain, payload, next, {
    formatDisplayDate,
    toIsoDay,
    toRecordId,
    normalizeDojoDocs,
    normalizeNewsDocs,
    normalizeEventDocs,
    normalizeAlbumDocs,
  });
}
