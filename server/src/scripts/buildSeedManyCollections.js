import { ACHIEVEMENT_RECORDS } from '../../../client/src/data/achievementsData.js';
import { ASSOCIATION_MEMBERS } from '../../../client/src/data/associationMembersData.js';
import {
  DOJO_COACHES,
  DOJO_GALLERY_ITEMS,
  DOJO_TESTIMONIALS,
} from '../../../client/src/data/dojoCoachesAndMediaData.js';
import { DOJO_RECORDS } from '../../../client/src/data/dojosData.js';
import { EVENT_RECORDS } from '../../../client/src/data/eventsData.js';
import { FAQ_ITEMS } from '../../../client/src/data/faqsData.js';
import { ALBUM_MEDIA_ITEMS, GALLERY_ALBUMS } from '../../../client/src/data/galleryData.js';
import {
  HOME_TESTIMONIALS,
  LIVE_UPDATES_CONFIG,
  PARTNERS_AND_SPONSORS,
} from '../../../client/src/data/homeData.js';
import { ANNOUNCEMENTS_NOTICES, NEWS_ARTICLES } from '../../../client/src/data/newsData.js';
import {
  ASSOCIATION_RECOGNITIONS,
  ATHLETE_SPOTLIGHTS,
} from '../../../client/src/data/recognitionsAndSpotlightsData.js';
import { SUB_EVENTS } from '../../../client/src/data/subEventsData.js';

const toIsoDate = (raw, fallback = '2026-01-15T00:00:00Z') => {
  if (!raw) return new Date(fallback);
  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime()) ? new Date(fallback) : parsed;
};

const toNullableDate = (raw) => {
  if (!raw) return null;
  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

const normalizePhotoList = (items = [], fallbackAlt = 'Association photograph') =>
  items
    .map((entry) =>
      typeof entry === 'string'
        ? { url: entry, alt: fallbackAlt }
        : { url: entry?.src || entry?.url || '', alt: entry?.alt || fallbackAlt },
    )
    .filter((entry) => entry.url);

const mapAlbumCategory = (rawCategory) => {
  if (rawCategory === 'Training Sessions') return 'Training Camps';
  if (rawCategory === 'Events') return 'Community & Demonstrations';
  if (rawCategory === 'Association Gatherings') return 'Grading & Seminars';
  return 'Championships';
};

const mapEventStatus = (event) => {
  if (event.eventStatus === 'Cancelled') return 'Cancelled';
  if (event.timeframe === 'past') return 'Completed';
  return 'Upcoming';
};

/**
 * Builds all 17 Many-type CMS collections from clean Phase 1 datasets without video records.
 */
export function buildSeedManyCollections() {
  const coachesByDojo = new Map();
  for (const coach of DOJO_COACHES) {
    if (!coachesByDojo.has(coach.trainingCentreId)) {
      coachesByDojo.set(coach.trainingCentreId, []);
    }
    coachesByDojo.get(coach.trainingCentreId).push({
      coachName: coach.coachName,
      coachRole: coach.coachRole,
      disciplinesCoached: coach.disciplinesCoached || [],
      coachingQualification: coach.coachingQualification || '',
      coachingExperienceYears: coach.coachingExperienceYears || 0,
      shortProfile: coach.shortProfile || '',
      coachPhotograph: coach.coachPhotograph || '',
      coachPhotographAlt: coach.coachName,
      contactPhone: coach.contactPhone || '',
      contactEmail: coach.contactEmail || '',
      showContactPhonePublicly: Boolean(coach.showContactPhonePublicly),
      showContactEmailPublicly: Boolean(coach.showContactEmailPublicly),
    });
  }

  return {
    liveUpdates: LIVE_UPDATES_CONFIG.manualItems.map((item) => ({
      seedKey: item.id,
      title: item.tickerMessage,
      category: item.messageCategory || 'General',
      link: item.relatedDestination || '',
      displayOrder: item.displayPriority || 0,
      isHidden: item.showInTicker === false,
    })),
    testimonials: HOME_TESTIMONIALS.map((item) => ({
      seedKey: item.id,
      personDisplayName: item.personDisplayName,
      roleLabel: item.roleLabel,
      contextLine: item.contextLine || '',
      tag: item.tag || '',
      tagVariant: item.tagVariant || '',
      testimonialText: item.testimonialText,
      profilePhotograph: item.profilePhotograph || '',
      profilePhotographAlt: item.personDisplayName,
      darkCard: Boolean(item.darkCard),
      displayOrder: item.displayOrder || 0,
      isHidden: item.showTestimonialOnHomepage === false,
    })),
    partners: PARTNERS_AND_SPONSORS.items.map((item, idx) => {
      const partnerName = item.partnerSponsorName || item.partnerName || item.name;
      return {
        seedKey: item.id || `partner-${idx + 1}`,
        partnerName,
        partnerType: item.partnerType || 'Sponsor',
        logoImage: item.logoImage || item.logo || '',
        logoAlt: item.logoAlt || partnerName,
        websiteUrl: item.websiteLink || item.websiteUrl || '',
        shortNote: item.shortNote || '',
        displayOrder: item.displayOrder || idx + 1,
        isHidden: item.showLogo === false,
      };
    }),
    members: ASSOCIATION_MEMBERS.map((item) => ({
      seedKey: item.id,
      memberDisplayName: item.memberDisplayName,
      designation: item.designation,
      subtitle: item.subtitle || '',
      shortProfile: item.shortProfile || '',
      memberPhotograph: item.memberPhotograph,
      memberPhotographAlt: item.memberDisplayName,
      zone: item.zone || '',
      tenure: item.tenure || '',
      credentials: item.credentials || [],
      contact: item.contact || '',
      showContactPublicly: Boolean(item.contact),
      reportsToSeedKey: item.reportsTo || null,
      externalReportingNote: item.externalReportingNote || '',
      displayOrder: item.displayOrder || 0,
      isHidden: item.showMemberProfile === false,
    })),
    dojos: DOJO_RECORDS.map((item) => ({
      seedKey: item.id,
      slug: item.slug,
      centreName: item.centreName,
      shortOverview: item.shortOverview,
      detailedOverview: item.detailedOverview || '',
      address: item.address,
      fullAddress: item.fullAddress || '',
      locationLocality: item.locationLocality,
      searchKeywords: item.searchKeywords || [],
      cardPhotograph: item.cardPhotograph,
      cardAlt: item.cardAlt || item.centreName,
      contactPhone: item.contactPhone || '',
      contactEmail: item.contactEmail || '',
      mapLocationLink: item.mapLocationLink || '',
      disciplinesOffered: item.disciplinesOffered || [],
      disciplinesBadge: item.disciplinesBadge || '',
      focusBadge: item.focusBadge || '',
      trainingDays: item.trainingDays || '',
      trainingTimings: item.trainingTimings || '',
      batches: item.batches || [],
      facilities: item.facilities || [],
      coaches: coachesByDojo.get(item.id) || [],
      mapMarkerLabel: item.mapMarkerLabel || '',
      mapRegionTag: item.mapRegionTag || '',
      mapCoords: item.mapCoords || null,
      displayOrder: item.displayOrder || 0,
      isHidden: item.publishListing === false,
    })),
    dojoGalleryItems: DOJO_GALLERY_ITEMS.filter((item) => item.mediaType !== 'Video').map(
      (item) => ({
        seedKey: item.id,
        dojoSeedKey: item.dojoId,
        galleryItemTitle: item.galleryItemTitle,
        mediaThumbnail: item.mediaThumbnail,
        mediaAlt: item.galleryItemTitle,
        displayOrder: item.displayOrder || 0,
        isHidden: false,
      }),
    ),
    dojoTestimonials: DOJO_TESTIMONIALS.map((item, idx) => ({
      seedKey: item.id,
      dojoSeedKey: item.dojoId,
      personDisplayName: item.personDisplayName,
      role: item.role,
      contextLine: item.contextLine || '',
      testimonialText: item.testimonialText,
      displayOrder: idx + 1,
      isHidden: item.approvedForPublication === false,
    })),
    events: EVENT_RECORDS.map((item) => {
      const start = toIsoDate(item.startDate);
      const rawEnd = toIsoDate(item.endDate, start.toISOString());
      return {
        seedKey: item.id,
        slug: item.id,
        eventName: item.eventName,
        shortSummary: item.shortSummary,
        fullEventDescription: item.fullEventDescription || '',
        startDate: start,
        endDate: rawEnd >= start ? rawEnd : start,
        startTime: item.startTime || '',
        endTime: item.endTime || '',
        venueName: item.venueName,
        venueAddress: item.venueAddress || '',
        mapLink: item.mapLink || '',
        eventLevel: item.eventLevel || 'District',
        eventType: item.eventType || 'Championship',
        registrationInformation: item.registrationInformation || '',
        registrationLink: item.registrationLink || '',
        poster: item.poster || '',
        posterAlt: item.eventName,
        relatedPhotographs: normalizePhotoList(item.relatedPhotographs, item.eventName),
        eventStatus: mapEventStatus(item),
        details: item.details || [],
        isHidden: false,
      };
    }),
    subEvents: SUB_EVENTS.map((item) => ({
      seedKey: item.id,
      parentEventSeedKey: item.parentEventId,
      subEventName: item.subEventName,
      subEventDescription: item.subEventDescription || '',
      subEventDate: toIsoDate(item.subEventDate),
      startTime: item.startTime || '',
      endTime: item.endTime || '',
      venueArea: item.venueArea || '',
      participationInformation: item.participationInformation || '',
      displayOrder: item.displayOrder || 0,
      isHidden: false,
    })),
    achievements: ACHIEVEMENT_RECORDS.map((item) => ({
      seedKey: item.id,
      tournamentKey: item.tournamentKey || '',
      achievementTitle: item.achievementTitle,
      athleteDisplayName: item.athleteDisplayName,
      competitionName: item.competitionName,
      achievementCategory: item.achievementCategory,
      ageCategory: item.ageCategory,
      medalType: item.medalType || 'Gold',
      disciplineType: item.disciplineType || 'Other',
      disciplineEvent: item.disciplineEvent,
      competitionDate: toIsoDate(item.competitionDate),
      competitionLocation: item.competitionLocation || '',
      achievementPhotograph: item.achievementPhotograph,
      achievementPhotographAlt: item.achievementTitle,
      supportingPhotographs: normalizePhotoList(item.supportingPhotographs, item.achievementTitle),
      certificateResultLink: item.certificateResultLink || '',
      shortAchievementSummary: item.shortAchievementSummary,
      detailedAchievementDescription: item.detailedAchievementDescription || '',
      relatedEventSeedKey: item.relatedEventId || null,
      isMinor: String(item.ageCategory || '')
        .toLowerCase()
        .includes('junior'),
      guardianConsentConfirmed: item.consentStatus === 'Approved',
      isHidden: item.publishRecord === false,
    })),
    recognitions: ASSOCIATION_RECOGNITIONS.map((item) => ({
      seedKey: item.id,
      recognitionAffiliationName: item.recognitionAffiliationName,
      issuingOrganisation: item.issuingOrganisation,
      recognitionType: item.recognitionType || 'Affiliation',
      eyebrow: item.eyebrow || '',
      modalTitle: item.modalTitle || '',
      description: item.description,
      effectiveDate: toNullableDate(item.effectiveDate),
      expiryDate: toNullableDate(item.expiryDate),
      evidenceCertificateImage: item.evidenceCertificateImage || '',
      evidenceCertificateAlt: item.recognitionAffiliationName,
      officialReferenceLink: item.officialReferenceLink || '',
      certificateItems: item.certificateItems || [],
      icon: item.icon || 'verified',
      iconColor: item.iconColor || 'text-primary',
      darkCard: Boolean(item.darkCard),
      displayOrder: item.displayOrder || 0,
      isHidden: item.publishRecognition === false,
    })),
    spotlights: ATHLETE_SPOTLIGHTS.map((item) => ({
      seedKey: item.id,
      spotlightDisplayName: item.spotlightDisplayName,
      spotlightCategoryLevel: item.spotlightCategoryLevel,
      disciplineEvent: item.disciplineEvent,
      profilePhotograph: item.profilePhotograph,
      profilePhotographAlt: item.spotlightDisplayName,
      shortProfileSummary: item.shortProfileSummary,
      achievementHighlightBadge: item.achievementHighlightBadge || '',
      dojoSquadLocality: item.dojoSquadLocality || '',
      isMinor: String(item.spotlightCategoryLevel || '')
        .toLowerCase()
        .includes('junior'),
      guardianConsentConfirmed: item.consentStatus === 'Approved',
      darkCard: Boolean(item.darkCard),
      displayOrder: item.displayOrder || 0,
      isHidden: item.publishSpotlight === false,
    })),
    news: NEWS_ARTICLES.map((item) => ({
      seedKey: item.id,
      slug: item.id,
      headline: item.headline,
      summary: item.summary,
      fullArticleContent: Array.isArray(item.fullArticleContent)
        ? item.fullArticleContent
        : [item.fullArticleContent || item.summary],
      highlights: item.highlights || [],
      mainPhotograph: item.mainPhotograph,
      mainPhotoAlt: item.mainPhotoAlt || item.headline,
      additionalPhotographs: normalizePhotoList(item.additionalPhotographs, item.headline),
      publicationDate: toIsoDate(item.publicationDate),
      newsCategory: item.newsCategory || 'Championship',
      filterGroup: item.filterGroup || 'Championship',
      relevantLink: item.relevantLink || '',
      authorSourceCredit: item.authorSourceCredit || '',
      featuredArticle: Boolean(item.featuredArticle),
      isHidden: item.publishArticle === false,
    })),
    announcements: ANNOUNCEMENTS_NOTICES.map((item) => ({
      seedKey: item.id,
      noticeTitle: item.noticeTitle,
      noticeSummary: item.noticeSummary,
      noticeContent: item.noticeContent || '',
      noticeDate: toIsoDate(item.noticeDate),
      noticeCategory: item.noticeCategory || 'Circular',
      attachmentPoster: item.attachmentPoster || '',
      attachmentPosterAlt: item.noticeTitle,
      relatedDocumentLink: item.relatedDocumentLink || '',
      expiryDisplayUntilDate: toNullableDate(item.expiryDisplayUntilDate),
      pinToTop: Boolean(item.pinToTop),
      isHidden: item.publishNotice === false,
    })),
    albums: GALLERY_ALBUMS.map((item) => ({
      seedKey: item.id,
      slug: item.id,
      albumTitle: item.albumTitle,
      albumDescription: item.albumDescription || '',
      albumCategory: mapAlbumCategory(item.albumCategory),
      coverImage: item.coverImage,
      coverAlt: item.albumTitle,
      albumDate: toIsoDate(item.albumDate),
      relatedEventSeedKey: item.relatedEventId || null,
      displayOrder: item.displayOrder || 0,
      isHidden: item.publishAlbum === false,
    })),
    galleryPhotos: ALBUM_MEDIA_ITEMS.filter((item) => item.mediaType !== 'Video').map((item) => ({
      seedKey: item.id,
      parentAlbumSeedKey: item.parentAlbumId,
      mediaTitle: item.mediaTitle,
      photographFile: item.photographFile,
      caption: item.caption || '',
      alternativeText: item.alternativeText || item.mediaTitle,
      mediaCredit: item.mediaCredit || '',
      displayOrder: item.displayOrder || 0,
      isHidden: false,
    })),
    faqs: FAQ_ITEMS.map((item) => ({
      seedKey: item.id,
      faqCategory: item.faqCategory,
      question: item.question,
      answer: item.answer,
      displayOrder: item.displayOrder || 0,
      isHidden: item.publishAnswer === false,
    })),
  };
}
