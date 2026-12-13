import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/common/Footer';
import Navbar from './components/common/Navbar';
import ScrollEffectsManager from './components/common/ScrollEffectsManager';
import AboutUsPage from './pages/AboutUsPage';
import AchievementsPage from './pages/AchievementsPage';
import ContactUsPage from './pages/ContactUsPage';
import EventsPage from './pages/EventsPage';
import ExploreDojosPage from './pages/ExploreDojosPage';
import FaqsPage from './pages/FaqsPage';
import GalleryPage from './pages/GalleryPage';
import HomePage from './pages/HomePage';
import NewsPage from './pages/NewsPage';
import NotFoundPage from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

/**
 * Root application layout and 9-page public router.
 */
export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ScrollEffectsManager />
      <div className="bg-surface dark:bg-surface-dark text-on-surface dark:text-on-dark font-body min-h-screen flex flex-col antialiased transition-colors duration-state-change">
        <Navbar />
        <main className="flex-1 overflow-x-clip">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about-us" element={<AboutUsPage />} />
            <Route path="/explore-dojos" element={<ExploreDojosPage />} />
            <Route path="/dojos/:slug" element={<ExploreDojosPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/achievements" element={<AchievementsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/faqs" element={<FaqsPage />} />
            <Route path="/contact-us" element={<ContactUsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
