import { getActiveNotices, getPublishedNews } from './newsService.js';
import { getPublicStore } from './publicApiStore.js';

const isWithinDisplayWindow = (item, now = new Date()) => {
  if (item.startDisplayDate && new Date(item.startDisplayDate) > now) return false;
  if (item.endDisplayDate && new Date(item.endDisplayDate) < now) return false;
  return true;
};

/**
 * Global website elements service (Navbar, Header Announcement, Live Updates Ticker, Footer).
 * Reads from publicApiStore so live API hydration updates UI seamlessly.
 */
export function getNavbarData() {
  const { navbarConfig } = getPublicStore();
  const visibleItems = [...(navbarConfig.navigationItems || [])]
    .filter((item) => item.showNavigationItem !== false)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const primaryLinks = visibleItems.filter((item) => !item.parentNavigationItem);
  const moreLinks = visibleItems.filter((item) => item.parentNavigationItem === 'More');

  return {
    associationLogo: navbarConfig.associationLogo,
    associationLogoAlt: navbarConfig.associationLogoAlt,
    associationNameInNavbar: navbarConfig.associationNameInNavbar,
    associationLocationSubtext: navbarConfig.associationLocationSubtext,
    primaryLinks,
    moreLinks,
    announcement: {
      label: navbarConfig.navbarAnnouncementLabel,
      message: navbarConfig.headerMessage,
      showHeaderMessage: Boolean(navbarConfig.showHeaderMessage && navbarConfig.headerMessage),
      alsoShowInLiveUpdates: Boolean(navbarConfig.alsoShowHeaderMessageInLiveUpdates),
    },
    joinUs: {
      label: navbarConfig.joinUsButtonLabel,
      destination: navbarConfig.joinUsButtonDestination,
      show: Boolean(navbarConfig.showJoinUsButton),
    },
  };
}

export function getLiveUpdates({
  publishedNews = getPublishedNews(),
  activeNotices = getActiveNotices(),
} = {}) {
  const { navbarConfig, liveUpdatesConfig } = getPublicStore();
  const now = new Date();
  const items = [];

  if (
    navbarConfig.showHeaderMessage &&
    navbarConfig.headerMessage &&
    navbarConfig.alsoShowHeaderMessageInLiveUpdates
  ) {
    items.push({
      id: 'header-msg-ticker',
      text: navbarConfig.headerMessage,
      to: '/news',
      category: 'Notice',
      priority: 0,
    });
  }

  if (
    liveUpdatesConfig.updateSource === 'Automatic' &&
    liveUpdatesConfig.automaticallyIncludeNewPublishedUpdates
  ) {
    publishedNews.slice(0, 3).forEach((article, idx) => {
      items.push({
        id: `auto-news-${article.id}`,
        text: article.headline,
        to: `/news?article=${encodeURIComponent(article.id)}`,
        category: 'News',
        priority: idx + 1,
      });
    });

    activeNotices.slice(0, 2).forEach((notice, idx) => {
      items.push({
        id: `auto-notice-${notice.id}`,
        text: notice.noticeTitle,
        to: '/news',
        category: 'Notice',
        priority: 10 + idx,
      });
    });
  }

  const configuredItems = (liveUpdatesConfig.manualItems || [])
    .filter((item) => item.showInTicker !== false && isWithinDisplayWindow(item, now))
    .map((item) => ({
      id: item.id,
      text: item.tickerMessage,
      to: item.relatedDestination || '/news',
      category: item.messageCategory,
      priority: item.displayPriority ?? 99,
    }));

  const merged = items.length > 0 ? [...items, ...configuredItems] : configuredItems;
  const seen = new Set();

  return merged
    .sort((a, b) => a.priority - b.priority)
    .filter((item) => {
      const key = item.text.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

export function getFooterData() {
  const { footerConfig, addressAndMap, phoneAndEmailList, socialMediaLinks } = getPublicStore();

  const contactLines = (phoneAndEmailList || [])
    .filter((c) => c.showContact !== false)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((c) => c.phoneNumber || c.emailAddress)
    .filter(Boolean);

  const socials = (socialMediaLinks || [])
    .filter((s) => s.showLink !== false)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((s) => ({
      platform: s.platform,
      label: s.profileDisplayLabel,
      url: s.profileUrl,
    }));

  return {
    ...footerConfig,
    footerAddressLine: addressAndMap.formattedAddress || footerConfig.footerAddressLine,
    footerContactLines: contactLines.length > 0 ? contactLines : footerConfig.footerContactLines,
    socialLinks: socials.length > 0 ? socials : footerConfig.socialLinks,
  };
}
