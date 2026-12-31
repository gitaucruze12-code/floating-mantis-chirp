import React from 'react';
import CreditedPhoto from '@/components/site/CreditedPhoto';
import PageHero from '@/components/site/PageHero';
import PromoBanner from '@/components/site/PromoBanner';
import SectionHeading from '@/components/site/SectionHeading';
import SitePage from '@/components/site/SitePage';
import { photoUrl } from '@/data/photos';
import shopImage from '@/assets/images/home/shop.jpg';

const criteria = [
  ['Registered business', 'Legally registered to operate in Kenya.'],
  ['Honest photos', 'Clear pictures that show the real place.'],
  ['Someone who answers', 'A working phone number and quick replies.'],
  ['Good for Watamu', 'Local jobs, local suppliers or care for nature.'],
  ['A good name', 'A fair record with past guests.'],
];

// Shown after the first picture at the top of the page.
const heroPhotos = [
  { image: photoUrl('dhow'), alt: 'A dhow under sail' },
  { image: photoUrl('festival'), alt: 'A dancer in a white skirt' },
  { image: photoUrl('tuktuk'), alt: 'A tuk-tuk on a village road' },
  { image: photoUrl('turtle-beach'), alt: 'A turtle on the sand' },
];

const AboutPage = () => (
  <SitePage>
    <PageHero title="The coast, made personal" text="Adventra connects travellers with Watamu’s people, places and experiences." image={photoUrl('ocean-island')} imageAlt="Blue water and a green shore near Watamu" moreImages={heroPhotos} />
    <section className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 className="font-display text-balance text-4xl leading-tight sm:text-5xl">Why we started</h2>
        <p className="mt-5 text-lg leading-relaxed text-[#33505B]">The best of Watamu is often hard to find online: the family café, the carver by the road, the guide who knows every bird. We bring them together in one calm, reliable place.</p>
        <p className="mt-4 text-lg leading-relaxed text-[#33505B]">We want visits to feel local and informed, and we want more of what visitors spend to stay in the village.</p>
      </div>
      <CreditedPhoto name="craft-stall" alt="Craft stall with bags, masks and drums on a Watamu street" caption="A craft stall in Watamu" className="aspect-[4/3]" />
    </section>
    <section>
      <SectionHeading title="What we ask of every business" text="To be listed on Adventra" />
      <ol className="divide-y divide-[#E4DCCB] border-y border-[#E4DCCB]">
        {criteria.map(([title, text]) => <li key={title} className="grid gap-1 py-5 sm:grid-cols-[1fr_1.6fr] sm:items-baseline"><h3 className="text-xl font-bold">{title}</h3><p className="text-lg text-[#4F6670]">{text}</p></li>)}
      </ol>
    </section>
    <PromoBanner title="Do you run a place in Watamu?" text="Join us and be found by visitors." action="List your business" to="/advertise" image={shopImage} imageAlt="Hand-carved figures at a craft stall" tone="sand" />
  </SitePage>
);

export default AboutPage;
