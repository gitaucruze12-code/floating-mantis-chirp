import React, { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { isPreview } from '@/cms/content';

// The bouncing arrow that tells visitors there is more below. It goes once they start scrolling.
const ScrollHint = () => {
  const { pathname } = useLocation();
  const [show, setShow] = useState(false);
  const hidden = isPreview || pathname.toLowerCase().startsWith('/admin');

  useEffect(() => {
    const check = () => setShow(window.scrollY < 120 && document.documentElement.scrollHeight - window.innerHeight > 200);
    check();
    // Pages grow as their content and pictures arrive.
    const watcher = new ResizeObserver(check);
    watcher.observe(document.body);
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      watcher.disconnect();
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, [pathname]);

  if (hidden || !show) return null;

  return (
    <button
      type="button"
      aria-label="Scroll down for more"
      onClick={() => window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' })}
      className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] left-1/2 z-[60] -ml-6 grid h-12 w-12 place-items-center rounded-full border border-white/60 bg-navy/85 text-white shadow-lg motion-safe:animate-bounce lg:bottom-6"
    >
      <ChevronDown size={26} aria-hidden="true" />
    </button>
  );
};

export default ScrollHint;
