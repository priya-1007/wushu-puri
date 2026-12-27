import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import PageLoading from './components/common/PageLoading';
import PublicAppShell from './PublicAppShell';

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

function RootRouter() {
  const { pathname } = useLocation();
  if (pathname.startsWith('/admin')) {
    return (
      <Suspense fallback={<PageLoading />}>
        <Routes>
          <Route path="/admin/*" element={<AdminRoutesApp />} />
        </Routes>
      </Suspense>
    );
  }
  return <PublicAppShell />;
}

/**
 * Root application layout and public + admin routers with route-level code splitting.
 */
export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <RootRouter />
    </BrowserRouter>
  );
}
