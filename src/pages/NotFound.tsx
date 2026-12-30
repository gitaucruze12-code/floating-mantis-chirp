import React from 'react';
import { Link } from 'react-router-dom';
import PageHero from '@/components/site/PageHero';
import SitePage from '@/components/site/SitePage';
import { photoUrl } from '@/data/photos';

const NotFound = () => (
  <SitePage>
    <PageHero title="You’ve drifted off the map" text="This page doesn’t exist, or it has moved." image={photoUrl('dhow-sunset')} imageAlt="A dhow sailing at golden hour">
      <Link to="/home" className="inline-flex min-h-12 items-center rounded-full bg-gold px-7 font-bold text-[#06303E]">Go to the main page</Link>
    </PageHero>
  </SitePage>
);

export default NotFound;
