import {
  ADDRESS_AND_MAP,
  PHONE_AND_EMAIL_LIST,
  SOCIAL_MEDIA_LINKS,
} from '../data/contactData.js';
import { LIVE_UPDATES_CONFIG } from '../data/homeData.js';
import { FOOTER_CONFIG, NAVBAR_CONFIG } from '../data/siteConfigData.js';
import { getActiveNotices, getPublishedNews } from './newsService.js';

const isWithinDisplayWindow = (item, now = new Date()) => {
  if (item.startDisplayDate && new Date(item.startDisplayDate) > now) return false;
  if (item.endDisplayDate && new Date(item.endDisplayDate) < now) return false;
  return true;
};

/**
 * Global website elements service (Navbar, Header Announcement, Live Updates Ticker, Footer).
 * Structured so backend CMS data can replace static data without UI changes.
 */
export function getNavbarData() {
  const visibleItems = [...NAVBAR_CONFIG.navigationItems]
    .filter((item) => item.showNavigationItem)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const primaryLinks = visibleItems.filter((item) => !item.parentNavigationItem);
  const moreLinks = visibleItems.filter((item) => item.parentNavigationItem === 'More');

  return {
    associationLogo: NAVBAR_CONFIG.associationLogo,
    associationLogoAlt: NAVBAR_CONFIG.associationLogoAlt,
    associationNameInNavbar: NAVBAR_CONFIG.associationNameInNavbar,
    associationLocationSubtext: NAVBAR_CONFIG.associationLocationSubtext,
    primaryLinks,
    moreLinks,
    announcement: {
      label: NAVBAR_CONFIG.navbarAnnouncementLabel,
      message: NAVBAR_CONFIG.headerMessage,
      showHeaderMessage: Boolean(NAVBAR_CONFIG.showHeaderMessage && NAVBAR_CONFIG.headerMessage),
      alsoShowInLiveUpdates: Boolean(NAVBAR_CONFIG.alsoShowHeaderMessageInLiveUpdates),
    },
    joinUs: {
      label: NAVBAR_CONFIG.joinUsButtonLabel,
      destination: NAVBAR_CONFIG.joinUsButtonDestination,
      show: Boolean(NAVBAR_CONFIG.showJoinUsButton),
    },
  };
}

/**
 * Resolves Live Updates ticker items respecting Automatic/Manual mode, display dates, priority,
 * and optional header message mirroring.
 */
export function getLiveUpdates({
  publishedNews = getPublishedNews(),
  activeNotices = getActiveNotices(),
} = {}) {
  const now = new Date();
  const items = [];

  if (
    NAVBAR_CONFIG.showHeaderMessage &&
    NAVBAR_CONFIG.headerMessage &&
    NAVBAR_CONFIG.alsoShowHeaderMessageInLiveUpdates
  ) {
    items.push({
      id: 'header-msg-ticker',
      text: NAVBAR_CONFIG.headerMessage,
      to: '/news',
      category: 'Notice',
      priority: 0,
    });
  }

  if (
    LIVE_UPDATES_CONFIG.updateSource === 'Automatic' &&
    LIVE_UPDATES_CONFIG.automaticallyIncludeNewPublishedUpdates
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

  const configuredItems = LIVE_UPDATES_CONFIG.manualItems
    .filter((item) => item.showInTicker && isWithinDisplayWindow(item, now))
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

/**
 * Returns global footer content, quick links, contact lines, and social channels.
 */
export function getFooterData() {
  const contactLines = PHONE_AND_EMAIL_LIST.filter((c) => c.showContact)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((c) => c.phoneNumber || c.emailAddress)
    .filter(Boolean);

  const socials = SOCIAL_MEDIA_LINKS.filter((s) => s.showLink)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((s) => ({
      platform: s.platform,
      label: s.profileDisplayLabel,
      url: s.profileUrl,
    }));

  return {
    ...FOOTER_CONFIG,
    footerAddressLine: ADDRESS_AND_MAP.formattedAddress || FOOTER_CONFIG.footerAddressLine,
    footerContactLines: contactLines.length > 0 ? contactLines : FOOTER_CONFIG.footerContactLines,
    socialLinks: socials.length > 0 ? socials : FOOTER_CONFIG.socialLinks,
  };
}
