import { Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './navbar';
import ScrollToTop from './ScrollToTop';
import ErrorBoundary from './components/ErrorBoundary';
import { PageSkeleton } from './components/Skeletons';
import { Hero, About, Family, NotFound } from './pages';

function App() {
  const { pathname } = useLocation();
  const page = pathname.toLowerCase().replace(/\/+$/, '') || '/';

  return (
    <>
      <Navbar />
      <main className="pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
        <ErrorBoundary key={page}>
          <Suspense fallback={<PageSkeleton pathname={page} />}>
            <div className="page-enter">
              <Routes>
                <Route path="/" element={<Hero />} />
                <Route path="/about" element={<About />} />
                <Route path="/family" element={<Family />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
            <ScrollToTop />
          </Suspense>
        </ErrorBoundary>
      </main>
    </>
  );
}

export default App;
