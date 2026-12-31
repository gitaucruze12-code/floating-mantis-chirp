import React from 'react';
import { photoUrl } from '@/data/photos';
import PageHero from '@/components/site/PageHero';
import RequestForm from '@/components/site/RequestForm';
import SitePage from '@/components/site/SitePage';
import shopImage from '@/assets/images/home/shop-large.jpg';

const reasons = [
  ['Be found', 'Visitors search by what they want to do, and your page comes up.'],
  ['Be trusted', 'Clear details and honest photos help guests choose you.'],
  ['Be reached', 'Guests send a request from your page, and we follow it up with you.'],
];

// Shown after the first picture at the top of the page.
const heroPhotos = [
  { image: photoUrl('craft-stall'), alt: 'A craft stall on a Watamu street' },
  { image: photoUrl('beach-loungers'), alt: 'Quiet beach near Watamu' },
  { image: photoUrl('tuktuk'), alt: 'A tuk-tuk on a village road' },
];

const AdvertisePage = () => (
  <SitePage>
    <PageHero title="Put your place on the map" text="Restaurants, stays, guides, shops and services in and around Watamu." image={shopImage} imageAlt="Carvings, baskets and beadwork on a craft stall" moreImages={heroPhotos} />
    <section className="grid gap-8 sm:grid-cols-3">
      {reasons.map(([title, text]) => <div key={title} className="border-t-2 border-gold pt-4"><h2 className="font-display text-3xl">{title}</h2><p className="mt-1 text-lg leading-snug text-[#4F6670]">{text}</p></div>)}
    </section>
    <RequestForm title="List your business" text="Tell us about your place and we’ll help you set up its page." types={['business']} />
  </SitePage>
);

export default AdvertisePage;
