import {
  ABOUT_ASSOCIATION_DATA,
  ABOUT_WUSHU_DATA,
  ASSOCIATION_BROCHURE_DATA,
} from '../../../client/src/data/aboutData.js';
import {
  ACHIEVEMENT_RECORDS,
  ACHIEVEMENTS_HERO_CONFIG,
  MEDAL_STATISTICS_CONFIG,
} from '../../../client/src/data/achievementsData.js';
import { ASSOCIATION_MEMBERS } from '../../../client/src/data/associationMembersData.js';
import {
  ADDRESS_AND_MAP,
  ASSOCIATION_CONTACT_INFO,
  CONTACT_FORM_CONFIG,
  PHONE_AND_EMAIL_LIST,
  SOCIAL_MEDIA_LINKS,
} from '../../../client/src/data/contactData.js';
import {
  DOJO_COACHES,
  DOJO_GALLERY_ITEMS,
  DOJO_TESTIMONIALS,
} from '../../../client/src/data/dojoCoachesAndMediaData.js';
import { DOJO_RECORDS, DOJOS_PAGE_CONFIG } from '../../../client/src/data/dojosData.js';
import {
  EVENT_CALENDAR_CONFIG,
  EVENT_RECORDS,
  EVENTS_HERO_CONFIG,
} from '../../../client/src/data/eventsData.js';
import {
  ASK_QUESTION_FORM_CONFIG,
  FAQ_ITEMS,
  FAQS_HERO_CONFIG,
} from '../../../client/src/data/faqsData.js';
import {
  ALBUM_MEDIA_ITEMS,
  GALLERY_ALBUMS,
  GALLERY_HERO_CONFIG,
} from '../../../client/src/data/galleryData.js';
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
} from '../../../client/src/data/homeData.js';
import {
  ANNOUNCEMENTS_NOTICES,
  NEWS_ARTICLES,
  NEWS_HERO_CONFIG,
} from '../../../client/src/data/newsData.js';
import {
  ASSOCIATION_RECOGNITIONS,
  ATHLETE_SPOTLIGHTS,
  RECOGNITIONS_SECTION_CONFIG,
  SPOTLIGHTS_SECTION_CONFIG,
} from '../../../client/src/data/recognitionsAndSpotlightsData.js';
import { FOOTER_CONFIG, NAVBAR_CONFIG } from '../../../client/src/data/siteConfigData.js';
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
 * Builds deduplicated, CMS-compliant seed datasets from the Phase 1 client/src/data modules.
 */
export function buildSeedDatasets() {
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
    settings: {
      settingsKey: 'default',
      homepageSections: [
        { sectionKey: 'hero', label: 'Hero Banner', isVisible: true, order: 1, previewLimit: 1 },
        {
          sectionKey: 'quick_nav',
          label: 'Quick Navigation',
          isVisible: true,
          order: 2,
          previewLimit: 3,
        },
        {
          sectionKey: 'live_updates',
          label: 'Live Updates',
          isVisible: true,
          order: 3,
          previewLimit: 5,
        },
        {
          sectionKey: 'about_preview',
          label: 'About Preview',
          isVisible: true,
          order: 4,
          previewLimit: 1,
        },
        {
          sectionKey: 'about_wushu',
          label: 'About Wushu',
          isVisible: true,
          order: 5,
          previewLimit: 2,
        },
        {
          sectionKey: 'news_events',
          label: 'News & Events',
          isVisible: true,
          order: 6,
          previewLimit: 3,
        },
        {
          sectionKey: 'dojos',
          label: 'Featured Dojos',
          isVisible: true,
          order: 7,
          previewLimit: 4,
        },
        {
          sectionKey: 'achievements',
          label: 'Achievements',
          isVisible: true,
          order: 8,
          previewLimit: 4,
        },
        {
          sectionKey: 'brochure',
          label: 'Association Brochure',
          isVisible: true,
          order: 9,
          previewLimit: 1,
        },
        {
          sectionKey: 'gallery',
          label: 'Gallery Preview',
          isVisible: true,
          order: 10,
          previewLimit: 3,
        },
        {
          sectionKey: 'testimonials',
          label: 'Testimonials',
          isVisible: true,
          order: 11,
          previewLimit: 6,
        },
        {
          sectionKey: 'partners',
          label: 'Partners & Sponsors',
          isVisible: true,
          order: 12,
          previewLimit: 8,
        },
        { sectionKey: 'faqs', label: 'FAQs Preview', isVisible: true, order: 13, previewLimit: 4 },
      ],
      contactOptions: {
        showPhoneChannel: true,
        showEmailChannel: true,
        showSocialLinks: true,
        showMapEmbed: Boolean(ADDRESS_AND_MAP.mapDisplayEnabled),
      },
      formSettings: {
        contactFormEnabled: Boolean(CONTACT_FORM_CONFIG.formEnabled),
        showPhoneFieldInContact: Boolean(CONTACT_FORM_CONFIG.phoneFieldEnabled),
        showPreferredContactMethod: Boolean(CONTACT_FORM_CONFIG.showPreferredContactMethodField),
        faqFormEnabled: Boolean(ASK_QUESTION_FORM_CONFIG.formEnabled),
        showNameFieldInFaq: Boolean(ASK_QUESTION_FORM_CONFIG.nameFieldEnabled),
        showEmailFieldInFaq: Boolean(ASK_QUESTION_FORM_CONFIG.emailFieldEnabled),
      },
      pageHeaders: [
        {
          pageKey: 'about',
          headingPrimary: ABOUT_ASSOCIATION_DATA.pageHeadingPrimary,
          headingAccent: ABOUT_ASSOCIATION_DATA.pageHeadingAccent,
          subtitle: ABOUT_ASSOCIATION_DATA.heroSubtitle,
          heroImage: ABOUT_ASSOCIATION_DATA.heroImage,
          heroImageAlt: ABOUT_ASSOCIATION_DATA.heroImageAlt,
          extra: { aboutAssociation: ABOUT_ASSOCIATION_DATA, aboutWushu: ABOUT_WUSHU_DATA },
        },
        {
          pageKey: 'news',
          headingPrimary: NEWS_HERO_CONFIG.headingPrimary,
          headingAccent: NEWS_HERO_CONFIG.headingAccent,
          subtitle: NEWS_HERO_CONFIG.subtitle,
          heroImage: NEWS_HERO_CONFIG.heroImage,
          heroImageAlt: NEWS_HERO_CONFIG.heroImageAlt,
        },
        {
          pageKey: 'events',
          headingPrimary: EVENTS_HERO_CONFIG.headingPrimary,
          headingAccent: EVENTS_HERO_CONFIG.headingAccent,
          subtitle: EVENTS_HERO_CONFIG.subtitle,
          heroImage: EVENTS_HERO_CONFIG.heroImage,
          heroImageAlt: EVENTS_HERO_CONFIG.heroImageAlt,
        },
        {
          pageKey: 'achievements',
          headingPrimary: ACHIEVEMENTS_HERO_CONFIG.headingPrimary,
          headingAccent: ACHIEVEMENTS_HERO_CONFIG.headingAccent,
          subtitle: ACHIEVEMENTS_HERO_CONFIG.subtitle,
          heroImage: ACHIEVEMENTS_HERO_CONFIG.heroImage,
          heroImageAlt: ACHIEVEMENTS_HERO_CONFIG.heroImageAlt,
        },
        {
          pageKey: 'dojos',
          headingPrimary: DOJOS_PAGE_CONFIG.heroHeadingPrimary,
          headingAccent: DOJOS_PAGE_CONFIG.heroHeadingAccent,
          subtitle: DOJOS_PAGE_CONFIG.heroSubtitle,
          heroImage: DOJOS_PAGE_CONFIG.heroImage,
          heroImageAlt: DOJOS_PAGE_CONFIG.heroImageAlt,
          extra: DOJOS_PAGE_CONFIG,
        },
        {
          pageKey: 'gallery',
          headingPrimary: GALLERY_HERO_CONFIG.headingPrimary,
          headingAccent: GALLERY_HERO_CONFIG.headingAccent,
          subtitle: GALLERY_HERO_CONFIG.subtitle,
          heroImage: GALLERY_HERO_CONFIG.backgroundImage,
          heroImageAlt: GALLERY_HERO_CONFIG.backgroundAlt,
        },
        {
          pageKey: 'faqs',
          headingPrimary: FAQS_HERO_CONFIG.headingPrimary,
          headingAccent: FAQS_HERO_CONFIG.headingAccent,
          eyebrow: FAQS_HERO_CONFIG.eyebrow,
          subtitle: FAQS_HERO_CONFIG.subtitle,
          heroImage: FAQS_HERO_CONFIG.backgroundImage,
          heroImageAlt: FAQS_HERO_CONFIG.backgroundAlt,
        },
        {
          pageKey: 'contact',
          headingPrimary: ASSOCIATION_CONTACT_INFO.headingPrimary,
          headingAccent: ASSOCIATION_CONTACT_INFO.headingAccent,
          subtitle: ASSOCIATION_CONTACT_INFO.contactIntroduction,
          heroImage: ASSOCIATION_CONTACT_INFO.heroBackgroundImage,
          heroImageAlt: ASSOCIATION_CONTACT_INFO.heroBackgroundAlt,
        },
        {
          pageKey: 'recognitions',
          headingPrimary: RECOGNITIONS_SECTION_CONFIG.heading,
          subtitle: RECOGNITIONS_SECTION_CONFIG.description,
          heroImage: RECOGNITIONS_SECTION_CONFIG.overviewImage,
          heroImageAlt: RECOGNITIONS_SECTION_CONFIG.overviewAlt,
          extra: { spotlightsSection: SPOTLIGHTS_SECTION_CONFIG },
        },
      ],
    },
    oneSections: [
      {
        sectionKey: 'home',
        content: {
          hero: HERO_CONFIG,
          quickNavCards: QUICK_NAV_CARDS.map(({ showCard, ...card }) => {
            void showCard;
            return card;
          }),
          aboutPreview: ABOUT_PREVIEW_CONFIG,
          aboutSlides: ABOUT_SLIDES,
          aboutWushuPreview: ABOUT_WUSHU_PREVIEW_CONFIG,
          achievementSlides: ACHIEVEMENT_SLIDES,
          wushuPillars: WUSHU_PILLARS,
          achievementsPreview: ACHIEVEMENTS_PREVIEW_CONFIG,
          galleryPreview: GALLERY_PREVIEW_CONFIG,
          newsEventsPreview: NEWS_EVENTS_PREVIEW_CONFIG,
          testimonialsHeading: TESTIMONIALS_SECTION_CONFIG,
          partnersHeading: PARTNERS_AND_SPONSORS.sectionHeading,
          partnersStripImage: PARTNERS_AND_SPONSORS.stripImage,
          partnersStripAlt: PARTNERS_AND_SPONSORS.stripAlt,
        },
      },
      { sectionKey: 'brochure', content: ASSOCIATION_BROCHURE_DATA },
      { sectionKey: 'achievement_medal_stats', content: MEDAL_STATISTICS_CONFIG },
      {
        sectionKey: 'event_calendar',
        content: {
          calendarHeading: EVENT_CALENDAR_CONFIG.calendarHeading,
          calendarIntroduction: EVENT_CALENDAR_CONFIG.calendarIntroduction,
          defaultEventFilter: EVENT_CALENDAR_CONFIG.defaultEventFilter,
          enabledViews: ['month', 'list'],
          emptyStateMessage: EVENT_CALENDAR_CONFIG.emptyStateMessage,
          weekdays: EVENT_CALENDAR_CONFIG.weekdays,
        },
      },
      {
        sectionKey: 'association_address',
        content: {
          officeAssociationDisplayName: ASSOCIATION_CONTACT_INFO.officeAssociationDisplayName,
          officeHours: ASSOCIATION_CONTACT_INFO.officeHours,
          addressLine: ADDRESS_AND_MAP.addressLine,
          locality: ADDRESS_AND_MAP.locality,
          district: ADDRESS_AND_MAP.district,
          state: ADDRESS_AND_MAP.state,
          postalCode: ADDRESS_AND_MAP.postalCode,
          formattedAddress: ADDRESS_AND_MAP.formattedAddress,
          phoneAndEmailList: PHONE_AND_EMAIL_LIST,
          socialMediaLinks: SOCIAL_MEDIA_LINKS,
        },
      },
      {
        sectionKey: 'location',
        content: {
          coordinatesLabel: ADDRESS_AND_MAP.coordinatesLabel,
          description: ADDRESS_AND_MAP.description,
          mapEmbedLink: ADDRESS_AND_MAP.mapEmbedLink,
        },
      },
      {
        sectionKey: 'send_enquiry',
        content: {
          eyebrow: CONTACT_FORM_CONFIG.eyebrow,
          formHeading: CONTACT_FORM_CONFIG.formHeading,
          introductoryInstruction: CONTACT_FORM_CONFIG.introductoryInstruction,
          enquiryTopicOptions: CONTACT_FORM_CONFIG.enquiryTopicOptions,
          enquiryEmailRecipient: CONTACT_FORM_CONFIG.enquiryEmailRecipient,
          confirmationMessage: CONTACT_FORM_CONFIG.confirmationMessage,
          privacyConsentWording: CONTACT_FORM_CONFIG.privacyConsentWording,
          preferredContactMethodOptions: CONTACT_FORM_CONFIG.preferredContactMethodOptions,
        },
      },
      {
        sectionKey: 'question_form',
        content: {
          eyebrow: ASK_QUESTION_FORM_CONFIG.eyebrow,
          formHeading: ASK_QUESTION_FORM_CONFIG.formHeading,
          formInstruction: ASK_QUESTION_FORM_CONFIG.formInstruction,
          questionCategoryOptions: ASK_QUESTION_FORM_CONFIG.questionCategoryOptions,
          confirmationMessage: ASK_QUESTION_FORM_CONFIG.confirmationMessage,
        },
      },
      {
        sectionKey: 'navbar',
        content: {
          associationLocationSubtext: NAVBAR_CONFIG.associationLocationSubtext,
          navbarAnnouncementLabel: NAVBAR_CONFIG.navbarAnnouncementLabel,
          headerMessage: NAVBAR_CONFIG.headerMessage,
          joinUsButtonLabel: NAVBAR_CONFIG.joinUsButtonLabel,
          joinUsButtonDestination: NAVBAR_CONFIG.joinUsButtonDestination,
          navigationItems: NAVBAR_CONFIG.navigationItems,
        },
      },
      {
        sectionKey: 'navbar_logo',
        content: {
          imageUrl: NAVBAR_CONFIG.associationLogo,
          imageAlt: NAVBAR_CONFIG.associationLogoAlt,
          organizationName: NAVBAR_CONFIG.associationNameInNavbar,
        },
      },
      {
        sectionKey: 'footer',
        content: {
          footerAssociationSummary: FOOTER_CONFIG.footerAssociationSummary,
          footerLinkGroupHeading: FOOTER_CONFIG.footerLinkGroupHeading,
          copyrightLegalWording: FOOTER_CONFIG.copyrightLegalWording,
          affiliationNote: FOOTER_CONFIG.affiliationNote,
        },
      },
    ],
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
    partners: PARTNERS_AND_SPONSORS.items.map((item, idx) => ({
      seedKey: item.id || `partner-${idx + 1}`,
      partnerName: item.partnerName || item.name,
      partnerType: item.partnerType || 'Sponsor',
      logoImage: item.logoImage || item.logo,
      logoAlt: item.logoAlt || item.partnerName || item.name,
      websiteUrl: item.websiteUrl || '',
      shortNote: item.shortNote || '',
      displayOrder: idx + 1,
      isHidden: false,
    })),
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
      guardianConsentConfirmed: item.consentStatus !== 'Pending',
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
      guardianConsentConfirmed: item.consentStatus !== 'Pending',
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
