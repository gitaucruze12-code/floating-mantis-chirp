import React from 'react';
import { Outlet } from 'react-router-dom';
import SiteHeader from '@/components/site/SiteHeader';

// Header for pages that do not build their own.
const SiteLayout = () => (
  <>
    <SiteHeader />
    <div className="site-plain"><Outlet /></div>
  </>
);

export default SiteLayout;
