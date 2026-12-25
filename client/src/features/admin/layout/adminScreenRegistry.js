import { createElement } from 'react';
import ContactChannelsEditor from '../content/ContactChannelsEditor';
import NavbarRouteLabelsEditor from '../content/NavbarRouteLabelsEditor';
import {
  ACHIEVEMENT_MEDAL_STATS_ONE_SCHEMA,
  ACHIEVEMENTS_SCHEMA,
  ALBUMS_SCHEMA,
  GALLERY_PHOTOS_SCHEMA,
  RECOGNITIONS_SCHEMA,
  SPOTLIGHTS_SCHEMA,
} from '../content/schemasAchievementsAndGallery';
import {
  ASSOCIATION_ADDRESS_ONE_SCHEMA,
  FAQS_SCHEMA,
  LOCATION_ONE_SCHEMA,
  QUESTION_FORM_ONE_SCHEMA,
  SEND_ENQUIRY_ONE_SCHEMA,
} from '../content/schemasContactAndFaqs';
import {
  BROCHURE_ONE_SCHEMA,
  DOJO_GALLERY_SCHEMA,
  DOJO_TESTIMONIALS_SCHEMA,
  DOJOS_SCHEMA,
  HOME_ONE_SCHEMA,
  LIVE_UPDATES_SCHEMA,
  MEMBERS_SCHEMA,
  PARTNERS_SCHEMA,
  TESTIMONIALS_SCHEMA,
} from '../content/schemasHomeAndAbout';
import {
  FOOTER_ONE_SCHEMA,
  NAVBAR_LOGO_ONE_SCHEMA,
  NAVBAR_ONE_SCHEMA,
} from '../content/schemasNavbarAndFooter';
import {
  ANNOUNCEMENTS_SCHEMA,
  EVENT_CALENDAR_ONE_SCHEMA,
  EVENTS_SCHEMA,
  NEWS_SCHEMA,
  SUBEVENTS_SCHEMA,
} from '../content/schemasNewsAndEvents';

export const ONE_SCREENS = [
  { label: 'Home Page', to: '/admin/cms/home', perm: 'home.view', schema: HOME_ONE_SCHEMA },
  {
    label: 'Brochure',
    to: '/admin/cms/brochure',
    perm: 'brochure.view',
    schema: BROCHURE_ONE_SCHEMA,
  },
  {
    label: 'Medal Stats Config',
    to: '/admin/cms/achievement_medal_stats',
    perm: 'achievement_medal_stats.view',
    schema: ACHIEVEMENT_MEDAL_STATS_ONE_SCHEMA,
  },
  {
    label: 'Event Calendar',
    to: '/admin/cms/event_calendar',
    perm: 'event_calendar.view',
    schema: EVENT_CALENDAR_ONE_SCHEMA,
  },
  {
    label: 'Contact Address',
    to: '/admin/cms/association_address',
    perm: 'association_address.view',
    schema: {
      ...ASSOCIATION_ADDRESS_ONE_SCHEMA,
      renderExtraSection: (props) => createElement(ContactChannelsEditor, props),
    },
  },
  {
    label: 'Map Location',
    to: '/admin/cms/location',
    perm: 'location.view',
    schema: LOCATION_ONE_SCHEMA,
  },
  {
    label: 'Enquiry Form Config',
    to: '/admin/cms/send_enquiry',
    perm: 'send_enquiry.view',
    schema: SEND_ENQUIRY_ONE_SCHEMA,
  },
  {
    label: 'FAQ Question Form',
    to: '/admin/cms/question_form',
    perm: 'question_form.view',
    schema: QUESTION_FORM_ONE_SCHEMA,
  },
];

export const CHROME_SCREENS = [
  {
    label: 'Navbar Labels',
    to: '/admin/cms/navbar',
    perm: 'navbar.view',
    schema: {
      ...NAVBAR_ONE_SCHEMA,
      renderExtraSection: (props) => createElement(NavbarRouteLabelsEditor, props),
    },
  },
  {
    label: 'Shared Association Logo',
    to: '/admin/cms/navbar_logo',
    perm: 'navbar_logo.view',
    schema: NAVBAR_LOGO_ONE_SCHEMA,
  },
  {
    label: 'Footer Content',
    to: '/admin/cms/footer',
    perm: 'footer.view',
    schema: FOOTER_ONE_SCHEMA,
  },
];

export const MANY_SCREENS = [
  {
    label: 'Live Updates',
    to: '/admin/cms/live_updates',
    perm: 'live_updates.view',
    schema: LIVE_UPDATES_SCHEMA,
  },
  {
    label: 'Testimonials',
    to: '/admin/cms/testimonials',
    perm: 'testimonials.view',
    schema: TESTIMONIALS_SCHEMA,
  },
  { label: 'Partners', to: '/admin/cms/partners', perm: 'partners.view', schema: PARTNERS_SCHEMA },
  { label: 'Members', to: '/admin/cms/members', perm: 'members.view', schema: MEMBERS_SCHEMA },
  { label: 'Explore Dojos', to: '/admin/cms/dojos', perm: 'dojos.view', schema: DOJOS_SCHEMA },
  {
    label: 'Dojo Gallery',
    to: '/admin/cms/dojo_gallery',
    perm: 'dojo_gallery.view',
    schema: DOJO_GALLERY_SCHEMA,
  },
  {
    label: 'Dojo Testimonials',
    to: '/admin/cms/dojo_testimonials',
    perm: 'dojo_testimonials.view',
    schema: DOJO_TESTIMONIALS_SCHEMA,
  },
  { label: 'News Articles', to: '/admin/cms/news', perm: 'news.view', schema: NEWS_SCHEMA },
  {
    label: 'Announcements',
    to: '/admin/cms/announcements',
    perm: 'announcements.view',
    schema: ANNOUNCEMENTS_SCHEMA,
  },
  { label: 'Events', to: '/admin/cms/events', perm: 'events.view', schema: EVENTS_SCHEMA },
  {
    label: 'Sub-Events',
    to: '/admin/cms/subevents',
    perm: 'subevents.view',
    schema: SUBEVENTS_SCHEMA,
  },
  {
    label: 'Achievements',
    to: '/admin/cms/achievements',
    perm: 'achievements.view',
    schema: ACHIEVEMENTS_SCHEMA,
  },
  {
    label: 'Recognitions',
    to: '/admin/cms/recognitions',
    perm: 'recognitions.view',
    schema: RECOGNITIONS_SCHEMA,
  },
  {
    label: 'Spotlights',
    to: '/admin/cms/spotlights',
    perm: 'spotlights.view',
    schema: SPOTLIGHTS_SCHEMA,
  },
  { label: 'Gallery Albums', to: '/admin/cms/albums', perm: 'albums.view', schema: ALBUMS_SCHEMA },
  {
    label: 'Gallery Photos',
    to: '/admin/cms/gallery_photos',
    perm: 'gallery_photos.view',
    schema: GALLERY_PHOTOS_SCHEMA,
  },
  { label: 'FAQs', to: '/admin/cms/faqs', perm: 'faqs.view', schema: FAQS_SCHEMA },
];

export const INBOX_SCREENS = [
  {
    word: 'enquiries',
    label: 'Enquiries Inbox',
    to: '/admin/inboxes/enquiries',
    perm: 'enquiries.view',
    subtitle: 'Original messages submitted through the Contact Us page.',
  },
  {
    word: 'questions',
    label: 'FAQ Questions Inbox',
    to: '/admin/inboxes/questions',
    perm: 'questions.view',
    subtitle: 'Original questions submitted from the FAQs Ask-a-Question form.',
  },
];
