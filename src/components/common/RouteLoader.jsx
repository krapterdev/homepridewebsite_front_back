'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import './RouteLoader.css';

function RouteLoaderInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    setLoading(false);
    setProgress(100);
    const hideTimer = setTimeout(() => setProgress(0), 220);
    return () => clearTimeout(hideTimer);
  }, [pathname, searchParams]);

  useEffect(() => {
    const handleClick = (e) => {
      const anchor = e.target?.closest?.('a');
      if (!anchor) return;
      if (anchor.target === '_blank' || anchor.hasAttribute('download')) return;
      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;

      let url;
      try {
        url = new URL(href, window.location.origin);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === pathname && url.search === window.location.search) return;

      setLoading(true);
      setProgress(28);
      clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setProgress((prev) => (prev < 86 ? prev + 8 : prev));
      }, 220);
    };

    document.addEventListener('click', handleClick, true);
    return () => {
      document.removeEventListener('click', handleClick, true);
      clearInterval(timerRef.current);
    };
  }, [pathname]);

  useEffect(() => {
    if (!loading && timerRef.current) {
      clearInterval(timerRef.current);
    }
  }, [loading]);

  if (!loading && progress === 0) return null;

  return (
    <>
      <div className="hp-route-bar" aria-hidden="true">
        <div
          className="hp-route-bar-fill"
          style={{ width: `${progress}%`, opacity: loading || progress < 100 ? 1 : 0 }}
        />
      </div>
      {loading && (
        <div className="hp-route-pill" role="status" aria-live="polite">
          <span className="hp-route-spinner" aria-hidden="true" />
          <span>Loading...</span>
        </div>
      )}
    </>
  );
}

export default function RouteLoader() {
  return (
    <Suspense fallback={null}>
      <RouteLoaderInner />
    </Suspense>
  );
}
