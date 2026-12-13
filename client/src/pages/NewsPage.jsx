import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import EmptyState from '../components/common/EmptyState';
import LeadStoryCard from '../features/news/components/LeadStoryCard';
import NewsArticleModal from '../features/news/components/NewsArticleModal';
import NewsCard from '../features/news/components/NewsCard';
import NewsFilterBar from '../features/news/components/NewsFilterBar';
import NewsHeroSection from '../features/news/components/NewsHeroSection';
import NewsTickerBar from '../features/news/components/NewsTickerBar';
import NoticesPanel from '../features/news/components/NoticesPanel';
import {
  getActiveNotices,
  getNewsArticleById,
  getNewsFilterOptions,
  getNewsHeroConfig,
  getPublishedNews,
} from '../services/newsService';

/**
 * Public News & Announcements page with ticker, search, category filters,
 * editorial lead story, secondary news grid, pinned notices, and article modal.
 */
export default function NewsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const heroConfig = getNewsHeroConfig();
  const filterOptions = getNewsFilterOptions();
  const allPublishedNews = getPublishedNews();

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticleId, setSelectedArticleId] = useState(null);
  const [selectedNotice, setSelectedNotice] = useState(null);

  const paramArticleId = searchParams.get('article');
  const activeArticleId = selectedArticleId ?? paramArticleId;
  const activeArticle = selectedNotice ? null : getNewsArticleById(activeArticleId);

  const filteredArticles = getPublishedNews({
    category: selectedCategory,
    query: searchQuery,
  });
  const activeNotices = getActiveNotices({
    category: selectedCategory,
    query: searchQuery,
  });

  const leadArticle = filteredArticles[0] || null;
  const secondaryArticles = filteredArticles.slice(1);

  const handleOpenArticle = (id) => {
    setSelectedNotice(null);
    setSelectedArticleId(id);
  };

  const handleOpenNotice = (notice) => {
    setSelectedArticleId(null);
    setSelectedNotice(notice);
  };

  const handleCloseModal = () => {
    setSelectedArticleId(null);
    setSelectedNotice(null);
    if (paramArticleId) {
      searchParams.delete('article');
      setSearchParams(searchParams, { replace: true });
    }
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
  };

  return (
    <>
      <NewsHeroSection config={heroConfig} />

      <section
        id="editorial-feed"
        className="bg-surface dark:bg-surface-dark pt-4 pb-section transition-colors duration-state-change"
      >
        <div className="max-w-7xl mx-auto px-page-margin">
          <NewsTickerBar articles={allPublishedNews} onSelectArticle={handleOpenArticle} />

          <NewsFilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            filterOptions={filterOptions}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

          {filteredArticles.length > 0 ? (
            <>
              <LeadStoryCard article={leadArticle} onReadMore={handleOpenArticle} />
              {secondaryArticles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
                  {secondaryArticles.map((article) => (
                    <NewsCard
                      key={article.id}
                      article={article}
                      onReadMore={handleOpenArticle}
                    />
                  ))}
                </div>
              ) : null}
            </>
          ) : (
            <EmptyState
              title="No matching news articles"
              message="Try clearing your search query or selecting another bulletin category."
              actionLabel="Show All Bulletins"
              onAction={handleResetFilters}
            />
          )}
        </div>
      </section>

      <NoticesPanel notices={activeNotices} onSelectNotice={handleOpenNotice} />

      <NewsArticleModal
        article={activeArticle}
        notice={selectedNotice}
        onClose={handleCloseModal}
        onSelectArticle={handleOpenArticle}
        onSelectNotice={handleOpenNotice}
      />
    </>
  );
}
