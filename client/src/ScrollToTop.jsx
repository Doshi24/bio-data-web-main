import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Rendered next to the page inside Suspense, so it runs once the page really exists.
const ScrollToTop = () => {
  const { pathname, search, hash, key } = useLocation();

  useEffect(() => {
    // ?scrollToContact=true is kept so that older shared links still work.
    const id = search.includes('scrollToContact=true') ? 'contact' : hash.slice(1);
    const target = id && document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, search, hash, key]);

  return null;
};

export default ScrollToTop;
