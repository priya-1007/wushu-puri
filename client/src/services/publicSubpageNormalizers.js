import { createEmptyPublicState } from './publicEmptyState.js';

export function normalizeSubpageDomain(domain, payload, next, helpers) {
  const {
    formatDisplayDate,
    toIsoDay,
    toRecordId,
    normalizeDojoDocs,
    normalizeNewsDocs,
    normalizeEventDocs,
    normalizeAlbumDocs,
  } = helpers;

  if (domain === 'about') {
    const hdr = payload.pageHeader || {};
    const extra = hdr.extra || {};
    const emptyAssoc = createEmptyPublicState().aboutAssociation;
    const rawAssoc = extra.aboutAssociation || {};
    next.aboutAssociation = {
      ...emptyAssoc,
      ...rawAssoc,
      profileImages: { ...emptyAssoc.profileImages, ...(rawAssoc.profileImages || {}) },
      mission: {
        ...emptyAssoc.mission,
        ...(rawAssoc.mission || {}),
        points: Array.isArray(rawAssoc.mission?.points) ? rawAssoc.mission.points : [],
      },
      vision: {
        ...emptyAssoc.vision,
        ...(rawAssoc.vision || {}),
        points: Array.isArray(rawAssoc.vision?.points) ? rawAssoc.vision.points : [],
      },
      historySection: { ...emptyAssoc.historySection, ...(rawAssoc.historySection || {}) },
      hierarchySection: { ...emptyAssoc.hierarchySection, ...(rawAssoc.hierarchySection || {}) },
      closingBanner: { ...emptyAssoc.closingBanner, ...(rawAssoc.closingBanner || {}) },
      profileStats: Array.isArray(rawAssoc.profileStats) ? rawAssoc.profileStats : [],
      historyMilestones: Array.isArray(rawAssoc.historyMilestones)
        ? rawAssoc.historyMilestones
        : [],
      coreValues: Array.isArray(rawAssoc.coreValues) ? rawAssoc.coreValues : [],
      trainingGalleryStrip: Array.isArray(rawAssoc.trainingGalleryStrip)
        ? rawAssoc.trainingGalleryStrip
        : [],
      pageHeadingPrimary: hdr.headingPrimary || rawAssoc.pageHeadingPrimary || '',
      pageHeadingAccent: hdr.headingAccent || rawAssoc.pageHeadingAccent || '',
      heroSubtitle: hdr.subtitle || rawAssoc.heroSubtitle || '',
      heroImage: hdr.heroImage || rawAssoc.heroImage || '',
      heroImageAlt: hdr.heroImageAlt || rawAssoc.heroImageAlt || '',
    };
    next.aboutWushu = extra.aboutWushu || {};
    next.brochure = payload.brochure ? { ...payload.brochure } : {};
    next.members = Array.isArray(payload.members)
      ? (() => {
          const idByObjectId = new Map(payload.members.map((m) => [String(m._id), toRecordId(m)]));
          return payload.members.map((m) => ({
            ...m,
            id: toRecordId(m),
            reportsTo: m.reportsTo ? idByObjectId.get(String(m.reportsTo)) || null : null,
            showMemberProfile: m.isHidden !== true,
          }));
        })()
      : [];
  } else if (domain === 'dojos') {
    const hdr = payload.pageHeader || {};
    next.dojosPageConfig = {
      ...(hdr.extra || {}),
      ...(hdr.headingPrimary ? { heroHeadingPrimary: hdr.headingPrimary } : {}),
      ...(hdr.headingAccent ? { heroHeadingAccent: hdr.headingAccent } : {}),
      ...(hdr.subtitle ? { heroSubtitle: hdr.subtitle } : {}),
      ...(hdr.heroImage ? { heroImage: hdr.heroImage } : {}),
      ...(hdr.heroImageAlt ? { heroImageAlt: hdr.heroImageAlt } : {}),
    };
    const dojosList = Array.isArray(payload.dojos) ? payload.dojos : [];
    Object.assign(next, normalizeDojoDocs(dojosList));
    const dojoSeedByObjId = new Map(dojosList.map((d) => [String(d._id), toRecordId(d)]));
    const visibleDojoIds = new Set(
      dojosList.filter((d) => d.isHidden !== true).map((d) => String(d._id)),
    );
    next.dojoGalleryItems = Array.isArray(payload.dojoGalleryItems)
      ? payload.dojoGalleryItems
          .filter((g) => g.isHidden !== true && visibleDojoIds.has(String(g.dojoId)))
          .map((g) => ({
            ...g,
            id: toRecordId(g),
            dojoId: dojoSeedByObjId.get(String(g.dojoId)) || String(g.dojoId),
            mediaType: 'Photograph',
          }))
      : [];
    next.dojoTestimonials = Array.isArray(payload.dojoTestimonials)
      ? payload.dojoTestimonials.map((t) => ({
          ...t,
          id: toRecordId(t),
          dojoId: dojoSeedByObjId.get(String(t.dojoId)) || String(t.dojoId),
          approvedForPublication: t.isHidden !== true,
        }))
      : [];
    next.siteStats = payload.stats ? { ...payload.stats } : null;
  } else if (domain === 'news') {
    const hdr = payload.pageHeader || {};
    next.newsHeroConfig = {
      headingPrimary: hdr.headingPrimary || '',
      headingAccent: hdr.headingAccent || '',
      subtitle: hdr.subtitle || '',
      heroImage: hdr.heroImage || '',
      heroImageAlt: hdr.heroImageAlt || '',
    };
    next.news = normalizeNewsDocs(Array.isArray(payload.news) ? payload.news : []);
    next.announcements = Array.isArray(payload.announcements)
      ? payload.announcements.map((a) => ({
          ...a,
          id: toRecordId(a),
          noticeDate: toIsoDay(a.noticeDate),
          displayDate: formatDisplayDate(a.noticeDate),
          publishNotice: a.isHidden !== true,
        }))
      : [];
  } else if (domain === 'events') {
    const hdr = payload.pageHeader || {};
    next.eventsHeroConfig = {
      headingPrimary: hdr.headingPrimary || '',
      headingAccent: hdr.headingAccent || '',
      subtitle: hdr.subtitle || '',
      heroImage: hdr.heroImage || '',
      heroImageAlt: hdr.heroImageAlt || '',
    };
    next.eventCalendarConfig = payload.eventCalendar ? { ...payload.eventCalendar } : {};
    const eventsList = Array.isArray(payload.events) ? payload.events : [];
    const eventKeyByObjId = new Map(eventsList.map((e) => [String(e._id), toRecordId(e)]));
    next.events = normalizeEventDocs(eventsList);
    const visibleEventIds = new Set(
      eventsList.filter((e) => e.isHidden !== true).map((e) => String(e._id)),
    );
    next.subEvents = Array.isArray(payload.subEvents)
      ? payload.subEvents
          .filter((sub) => sub.isHidden !== true && visibleEventIds.has(String(sub.parentEventId)))
          .map((sub) => ({
            ...sub,
            id: toRecordId(sub),
            parentEventId:
              eventKeyByObjId.get(String(sub.parentEventId)) || String(sub.parentEventId),
            subEventDate: toIsoDay(sub.subEventDate),
            displayDate: formatDisplayDate(sub.subEventDate),
          }))
      : [];
  } else if (domain === 'achievements') {
    const hdr = payload.pageHeader || {};
    next.achievementsHeroConfig = {
      headingPrimary: hdr.headingPrimary || '',
      headingAccent: hdr.headingAccent || '',
      subtitle: hdr.subtitle || '',
      heroImage: hdr.heroImage || '',
      heroImageAlt: hdr.heroImageAlt || '',
    };
    next.medalStatsConfig = payload.medalStatsConfig ? { ...payload.medalStatsConfig } : {};
    next.achievements = Array.isArray(payload.achievements)
      ? payload.achievements.map((a) => ({
          ...a,
          id: toRecordId(a),
          competitionDate: toIsoDay(a.competitionDate),
          publishRecord: a.isHidden !== true,
          publicVisibility: 'Public',
          consentStatus: a.guardianConsentConfirmed === false ? 'Pending' : 'Approved',
        }))
      : [];
    next.recognitions = Array.isArray(payload.recognitions)
      ? payload.recognitions.map((r) => ({
          ...r,
          id: toRecordId(r),
          publishRecognition: r.isHidden !== true,
        }))
      : [];
    next.spotlights = Array.isArray(payload.spotlights)
      ? payload.spotlights.map((s) => ({
          ...s,
          id: toRecordId(s),
          publishSpotlight: s.isHidden !== true,
          publicVisibility: 'Public',
          consentStatus: s.guardianConsentConfirmed === false ? 'Pending' : 'Approved',
        }))
      : [];
  } else if (domain === 'gallery') {
    const hdr = payload.pageHeader || {};
    const albumsList = Array.isArray(payload.albums) ? payload.albums : [];
    const albumIdByObjId = new Map(albumsList.map((a) => [String(a._id), toRecordId(a)]));
    next.albums = normalizeAlbumDocs(albumsList);
    const visibleAlbumIds = new Set(
      albumsList.filter((a) => a.isHidden !== true).map((a) => String(a._id)),
    );
    next.albumMediaItems = Array.isArray(payload.photos)
      ? payload.photos
          .filter((p) => p.isHidden !== true && visibleAlbumIds.has(String(p.parentAlbumId)))
          .map((p) => ({
            ...p,
            id: toRecordId(p),
            parentAlbumId: albumIdByObjId.get(String(p.parentAlbumId)) || String(p.parentAlbumId),
            mediaType: 'Photograph',
          }))
      : [];
    const slideSources =
      next.albumMediaItems.length > 0
        ? next.albumMediaItems.map((m) => ({
            src: m.photographFile,
            alt: m.alternativeText || m.mediaTitle || 'Gallery highlight',
          }))
        : next.albums
            .filter((a) => a.isHidden !== true && a.coverImage)
            .map((a) => ({ src: a.coverImage, alt: a.albumTitle || 'Gallery album' }));
    next.galleryHeroConfig = {
      headingPrimary: hdr.headingPrimary || '',
      headingAccent: hdr.headingAccent || '',
      subtitle: hdr.subtitle || '',
      backgroundImage: hdr.heroImage || '',
      backgroundAlt: hdr.heroImageAlt || '',
      sliderOne: Array.isArray(hdr.extra?.sliderOne)
        ? hdr.extra.sliderOne
        : slideSources.slice(0, 3),
      sliderTwo: Array.isArray(hdr.extra?.sliderTwo)
        ? hdr.extra.sliderTwo
        : slideSources.slice(3, 6).length > 0
          ? slideSources.slice(3, 6)
          : slideSources.slice(0, 3),
    };
  } else if (domain === 'contact') {
    const hdr = payload.pageHeader || {};
    const addr = payload.associationAddress || {};
    const loc = payload.location || {};
    const form = payload.sendEnquiryForm || {};
    const opts = payload.contactOptions || {};
    const formOpts = payload.formSettings || {};
    next.contactInfo = {
      ...(hdr.extra || {}),
      headingPrimary: hdr.headingPrimary || '',
      headingAccent: hdr.headingAccent || '',
      contactIntroduction: hdr.subtitle || '',
      heroBackgroundImage: hdr.heroImage || '',
      heroBackgroundAlt: hdr.heroImageAlt || '',
      contactSectionHeading: hdr.extra?.contactSectionHeading || 'Association Contact Details',
      officeAssociationDisplayName: addr.officeAssociationDisplayName || '',
      officeHours: addr.officeHours || '',
    };
    next.addressAndMap = {
      ...addr,
      ...loc,
      mapDisplayEnabled: Boolean(opts.showMapEmbed),
    };
    next.phoneAndEmailList = Array.isArray(addr.phoneAndEmailList) ? addr.phoneAndEmailList : [];
    next.socialMediaLinks = Array.isArray(addr.socialMediaLinks) ? addr.socialMediaLinks : [];
    next.contactFormConfig = {
      ...form,
      enquiryTopicOptions: Array.isArray(form.enquiryTopicOptions) ? form.enquiryTopicOptions : [],
      preferredContactMethodOptions: Array.isArray(form.preferredContactMethodOptions)
        ? form.preferredContactMethodOptions
        : [],
      formEnabled: formOpts.contactFormEnabled ?? true,
      phoneFieldEnabled: formOpts.showPhoneFieldInContact ?? true,
      showPreferredContactMethodField: formOpts.showPreferredContactMethod ?? true,
    };
  } else if (domain === 'faqs') {
    const hdr = payload.pageHeader || {};
    next.faqHeroConfig = {
      headingPrimary: hdr.headingPrimary || '',
      headingAccent: hdr.headingAccent || '',
      eyebrow: hdr.eyebrow || '',
      subtitle: hdr.subtitle || '',
      backgroundImage: hdr.heroImage || '',
      backgroundAlt: hdr.heroImageAlt || '',
    };
    next.faqs = Array.isArray(payload.faqs)
      ? payload.faqs.map((f) => ({
          ...f,
          id: toRecordId(f),
          publishAnswer: f.isHidden !== true,
        }))
      : [];
    const formOpts = payload.formSettings || {};
    next.askQuestionFormConfig = {
      ...(payload.questionForm || {}),
      questionCategoryOptions: Array.isArray(payload.questionForm?.questionCategoryOptions)
        ? payload.questionForm.questionCategoryOptions
        : [],
      formEnabled: formOpts.faqFormEnabled ?? true,
      nameFieldEnabled: formOpts.showNameFieldInFaq ?? true,
      emailFieldEnabled: formOpts.showEmailFieldInFaq ?? true,
    };
  }

  return next;
}
