import React from 'react';
import { photoUrl } from '@/data/photos';
import EnquiryForm, { Field, SelectField } from '@/components/site/EnquiryForm';
import PageHero from '@/components/site/PageHero';
import SitePage from '@/components/site/SitePage';
import shopImage from '@/assets/images/home/shop-large.jpg';

const reasons = [
  ['Be found', 'Visitors search by what they want to do, and your page comes up.'],
  ['Be trusted', 'Clear details and honest photos help guests choose you.'],
  ['Be reached', 'Guests can message you straight from your page.'],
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
    <EnquiryForm title="List your business" text="Tell us about your place and we’ll help you set up its page." action="Send application" detailsLabel="What makes it special?">
      <Field label="Business name" name="business" required autoComplete="organization" />
      <SelectField label="Type of business" options={['Restaurant or bar', 'Place to stay', 'Safari, tours or ocean', 'Shop or maker', 'Local service', 'Community group']} />
      <Field label="Your name" name="name" required autoComplete="name" />
      <Field label="Phone or WhatsApp" name="phone" type="tel" required autoComplete="tel" placeholder="+254" />
    </EnquiryForm>
  </SitePage>
);

export default AdvertisePage;
