import React from 'react';
import Footer from '@/components/Footer';
import SiteHeader from '@/components/site/SiteHeader';

// The cream page every section of the site is built on.
const SitePage = ({ children }: { children: React.ReactNode }) => (
  <>
    <SiteHeader />
    <main className="overflow-x-clip bg-page pb-16 text-navy">
      <div className="mx-auto max-w-[1200px] space-y-14 px-4 pt-4 sm:px-6 sm:pt-6 lg:space-y-20">{children}</div>
    </main>
    <Footer />
  </>
);

export default SitePage;
