/**
 * Organizes strict backend permission specs into website-page-aligned collapsible groups and top-level filter categories.
 */
export const PERMISSION_FILTER_CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'home', label: 'Home' },
  { key: 'about', label: 'About Us' },
  { key: 'news', label: 'News & Announcements' },
  { key: 'events', label: 'Events' },
  { key: 'achievements', label: 'Achievements' },
  { key: 'members', label: 'Members' },
  { key: 'dojos', label: 'Training Centres' },
  { key: 'gallery', label: 'Gallery' },
  { key: 'faqs', label: 'FAQs' },
  { key: 'enquiries', label: 'Contact & Enquiries' },
  { key: 'chrome', label: 'Navbar & Footer' },
  { key: 'users', label: 'User Management' },
  { key: 'settings', label: 'Settings' },
];

export const ACTION_LABELS = {
  view: 'View',
  create: 'Create',
  edit: 'Edit',
  hide: 'Hide / Show',
  delete: 'Delete',
};

const SCREEN_META = {
  home: {
    groupKey: 'home',
    groupTitle: 'Home Page',
    title: 'Home Page Sections',
    subtitle: 'Hero banner, quick cards, section headings and page copy.',
    keywords: 'home landing hero quick navigation',
  },
  live_updates: {
    groupKey: 'home',
    groupTitle: 'Home Page',
    title: 'Live Updates Ticker',
    subtitle: 'Scrolling news & notice strip on homepage.',
    keywords: 'ticker banner live updates announcement strip',
  },
  testimonials: {
    groupKey: 'home',
    groupTitle: 'Home Page',
    title: 'Testimonials',
    subtitle: 'Public student and parent stories on the homepage.',
    keywords: 'reviews stories testimonials home',
  },
  partners: {
    groupKey: 'home',
    groupTitle: 'Home Page',
    title: 'Partners & Sponsors',
    subtitle: 'District partner and sponsor logos shown on home.',
    keywords: 'sponsors logos partners',
  },
  brochure: {
    groupKey: 'about',
    groupTitle: 'About Us Page',
    title: 'Association Brochure',
    subtitle: 'Downloadable association PDF and cover on About Us.',
    keywords: 'about association brochure pdf document',
  },
  albums: {
    groupKey: 'gallery',
    groupTitle: 'Gallery Page',
    title: 'Gallery Albums',
    subtitle: 'Photo album folders and category groupings.',
    keywords: 'gallery albums folders media',
  },
  gallery_photos: {
    groupKey: 'gallery',
    groupTitle: 'Gallery Page',
    title: 'Gallery Photos',
    subtitle: 'Individual photographs inside gallery albums.',
    keywords: 'gallery photos images pictures upload',
  },
  events: {
    groupKey: 'events',
    groupTitle: 'Events & Calendar Page',
    title: 'Events Directory',
    subtitle: 'District tournaments, camps, and championships.',
    keywords: 'events competitions tournaments schedules',
  },
  subevents: {
    groupKey: 'events',
    groupTitle: 'Events & Calendar Page',
    title: 'Sub-Events & Categories',
    subtitle: 'Bouts, Taolu routines, and scheduled sub-events.',
    keywords: 'events subevents schedule bouts divisions',
  },
  event_calendar: {
    groupKey: 'events',
    groupTitle: 'Events & Calendar Page',
    title: 'Event Calendar Settings',
    subtitle: 'Monthly grid and list calendar display configuration.',
    keywords: 'calendar schedule month list view events',
  },
  achievements: {
    groupKey: 'achievements',
    groupTitle: 'Achievements & Spotlights Page',
    title: 'Achievements & Medals',
    subtitle: 'Verified athlete medal records and tournament honors.',
    keywords: 'medals podium achievements winners competitions',
  },
  achievement_medal_stats: {
    groupKey: 'achievements',
    groupTitle: 'Achievements & Spotlights Page',
    title: 'Medal Statistics Header',
    subtitle: 'Medal tally intro headings on Achievements page.',
    keywords: 'medal statistics achievements tally',
  },
  recognitions: {
    groupKey: 'achievements',
    groupTitle: 'Achievements & Spotlights Page',
    title: 'Official Recognitions',
    subtitle: 'Affiliations, certificates, and sports federation badges.',
    keywords: 'about achievements association recognitions affiliations certificates',
  },
  spotlights: {
    groupKey: 'achievements',
    groupTitle: 'Achievements & Spotlights Page',
    title: 'Athlete & Student Spotlights',
    subtitle: 'Consented athlete and student spotlight cards.',
    keywords: 'about achievements association athlete student spotlights profiles',
  },
  news: {
    groupKey: 'news',
    groupTitle: 'News & Announcements Page',
    title: 'News Articles',
    subtitle: 'District press releases, results, and featured stories.',
    keywords: 'news articles stories announcements',
  },
  announcements: {
    groupKey: 'news',
    groupTitle: 'News & Announcements Page',
    title: 'Announcements & Notices',
    subtitle: 'Official circulars, weigh-in notices, and pinned alerts.',
    keywords: 'announcements notices circulars pinned',
  },
  members: {
    groupKey: 'members',
    groupTitle: 'Members Management (About Us)',
    title: 'Association Members',
    subtitle: 'Executive board hierarchy, coaches, and officials.',
    keywords: 'about members committee leadership hierarchy staff',
  },
  dojos: {
    groupKey: 'dojos',
    groupTitle: 'Explore Dojos (Training Centres)',
    title: 'Training Centres (Explore Dojos)',
    subtitle: 'Affiliated Puri dojos, coaches, timings, and map pins.',
    keywords: 'training centres dojos clubs schools academies',
  },
  dojo_gallery: {
    groupKey: 'dojos',
    groupTitle: 'Explore Dojos (Training Centres)',
    title: 'Dojo Gallery Photos',
    subtitle: 'Training centre photos attached to individual dojos.',
    keywords: 'training centres dojo photos gallery',
  },
  dojo_testimonials: {
    groupKey: 'dojos',
    groupTitle: 'Explore Dojos (Training Centres)',
    title: 'Dojo Testimonials',
    subtitle: 'Student feedback connected to training centres.',
    keywords: 'training centres dojo reviews testimonials',
  },
  association_address: {
    groupKey: 'enquiries',
    groupTitle: 'Contact Us & Visitor Enquiries',
    title: 'Contact Address & Channels',
    subtitle: 'Single source for office address, phones, email, and socials.',
    keywords: 'contact us association address phone email social',
  },
  location: {
    groupKey: 'enquiries',
    groupTitle: 'Contact Us & Visitor Enquiries',
    title: 'Map Location Config',
    subtitle: 'Google Maps embed heading and district coordinates.',
    keywords: 'contact us association location map directions',
  },
  send_enquiry: {
    groupKey: 'enquiries',
    groupTitle: 'Contact Us & Visitor Enquiries',
    title: 'Enquiry Form Copy',
    subtitle: 'Heading and intro text above the Contact Us enquiry form.',
    keywords: 'enquiries contact form headings',
  },
  enquiries: {
    groupKey: 'enquiries',
    groupTitle: 'Contact Us & Visitor Enquiries',
    title: 'Visitor Enquiries Inbox',
    subtitle: 'Read and remove Contact Us visitor submissions.',
    keywords: 'enquiries visitor messages contact inbox',
  },
  faqs: {
    groupKey: 'faqs',
    groupTitle: 'FAQs & Questions Page',
    title: 'FAQs Directory',
    subtitle: 'Published frequently asked questions and answers.',
    keywords: 'faqs questions help answers enquiries',
  },
  question_form: {
    groupKey: 'faqs',
    groupTitle: 'FAQs & Questions Page',
    title: 'FAQ Question Form Copy',
    subtitle: 'Heading and instructions above the Ask a Question form.',
    keywords: 'faqs ask question form headings',
  },
  questions: {
    groupKey: 'faqs',
    groupTitle: 'FAQs & Questions Page',
    title: 'FAQ Questions Inbox',
    subtitle: 'Read and remove visitor-submitted FAQ questions.',
    keywords: 'enquiries faqs questions visitor inbox',
  },
  navbar: {
    groupKey: 'chrome',
    groupTitle: 'Navbar & Footer',
    title: 'Navbar Labels & Menu',
    subtitle: 'Top navigation bar announcement text and route labels.',
    keywords: 'navbar header navigation links menu',
  },
  navbar_logo: {
    groupKey: 'chrome',
    groupTitle: 'Navbar & Footer',
    title: 'Association Logo & Title',
    subtitle: 'Emblem and title shared across Navbar and Footer.',
    keywords: 'navbar logo branding emblem footer',
  },
  footer: {
    groupKey: 'chrome',
    groupTitle: 'Navbar & Footer',
    title: 'Footer Content',
    subtitle: 'Footer tagline, district affiliation note, and copyright.',
    keywords: 'footer website content branding',
  },
  users: {
    groupKey: 'users',
    groupTitle: 'User & Role Management',
    title: 'Users Management',
    subtitle: 'Create, edit, deactivate, reactivate, and delete staff accounts.',
    keywords: 'users staff accounts passwords management',
  },
  roles: {
    groupKey: 'users',
    groupTitle: 'User & Role Management',
    title: 'Permission & Role Management',
    subtitle: 'Create custom roles and control module-level permissions.',
    keywords: 'roles permissions access control management',
  },
};

export function groupAndFilterPermissionScreens(
  screens = [],
  { category = 'all', searchQuery = '' } = {},
) {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const groupMap = new Map();

  for (const spec of screens) {
    const meta = SCREEN_META[spec.word] || {
      groupKey: 'chrome',
      groupTitle: 'Website Modules',
      title: spec.word.replace(/_/g, ' '),
      subtitle: `${spec.category} module permissions`,
      keywords: spec.word,
    };

    if (category !== 'all' && meta.groupKey !== category) continue;

    const actionText = (spec.actions || []).map((a) => ACTION_LABELS[a] || a).join(' ');
    const haystack =
      `${meta.title} ${meta.subtitle} ${meta.groupTitle} ${spec.word} ${meta.keywords} ${actionText}`.toLowerCase();
    if (normalizedQuery && !haystack.includes(normalizedQuery)) continue;

    if (!groupMap.has(meta.groupKey)) {
      groupMap.set(meta.groupKey, {
        key: meta.groupKey,
        title: meta.groupTitle,
        cards: [],
      });
    }
    groupMap.get(meta.groupKey).cards.push({
      ...spec,
      title: meta.title,
      subtitle: meta.subtitle,
      groupKey: meta.groupKey,
    });
  }

  return Array.from(groupMap.values());
}

export function groupGrantedPermissionsByCard(permissions = [], isPlatformAdmin = false) {
  const actionsByWord = new Map();
  for (const code of permissions) {
    const [word, action] = String(code || '').split('.');
    if (!word || !action) continue;
    if (!actionsByWord.has(word)) actionsByWord.set(word, []);
    actionsByWord.get(word).push(action);
  }

  const cards = [];
  for (const [word, actions] of actionsByWord.entries()) {
    const meta = SCREEN_META[word] || {
      groupTitle: 'Website Module',
      title: word.replace(/_/g, ' '),
      subtitle: 'Module access permissions',
    };
    cards.push({
      word,
      groupTitle: meta.groupTitle,
      title: meta.title,
      subtitle: meta.subtitle,
      actions,
    });
  }

  if (isPlatformAdmin) {
    cards.push({
      word: 'settings',
      groupTitle: 'Platform Admin Only',
      title: 'Website Settings',
      subtitle: 'Theme colours, fonts, homepage section visibility, and layout controls.',
      actions: ['view', 'edit'],
    });
  }

  return cards;
}
