import {
  ABOUT_ASSOCIATION_DATA,
  ABOUT_WUSHU_DATA,
  ASSOCIATION_BROCHURE_DATA,
} from '../../../client/src/data/aboutData.js';
import {
  ACHIEVEMENTS_HERO_CONFIG,
  MEDAL_STATISTICS_CONFIG,
} from '../../../client/src/data/achievementsData.js';
import {
  ADDRESS_AND_MAP,
  ASSOCIATION_CONTACT_INFO,
  CONTACT_FORM_CONFIG,
  PHONE_AND_EMAIL_LIST,
  SOCIAL_MEDIA_LINKS,
} from '../../../client/src/data/contactData.js';
import { DOJOS_PAGE_CONFIG } from '../../../client/src/data/dojosData.js';
import { EVENT_CALENDAR_CONFIG, EVENTS_HERO_CONFIG } from '../../../client/src/data/eventsData.js';
import { ASK_QUESTION_FORM_CONFIG, FAQS_HERO_CONFIG } from '../../../client/src/data/faqsData.js';
import { GALLERY_HERO_CONFIG } from '../../../client/src/data/galleryData.js';
import {
  ABOUT_PREVIEW_CONFIG,
  ABOUT_SLIDES,
  ABOUT_WUSHU_PREVIEW_CONFIG,
  ACHIEVEMENT_SLIDES,
  ACHIEVEMENTS_PREVIEW_CONFIG,
  GALLERY_PREVIEW_CONFIG,
  HERO_CONFIG,
  NEWS_EVENTS_PREVIEW_CONFIG,
  PARTNERS_AND_SPONSORS,
  QUICK_NAV_CARDS,
  TESTIMONIALS_SECTION_CONFIG,
  WUSHU_PILLARS,
} from '../../../client/src/data/homeData.js';
import { NEWS_HERO_CONFIG } from '../../../client/src/data/newsData.js';
import {
  RECOGNITIONS_SECTION_CONFIG,
  SPOTLIGHTS_SECTION_CONFIG,
} from '../../../client/src/data/recognitionsAndSpotlightsData.js';
import { FOOTER_CONFIG, NAVBAR_CONFIG } from '../../../client/src/data/siteConfigData.js';

/**
 * Builds WebsiteSettings and all 11 One-type CMS seed records from Phase 1 data.
 */
export function buildSeedOneAndSettings() {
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
      {
        sectionKey: 'brochure',
        content: {
          ...ASSOCIATION_BROCHURE_DATA,
          brochureFileLink: /^\[.*\]$/.test(
            String(ASSOCIATION_BROCHURE_DATA.brochureFileLink || '').trim(),
          )
            ? ''
            : ASSOCIATION_BROCHURE_DATA.brochureFileLink,
        },
      },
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
  };
}
