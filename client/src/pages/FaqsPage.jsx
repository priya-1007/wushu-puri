import { useState } from 'react';
import AskQuestionFormSection from '../features/faqs/components/AskQuestionFormSection';
import FaqAccordionList from '../features/faqs/components/FaqAccordionList';
import FaqFilterBar from '../features/faqs/components/FaqFilterBar';
import FaqsHeroSection from '../features/faqs/components/FaqsHeroSection';
import {
  getFaqCategoryOptions,
  getFaqsHeroConfig,
  getPublishedFaqs,
  getQuestionFormConfig,
} from '../services/faqService';

/**
 * Visitor-facing Frequently Asked Questions page.
 */
export default function FaqsPage() {
  const [category, setCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const hero = getFaqsHeroConfig();
  const categories = getFaqCategoryOptions();
  const visibleFaqs = getPublishedFaqs({ category, query: searchQuery });
  const formConfig = getQuestionFormConfig();

  const handleReset = () => {
    setCategory('all');
    setSearchQuery('');
  };

  return (
    <>
      <FaqsHeroSection hero={hero} />

      <section className="bg-surface dark:bg-surface-dark pt-4 pb-section transition-colors duration-state-change">
        <div className="max-w-7xl mx-auto px-page-margin">
          <FaqFilterBar
            categories={categories}
            activeCategory={category}
            onCategoryChange={setCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />

          <FaqAccordionList items={visibleFaqs} onResetFilters={handleReset} />
        </div>
      </section>

      <AskQuestionFormSection config={formConfig} />
    </>
  );
}
