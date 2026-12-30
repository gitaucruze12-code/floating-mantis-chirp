import { useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { isPreview } from '@/cms/content';

const HOME = '/home';
const historyIndex = (): number | undefined => window.history.state?.idx;

// Someone who opens the main page directly has nothing to go back to, so the landing page is put
// before it. Runs once, before the router starts.
export const putLandingBeforeHome = () => {
  if (isPreview || window.location.pathname !== HOME || historyIndex()) return;
  const address = window.location.href;
  window.history.replaceState({ usr: null, key: 'landing', idx: 0 }, '', '/');
  window.history.pushState({ usr: null, key: 'home', idx: 1 }, '', address);
};

// Going back from the main page, by swipe or button, always opens the landing page.
export const useBackToLanding = () => {
  const location = useLocation();
  const type = useNavigationType();
  const navigate = useNavigate();
  const before = useRef({ location, index: historyIndex() });

  useLayoutEffect(() => {
    const last = before.current;
    if (last.location === location) return;
    const index = historyIndex();
    before.current = { location, index };
    const forward = index !== undefined && last.index !== undefined && index > last.index;
    if (type === 'POP' && last.location.pathname === HOME && !forward && location.pathname !== '/') navigate('/', { replace: true });
  }, [location, type, navigate]);
};
