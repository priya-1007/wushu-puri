import {
  ANNOUNCEMENTS_NOTICES,
  NEWS_ARTICLES,
  NEWS_HERO_CONFIG,
} from '../data/newsData.js';

const isNoticeActive = (notice, now = new Date()) => {
  if (!notice.publishNotice) return false;
  if (notice.expiryDisplayUntilDate) {
    const expiry = new Date(notice.expiryDisplayUntilDate);
    expiry.setHours(23, 59, 59, 999);
    if (expiry < now) return false;
  }
  return true;
};

/**
 * News Articles & Announcements/Notices service.
 */
export function getNewsHeroConfig() {
  return { ...NEWS_HERO_CONFIG };
}

export function getNewsFilterOptions() {
  return [
    { value: 'all', label: 'All' },
    { value: 'Competition', label: 'Competition' },
    { value: 'Training Camp', label: 'Training Camp' },
    { value: 'Selection', label: 'Selection' },
    { value: 'announcements', label: 'Announcements & Notices' },
  ];
}

export function getPublishedNews({ category = 'all', query = '' } = {}) {
  const normalizedQuery = query.trim().toLowerCase();

  return NEWS_ARTICLES.filter((article) => article.publishArticle)
    .filter((article) => {
      if (category === 'all') return true;
      if (category === 'announcements') return article.filterGroup === 'announcements';
      return article.newsCategory === category;
    })
    .filter((article) => {
      if (!normalizedQuery) return true;
      const haystack = [
        article.headline,
        article.summary,
        article.newsCategory,
        article.authorSourceCredit,
        ...(article.fullArticleContent || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    })
    .sort((a, b) => {
      if (Boolean(b.featuredArticle) !== Boolean(a.featuredArticle)) {
        return Number(Boolean(b.featuredArticle)) - Number(Boolean(a.featuredArticle));
      }
      return new Date(b.publicationDate) - new Date(a.publicationDate);
    });
}

export function getActiveNotices({ category = 'all', query = '' } = {}) {
  const normalizedQuery = query.trim().toLowerCase();
  const now = new Date();

  return ANNOUNCEMENTS_NOTICES.filter((notice) => isNoticeActive(notice, now))
    .filter((notice) => {
      if (category === 'all' || category === 'announcements') return true;
      return notice.noticeCategory === category;
    })
    .filter((notice) => {
      if (!normalizedQuery) return true;
      const haystack = [
        notice.noticeTitle,
        notice.noticeSummary,
        notice.noticeContent,
        notice.noticeCategory,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    })
    .sort((a, b) => {
      if (Boolean(b.pinToTop) !== Boolean(a.pinToTop)) {
        return Number(Boolean(b.pinToTop)) - Number(Boolean(a.pinToTop));
      }
      return new Date(b.noticeDate) - new Date(a.noticeDate);
    });
}

export function getNewsArticleById(id) {
  if (!id) return null;
  const article = NEWS_ARTICLES.find((a) => a.publishArticle && a.id === id);
  if (!article) return null;

  const relatedNotices = ANNOUNCEMENTS_NOTICES.filter(
    (n) => isNoticeActive(n) && (article.relatedNoticeIds || []).includes(n.id)
  );
  const relatedArticles = NEWS_ARTICLES.filter(
    (a) => a.publishArticle && (article.relatedArticleIds || []).includes(a.id)
  );

  return {
    ...article,
    relatedNotices,
    relatedArticles,
  };
}
