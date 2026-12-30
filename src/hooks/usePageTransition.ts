import { useLayoutEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { type Location, useLocation } from 'react-router-dom';

type TransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<void> };
};

// Returns the location to render. It changes inside a view transition, so the
// browser crossfades the pages. Older browsers simply switch.
export const usePageTransition = (): Location => {
  const location = useLocation();
  const [shown, setShown] = useState(location);

  useLayoutEffect(() => {
    if (location === shown) return;
    if (location.pathname === shown.pathname) {
      setShown(location);
      return;
    }

    let cancelled = false;
    const showPage = () => {
      if (cancelled) return;
      flushSync(() => setShown(location));
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    const page = document as TransitionDocument;
    // Wait for this render to finish before the browser captures the old page.
    queueMicrotask(() => {
      if (cancelled) return;
      if (page.startViewTransition) {
        page.startViewTransition(showPage).ready.catch(() => {
          // A newer navigation replaced this one, or the tab is hidden.
        });
      } else {
        showPage();
      }
    });
    return () => { cancelled = true; };
    // Only a new location starts a transition; "shown" is what it changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  return shown;
};
