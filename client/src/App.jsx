import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/common/Footer';
import Navbar from './components/common/Navbar';
import PageLoading from './components/common/PageLoading';
import PublicLoadError from './components/common/PublicLoadError';
import ScrollEffectsManager from './components/common/ScrollEffectsManager';
import HomePage from './pages/HomePage';
import { isLocalDemoMode } from './services/apiClient';
import {
  getPublicDomainError,
  hasPublicDomainLoaded,
  syncPublicDomain,
  usePublicDomainSync,
  usePublicStoreVersion,
} from './services/publicApiStore';

const ROUTE_DOMAIN_MAP = {
  '/': 'home',
  '/about-us': 'about',
  '/explore-dojos': 'dojos',
  '/news': 'news',
  '/events': 'events',
  '/achievements': 'achievements',
  '/gallery': 'gallery',
  '/faqs': 'faqs',
  '/contact-us': 'contact',
};

const resolveDomainFromPath = (pathname) => {
  if (pathname.startsWith('/dojos/')) return 'dojos';
  return ROUTE_DOMAIN_MAP[pathname] || 'home';
};

function PublicApiSync() {
  const { pathname } = useLocation();
  usePublicDomainSync('site-chrome');
  usePublicDomainSync(resolveDomainFromPath(pathname));
  return null;
}

const AboutUsPage = lazy(() => import('./pages/AboutUsPage'));
const AchievementsPage = lazy(() => import('./pages/AchievementsPage'));
const ContactUsPage = lazy(() => import('./pages/ContactUsPage'));
const EventsPage = lazy(() => import('./pages/EventsPage'));
const ExploreDojosPage = lazy(() => import('./pages/ExploreDojosPage'));
const FaqsPage = lazy(() => import('./pages/FaqsPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const NewsPage = lazy(() => import('./pages/NewsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const AdminRoutesApp = lazy(() => import('./features/admin/AdminRoutesApp'));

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

export function AppShell() {
  const { pathname } = useLocation();
  usePublicStoreVersion();
  if (pathname.startsWith('/admin')) {
    return (
      <Suspense fallback={<PageLoading />}>
        <Routes>
          <Route path="/admin/*" element={<AdminRoutesApp />} />
        </Routes>
      </Suspense>
    );
  }

  const routeDomain = resolveDomainFromPath(pathname);
  const apiMode = !isLocalDemoMode();
  const routeError = apiMode
    ? getPublicDomainError(routeDomain) ||
      (!hasPublicDomainLoaded(routeDomain) ? getPublicDomainError('site-chrome') : null)
    : null;
  const routeLoading = apiMode && !routeError && !hasPublicDomainLoaded(routeDomain);

  return (
    <>
      <PublicApiSync />
      <ScrollEffectsManager />
      <div className="bg-surface dark:bg-surface-dark text-on-surface dark:text-on-dark font-body min-h-screen flex flex-col antialiased transition-colors duration-state-change">
        <Navbar />
        <main className="flex-1 overflow-x-clip">
          {routeError ? (
            <PublicLoadError
              onRetry={() => {
                syncPublicDomain('site-chrome', { force: true });
                syncPublicDomain(routeDomain, { force: true });
              }}
            />
          ) : routeLoading ? (
            <PageLoading />
          ) : (
            <Suspense fallback={<PageLoading />}>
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
            </Suspense>
          )}
        </main>
        <Footer />
      </div>
    </>
  );
}

/**
 * Root application layout and public + admin routers with route-level code splitting.
 */
export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppShell />
    </BrowserRouter>
  );
}
