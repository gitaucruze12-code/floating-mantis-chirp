import React from 'react';
import { Link } from 'react-router-dom';
import { isPreview } from '@/cms/content';
import { isDemo, isLocal, stopDemo } from '@/services/demoState';

// Reminds the owner that what they see is made up. Visitors never have example data.
const DemoBanner = () => ((!isDemo && !isLocal) || isPreview ? null : (
  <div className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-3 z-[85] flex items-center gap-1 rounded-full border border-gold bg-ivory py-1 pl-4 pr-2 text-sm font-semibold text-navy shadow-lg lg:bottom-4 lg:right-4">
    {isLocal ? 'Test database' : 'Example data'}
    <Link to="/admin" className="inline-flex min-h-11 items-center px-2 underline underline-offset-4">Admin</Link>
    {isDemo && <button type="button" onClick={stopDemo} className="min-h-11 px-2 underline underline-offset-4">Turn off</button>}
  </div>
));

export default DemoBanner;
