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
    if (!Array.isArray(candidate) || candidate.length === 0) continue;
    const normalized = candidate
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
    if (normalized.length > 0) return normalized;
  }
  return null;
};

export function normalizeDomainPayload(domain, payload, prev, loadedDomains) {
  const next = { ...prev };
  const homepageSections = extractHomepageSections(payload);
  if (homepageSections) next.homepageSections = homepageSections;

  if (domain === 'site-chrome') {
    const logo = payload.navbarLogo || {};
    const nav = payload.navbar || {};
    const footer = payload.footer || {};
    next.navbarConfig = {
      ...next.navbarConfig,
      ...nav,
      associationLogo: logo.imageUrl || next.navbarConfig.associationLogo,
      associationLogoAlt: logo.imageAlt || next.navbarConfig.associationLogoAlt,
      associationNameInNavbar: logo.organizationName || next.navbarConfig.associationNameInNavbar,
      showHeaderMessage: Boolean(nav.headerMessage),
      showJoinUsButton: Boolean(nav.joinUsButtonLabel),
    };
    next.footerConfig = {
      ...next.footerConfig,
      ...footer,
      footerLogo: footer.footerLogo || logo.imageUrl || next.footerConfig.footerLogo,
      footerLogoAlt: footer.footerLogoAlt || logo.imageAlt || next.footerConfig.footerLogoAlt,
      brandTitle: footer.brandTitle || logo.organizationName || next.footerConfig.brandTitle,
      quickLinks: footer.quickLinks?.length
        ? footer.quickLinks
        : nav.navigationItems?.length
          ? nav.navigationItems
          : next.footerConfig.quickLinks,
      footerAddressLine: footer.formattedAddress || next.footerConfig.footerAddressLine,
    };
    if (Array.isArray(payload.liveUpdates)) {
      next.liveUpdatesConfig = {
        ...next.liveUpdatesConfig,
        manualItems: payload.liveUpdates.map((item) => ({
          id: toRecordId(item),
          tickerMessage: item.title,
          relatedDestination: item.link || '/news',
          messageCategory: item.category || 'General',
          displayPriority: item.displayOrder || 0,
          showInTicker: item.isHidden !== true,
        })),
      };
    }
  } else if (domain === 'home') {
    const home = payload.home || {};
    if (home.hero) next.heroConfig = { ...next.heroConfig, ...home.hero };
    if (Array.isArray(home.quickNavCards)) {
      next.quickNavCards = home.quickNavCards.map((c) => ({
        ...c,
        showCard: c.showCard !== false && c.isHidden !== true,
      }));
    }
    if (home.aboutPreview) next.aboutPreview = { ...next.aboutPreview, ...home.aboutPreview };
    if (Array.isArray(home.aboutSlides)) next.aboutSlides = home.aboutSlides;
    if (home.aboutWushuPreview) {
      next.aboutWushuPreview = { ...next.aboutWushuPreview, ...home.aboutWushuPreview };
    }
    if (Array.isArray(home.achievementSlides)) next.achievementSlides = home.achievementSlides;
    if (Array.isArray(home.wushuPillars)) next.wushuPillars = home.wushuPillars;
    if (Array.isArray(payload.testimonials)) {
      next.homeTestimonials = payload.testimonials.map((t) => ({
        ...t,
        id: toRecordId(t),
        showTestimonialOnHomepage: t.isHidden !== true,
      }));
    }
    if (Array.isArray(payload.partners)) {
      next.partnersAndSponsors = {
        ...next.partnersAndSponsors,
        sectionHeading: home.partnersHeading || next.partnersAndSponsors.sectionHeading,
        stripImage: home.partnersStripImage || next.partnersAndSponsors.stripImage,
        stripAlt: home.partnersStripAlt || next.partnersAndSponsors.stripAlt,
        items: payload.partners.map((p) => ({
          ...p,
          id: toRecordId(p),
          partnerSponsorName: p.partnerName,
          websiteLink: p.websiteUrl || null,
          showLogo: p.isHidden !== true,
        })),
      };
    }
    if (payload.stats) next.siteStats = payload.stats;
    if (!loadedDomains.has('dojos') && Array.isArray(payload.dojos)) {
      Object.assign(next, normalizeDojoDocs(payload.dojos));
    }
    if (!loadedDomains.has('news') && Array.isArray(payload.news)) {
      next.news = normalizeNewsDocs(payload.news);
    }
    if (!loadedDomains.has('events') && Array.isArray(payload.events)) {
      next.events = normalizeEventDocs(payload.events);
    }
    if (!loadedDomains.has('gallery') && Array.isArray(payload.albums)) {
      next.albums = normalizeAlbumDocs(payload.albums);
    }
  } else if (domain === 'about') {
    const extra = payload.pageHeader?.extra || {};
    if (extra.aboutAssociation) next.aboutAssociation = extra.aboutAssociation;
    if (extra.aboutWushu) next.aboutWushu = extra.aboutWushu;
    if (payload.brochure) next.brochure = { ...next.brochure, ...payload.brochure };
    if (Array.isArray(payload.members)) {
      const idByObjectId = new Map(payload.members.map((m) => [String(m._id), toRecordId(m)]));
      next.members = payload.members.map((m) => ({
        ...m,
        id: toRecordId(m),
        reportsTo: m.reportsTo ? idByObjectId.get(String(m.reportsTo)) || null : null,
        showMemberProfile: m.isHidden !== true,
      }));
    }
  } else if (domain === 'dojos') {
    if (payload.pageHeader?.extra) {
      next.dojosPageConfig = { ...next.dojosPageConfig, ...payload.pageHeader.extra };
    }
    if (Array.isArray(payload.dojos)) {
      Object.assign(next, normalizeDojoDocs(payload.dojos));
      const dojoSeedByObjId = new Map(payload.dojos.map((d) => [String(d._id), toRecordId(d)]));
      if (Array.isArray(payload.dojoGalleryItems)) {
        const visibleDojoIds = new Set(
          payload.dojos.filter((d) => d.isHidden !== true).map((d) => String(d._id)),
        );
        next.dojoGalleryItems = payload.dojoGalleryItems
          .filter((g) => g.isHidden !== true && visibleDojoIds.has(String(g.dojoId)))
          .map((g) => ({
            ...g,
            id: toRecordId(g),
            dojoId: dojoSeedByObjId.get(String(g.dojoId)) || String(g.dojoId),
            mediaType: 'Photograph',
          }));
      }
      if (Array.isArray(payload.dojoTestimonials)) {
        next.dojoTestimonials = payload.dojoTestimonials.map((t) => ({
          ...t,
          id: toRecordId(t),
          dojoId: dojoSeedByObjId.get(String(t.dojoId)) || String(t.dojoId),
          approvedForPublication: t.isHidden !== true,
        }));
      }
    }
    if (payload.stats) next.siteStats = { ...(next.siteStats || {}), ...payload.stats };
  } else if (domain === 'news') {
    if (Array.isArray(payload.news)) next.news = normalizeNewsDocs(payload.news);
    if (Array.isArray(payload.announcements)) {
      next.announcements = payload.announcements.map((a) => ({
        ...a,
        id: toRecordId(a),
        noticeDate: toIsoDay(a.noticeDate),
        displayDate: formatDisplayDate(a.noticeDate),
        publishNotice: a.isHidden !== true,
      }));
    }
  } else if (domain === 'events') {
    if (payload.eventCalendar) {
      next.eventCalendarConfig = { ...next.eventCalendarConfig, ...payload.eventCalendar };
    }
    if (Array.isArray(payload.events)) {
      const eventKeyByObjId = new Map(payload.events.map((e) => [String(e._id), toRecordId(e)]));
      next.events = normalizeEventDocs(payload.events);
      if (Array.isArray(payload.subEvents)) {
        const visibleEventIds = new Set(
          payload.events.filter((e) => e.isHidden !== true).map((e) => String(e._id)),
        );
        next.subEvents = payload.subEvents
          .filter((sub) => sub.isHidden !== true && visibleEventIds.has(String(sub.parentEventId)))
          .map((sub) => ({
            ...sub,
            id: toRecordId(sub),
            parentEventId:
              eventKeyByObjId.get(String(sub.parentEventId)) || String(sub.parentEventId),
            subEventDate: toIsoDay(sub.subEventDate),
            displayDate: formatDisplayDate(sub.subEventDate),
          }));
      }
    }
  } else if (domain === 'achievements') {
    if (payload.medalStatsConfig) {
      next.medalStatsConfig = { ...next.medalStatsConfig, ...payload.medalStatsConfig };
    }
    if (Array.isArray(payload.achievements)) {
      next.achievements = payload.achievements.map((a) => ({
        ...a,
        id: toRecordId(a),
        competitionDate: toIsoDay(a.competitionDate),
        publishRecord: a.isHidden !== true,
        publicVisibility: 'Public',
        consentStatus: a.guardianConsentConfirmed === false ? 'Pending' : 'Approved',
      }));
    }
    if (Array.isArray(payload.recognitions)) {
      next.recognitions = payload.recognitions.map((r) => ({
        ...r,
        id: toRecordId(r),
        publishRecognition: r.isHidden !== true,
      }));
    }
    if (Array.isArray(payload.spotlights)) {
      next.spotlights = payload.spotlights.map((s) => ({
        ...s,
        id: toRecordId(s),
        publishSpotlight: s.isHidden !== true,
        publicVisibility: 'Public',
        consentStatus: s.guardianConsentConfirmed === false ? 'Pending' : 'Approved',
      }));
    }
  } else if (domain === 'gallery') {
    if (Array.isArray(payload.albums)) {
      const albumIdByObjId = new Map(payload.albums.map((a) => [String(a._id), toRecordId(a)]));
      next.albums = normalizeAlbumDocs(payload.albums);
      if (Array.isArray(payload.photos)) {
        const visibleAlbumIds = new Set(
          payload.albums.filter((a) => a.isHidden !== true).map((a) => String(a._id)),
        );
        next.albumMediaItems = payload.photos
          .filter((p) => p.isHidden !== true && visibleAlbumIds.has(String(p.parentAlbumId)))
          .map((p) => ({
            ...p,
            id: toRecordId(p),
            parentAlbumId: albumIdByObjId.get(String(p.parentAlbumId)) || String(p.parentAlbumId),
            mediaType: 'Photograph',
          }));
      }
    }
  } else if (domain === 'contact') {
    const addr = payload.associationAddress || {};
    const loc = payload.location || {};
    const form = payload.sendEnquiryForm || {};
    const opts = payload.contactOptions || {};
    const formOpts = payload.formSettings || {};
    next.addressAndMap = {
      ...next.addressAndMap,
      ...addr,
      ...loc,
      mapDisplayEnabled: opts.showMapEmbed ?? next.addressAndMap.mapDisplayEnabled,
    };
    if (Array.isArray(addr.phoneAndEmailList)) next.phoneAndEmailList = addr.phoneAndEmailList;
    if (Array.isArray(addr.socialMediaLinks)) next.socialMediaLinks = addr.socialMediaLinks;
    next.contactFormConfig = {
      ...next.contactFormConfig,
      ...form,
      formEnabled: formOpts.contactFormEnabled ?? next.contactFormConfig.formEnabled,
      phoneFieldEnabled:
        formOpts.showPhoneFieldInContact ?? next.contactFormConfig.phoneFieldEnabled,
      showPreferredContactMethodField:
        formOpts.showPreferredContactMethod ??
        next.contactFormConfig.showPreferredContactMethodField,
    };
  } else if (domain === 'faqs') {
    if (Array.isArray(payload.faqs)) {
      next.faqs = payload.faqs.map((f) => ({
        ...f,
        id: toRecordId(f),
        publishAnswer: f.isHidden !== true,
      }));
    }
    const formOpts = payload.formSettings || {};
    next.askQuestionFormConfig = {
      ...next.askQuestionFormConfig,
      ...(payload.questionForm || {}),
      formEnabled: formOpts.faqFormEnabled ?? next.askQuestionFormConfig.formEnabled,
      nameFieldEnabled: formOpts.showNameFieldInFaq ?? next.askQuestionFormConfig.nameFieldEnabled,
      emailFieldEnabled:
        formOpts.showEmailFieldInFaq ?? next.askQuestionFormConfig.emailFieldEnabled,
    };
  }

  return next;
}
