import React, { useState } from 'react';
import FilterChips from '@/components/site/FilterChips';
import { type Listing } from '@/components/site/ListingCard';
import ListingGrid from '@/components/site/ListingGrid';
import PageHero from '@/components/site/PageHero';
import PromoBanner from '@/components/site/PromoBanner';
import SectionHeading from '@/components/site/SectionHeading';
import SitePage from '@/components/site/SitePage';
import { venues } from '@/data/watamuData';
import { photoUrl } from '@/data/photos';
import wageniImage from '@/assets/images/home/wageni.jpg';

const homes = venues.filter((venue) => venue.category === 'realestate');
const kinds = ['All', ...new Set(homes.map((home) => home.subCategory ?? 'Home'))];
const kindNames: Record<string, string> = { All: 'All homes', AirBNBs: 'Airbnb' };
const budgets = [
  { value: 'Any', label: 'Any budget' },
  { value: 'Budget', label: 'Budget' },
  { value: 'Mid', label: 'Mid-range' },
  { value: 'Premium', label: 'Premium' },
];

// Shown after the first picture at the top of the page.
const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=1600`;
const heroPhotos = [
  { image: unsplash('1502672260266-1c1ef2d93688'), alt: 'Sitting room full of plants' },
  { image: unsplash('1493809842364-78817add7ffb'), alt: 'Apartment with a blue sofa and tall windows' },
  { image: photoUrl('beach-loungers'), alt: 'Quiet beach near Watamu' },
  { image: unsplash('1522708323590-d24dbb6b0267'), alt: 'Studio with a dining table and red chairs' },
];

const WageniPage = () => {
  const [kind, setKind] = useState('All');
  const [budget, setBudget] = useState('Any');

  const listings: Listing[] = homes
    .filter((home) => (kind === 'All' || home.subCategory === kind) && (budget === 'Any' || home.priceRange === budget))
    .map((home) => ({
      title: home.name,
      label: kindNames[home.subCategory ?? ''] ?? home.subCategory ?? 'Home',
      detail: home.description,
      note: 'Price on request',
      image: home.image ?? '',
      path: `/venue/${home.id}`,
    }));

  return (
    <SitePage>
      <PageHero title="Stay like you live here" text="Studios, apartments and villas, for a weekend or a season." image={wageniImage} imageAlt="Bright bedroom with a view of palm trees" moreImages={heroPhotos} />
      <section>
        <SectionHeading title="Find your home in Watamu" text="Example listings while owners join. Photos are illustrations." />
        <div className="mb-8 space-y-3">
          <FilterChips label="Kind of home" options={kinds.map((value) => ({ value, label: kindNames[value] ?? value }))} value={kind} onChange={setKind} />
          <FilterChips label="Budget" options={budgets} value={budget} onChange={setBudget} />
        </div>
        <ListingGrid listings={listings} empty="No home matches both choices yet." onClear={() => { setKind('All'); setBudget('Any'); }} />
      </section>
      <PromoBanner title="Looking to rent or buy a villa?" text="See larger homes with pools and sea views." action="Go to Property" to="/category/accommodation" image={photoUrl('watamu-beach')} imageAlt="Homes above a sandy bay" tone="sand" />
    </SitePage>
  );
};

export default WageniPage;
