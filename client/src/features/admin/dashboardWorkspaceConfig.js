/**
 * Maps flat sidebar navigation links into scannable website-page workspace clusters for AdminDashboardPage.
 */
const MODULE_META = {
  '/admin/cms/home': {
    cluster: 'home_branding',
    icon: 'home',
    kind: 'Single Page',
  },
  '/admin/cms/live_updates': {
    cluster: 'home_branding',
    icon: 'campaign',
    kind: 'Ticker Items',
  },
  '/admin/cms/testimonials': {
    cluster: 'home_branding',
    icon: 'format_quote',
    kind: 'Collection',
  },
  '/admin/cms/partners': {
    cluster: 'home_branding',
    icon: 'handshake',
    kind: 'Collection',
  },
  '/admin/cms/navbar': {
    cluster: 'home_branding',
    icon: 'menu',
    kind: 'Navigation',
  },
  '/admin/cms/navbar_logo': {
    cluster: 'home_branding',
    icon: 'verified',
    kind: 'Brand Emblem',
  },
  '/admin/cms/footer': {
    cluster: 'home_branding',
    icon: 'web_asset',
    kind: 'Footer Copy',
  },
  '/admin/cms/news': {
    cluster: 'news_events',
    icon: 'newspaper',
    kind: 'Articles',
  },
  '/admin/cms/announcements': {
    cluster: 'news_events',
    icon: 'notifications_active',
    kind: 'Notices',
  },
  '/admin/cms/events': {
    cluster: 'news_events',
    icon: 'event',
    kind: 'Schedule',
  },
  '/admin/cms/subevents': {
    cluster: 'news_events',
    icon: 'event_note',
    kind: 'Sub-Events',
  },
  '/admin/cms/event_calendar': {
    cluster: 'news_events',
    icon: 'calendar_month',
    kind: 'Calendar Views',
  },
  '/admin/cms/achievements': {
    cluster: 'news_events',
    icon: 'emoji_events',
    kind: 'Medal Records',
  },
  '/admin/cms/achievement_medal_stats': {
    cluster: 'news_events',
    icon: 'leaderboard',
    kind: 'Stats Header',
  },
  '/admin/cms/recognitions': {
    cluster: 'news_events',
    icon: 'workspace_premium',
    kind: 'Affiliations',
  },
  '/admin/cms/spotlights': {
    cluster: 'news_events',
    icon: 'stars',
    kind: 'Spotlights',
  },
  '/admin/cms/members': {
    cluster: 'dojos_gallery',
    icon: 'groups',
    kind: 'Hierarchy',
  },
  '/admin/cms/brochure': {
    cluster: 'dojos_gallery',
    icon: 'menu_book',
    kind: 'About PDF',
  },
  '/admin/cms/dojos': {
    cluster: 'dojos_gallery',
    icon: 'location_city',
    kind: 'Training Centres',
  },
  '/admin/cms/dojo_gallery': {
    cluster: 'dojos_gallery',
    icon: 'photo_library',
    kind: 'Dojo Photos',
  },
  '/admin/cms/dojo_testimonials': {
    cluster: 'dojos_gallery',
    icon: 'reviews',
    kind: 'Dojo Reviews',
  },
  '/admin/cms/albums': {
    cluster: 'dojos_gallery',
    icon: 'collections',
    kind: 'Photo Albums',
  },
  '/admin/cms/gallery_photos': {
    cluster: 'dojos_gallery',
    icon: 'add_a_photo',
    kind: 'Gallery Photos',
  },
  '/admin/cms/faqs': {
    cluster: 'contact_faqs',
    icon: 'quiz',
    kind: 'Q&A List',
  },
  '/admin/cms/association_address': {
    cluster: 'contact_faqs',
    icon: 'contact_phone',
    kind: 'Office & Channels',
  },
  '/admin/cms/location': {
    cluster: 'contact_faqs',
    icon: 'map',
    kind: 'Map Coordinates',
  },
  '/admin/cms/send_enquiry': {
    cluster: 'contact_faqs',
    icon: 'edit_note',
    kind: 'Enquiry Form',
  },
  '/admin/cms/question_form': {
    cluster: 'contact_faqs',
    icon: 'help_center',
    kind: 'Question Form',
  },
  '/admin/inboxes/enquiries': {
    cluster: 'operations',
    icon: 'mail',
    kind: 'Read-Only Inbox',
  },
  '/admin/inboxes/questions': {
    cluster: 'operations',
    icon: 'inbox',
    kind: 'Read-Only Inbox',
  },
  '/admin/roles': {
    cluster: 'operations',
    icon: 'admin_panel_settings',
    kind: 'Permission Cards',
  },
  '/admin/users': {
    cluster: 'operations',
    icon: 'manage_accounts',
    kind: 'Staff Accounts',
  },
  '/admin/settings': {
    cluster: 'operations',
    icon: 'tune',
    kind: 'Platform Only',
  },
};

const CONTENT_CLUSTER_ORDER = [
  {
    key: 'home_branding',
    title: 'Home, Navbar & Footer',
    subtitle: 'Homepage hero, ticker, sponsors, navigation labels, logo, and footer copy.',
    icon: 'home',
  },
  {
    key: 'news_events',
    title: 'News, Events & Achievements',
    subtitle: 'Articles, circulars, tournaments, calendar views, medals, and spotlights.',
    icon: 'emoji_events',
  },
  {
    key: 'dojos_gallery',
    title: 'About, Members, Dojos & Gallery',
    subtitle: 'Executive committee, brochure PDF, training centres, and photo albums.',
    icon: 'photo_library',
  },
  {
    key: 'contact_faqs',
    title: 'Contact Us & FAQs',
    subtitle: 'Office address, phone/email channels, map location, and FAQ directory.',
    icon: 'contact_support',
  },
];

export function buildDashboardWorkspace(navGroups = [], searchQuery = '') {
  const q = searchQuery.trim().toLowerCase();
  const actionableGroups = navGroups.filter(
    (g) => !['Overview', 'Account'].includes(g.heading) && (g.items || []).length > 0,
  );
  const allItems = actionableGroups.flatMap((group) =>
    group.items.map((item) => ({
      ...item,
      groupHeading: group.heading,
      ...(MODULE_META[item.to] || {
        cluster: group.heading === 'Website Content' ? 'home_branding' : 'operations',
        icon: 'article',
        kind: 'Module',
      }),
    })),
  );

  const filteredItems = q
    ? allItems.filter((item) =>
        `${item.label} ${item.kind} ${item.groupHeading}`.toLowerCase().includes(q),
      )
    : allItems;

  const contentClusters = CONTENT_CLUSTER_ORDER.map((cluster) => ({
    ...cluster,
    items: filteredItems.filter((item) => item.cluster === cluster.key),
  })).filter((cluster) => cluster.items.length > 0);

  const operationsItems = filteredItems.filter((item) => item.cluster === 'operations');

  return {
    totalAccessibleModules: allItems.length,
    contentClusters,
    operationsItems,
  };
}
