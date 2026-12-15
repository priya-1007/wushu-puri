import { getPublicStore } from './publicApiStore.js';

const isNoticeActive = (notice, now = new Date()) => {
  if (notice.publishNotice === false) return false;
  if (notice.expiryDisplayUntilDate) {
    const expiry = new Date(notice.expiryDisplayUntilDate);
    expiry.setHours(23, 59, 59, 999);
    if (expiry < now) return false;
  }
  return true;
};

export function getNewsHeroConfig() {
  return { ...getPublicStore().newsHeroConfig };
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
  const { news } = getPublicStore();
  const normalizedQuery = query.trim().toLowerCase();

  return (news || [])
    .filter((article) => article.publishArticle !== false)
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
  const { announcements } = getPublicStore();
  const normalizedQuery = query.trim().toLowerCase();
  const now = new Date();

  return (announcements || [])
    .filter((notice) => isNoticeActive(notice, now))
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
  const { news, announcements } = getPublicStore();
  const article = (news || []).find((a) => a.publishArticle !== false && a.id === id);
  if (!article) return null;

  const relatedNotices = (announcements || []).filter(
    (n) => isNoticeActive(n) && (article.relatedNoticeIds || []).includes(n.id),
  );
  const relatedArticles = (news || []).filter(
    (a) => a.publishArticle !== false && (article.relatedArticleIds || []).includes(a.id),
  );

  return {
    ...article,
    relatedNotices,
    relatedArticles,
  };
}
