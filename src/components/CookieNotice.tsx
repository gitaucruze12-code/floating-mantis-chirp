import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const STORE = 'adventra-storage-notice';

// The site sets no advertising or tracking cookies, so this informs rather than asks.
const CookieNotice = () => {
  const { pathname } = useLocation();
  const [seen, setSeen] = useState(() => { try { return localStorage.getItem(STORE) === 'seen'; } catch { return true; } });
  if (seen || pathname.toLowerCase().startsWith('/admin')) return null;
  return (
    <div role="region" aria-label="Cookies" className="fixed inset-x-3 bottom-[5.5rem] z-[95] mx-auto flex max-w-2xl flex-wrap items-center gap-3 rounded-2xl bg-navy p-4 text-white shadow-xl lg:bottom-4">
      <p className="min-w-0 flex-1 basis-60 text-sm">We use only what the site needs to work, such as your language and saved places. No advertising or tracking cookies. <Link to="/cookies" className="font-bold underline">Cookies</Link></p>
      <button type="button" onClick={() => { try { localStorage.setItem(STORE, 'seen'); } catch { /* shown again next visit */ } setSeen(true); }} className="min-h-11 rounded-full bg-gold px-6 font-bold text-ink">OK</button>
    </div>
  );
};

export default CookieNotice;
