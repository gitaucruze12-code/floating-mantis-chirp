import React, { useState } from 'react';
import { photoUrl } from '@/data/photos';
import FilterChips from '@/components/site/FilterChips';
import { type Listing } from '@/components/site/ListingCard';
import ListingGrid from '@/components/site/ListingGrid';
import PageHero from '@/components/site/PageHero';
import SectionHeading from '@/components/site/SectionHeading';
import SitePage from '@/components/site/SitePage';
import vibeImage from '@/assets/images/home/vibe.jpg';
import { tastyVenues } from '@/data/tastyData';
import { venues } from '@/data/watamuData';

type Mood = 'all' | 'beach' | 'dinner' | 'cocktails';
const moods: ReadonlyArray<{ value: Mood; label: string }> = [
  { value: 'all', label: 'All places' },
  { value: 'beach', label: 'Beach and sunset' },
  { value: 'cocktails', label: 'Cocktails' },
  { value: 'dinner', label: 'Dinner and drinks' },
];

const places = [
  ...venues.filter((item) => item.category === 'bars').map((item) => ({
    listing: { title: item.name, label: 'Bar', detail: item.vibe ?? item.description, image: item.image ?? '', path: `/venue/${item.id}` } as Listing,
    text: `${item.vibe} ${item.description}`.toLowerCase(),
  })),
  ...tastyVenues.filter((item) => item.filters.includes('Drinks')).map((item) => ({
    listing: { title: item.name, label: 'Food and drinks', detail: item.knownFor, note: item.hours, image: item.image, path: `/category/restaurants/${item.slug}` } as Listing,
    text: `${item.knownFor} ${item.description}`.toLowerCase(),
  })),
];

const matches: Record<Mood, RegExp> = { all: /./, beach: /beach|sunset|creek/, cocktails: /cocktail/, dinner: /pizza|pasta|seafood|mezze|curr|dinner/ };

// Shown after the first picture at the top of the page.
const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=1600`;
const heroPhotos = [
  { image: photoUrl('dhow-sunset'), alt: 'A dhow sailing at sunset' },
  { image: unsplash('1559339352-11d035aa65de'), alt: 'Restaurant terrace beside the water' },
  { image: unsplash('1517248135467-4c7edcad34c4'), alt: 'Dark, warmly lit dining room' },
];

const VibePage = () => {
  const [mood, setMood] = useState<Mood>('all');
  const listings = places.filter((item) => matches[mood].test(item.text)).map((item) => item.listing);

  return (
    <SitePage>
      <PageHero title="When the sun goes down" text="Sunset drinks, long dinners and music by the water." image={vibeImage} imageAlt="A crowd dancing under stage lights" moreImages={heroPhotos} />
      <section>
        <SectionHeading title="Where to go tonight" text="Call ahead, because hours change with the season" />
        <div className="mb-7"><FilterChips label="Kind of evening" options={moods} value={mood} onChange={(value) => setMood(value)} /></div>
        <ListingGrid listings={listings} empty="Nothing matches that yet." onClear={() => setMood('all')} />
      </section>
      <section className="grid gap-8 rounded-2xl bg-navy p-6 text-white sm:p-10 md:grid-cols-3">
        {[
          ['Agree the fare first', 'Settle the tuk-tuk price before you get in, and save the driver’s number for the ride home.'],
          ['Skip the dark beach', 'Take a tuk-tuk after dark instead of walking back along the sand.'],
          ['Keep it neighbourly', 'People live beside these bars. Leave quietly and cover up away from the beach.'],
        ].map(([title, text]) => <div key={title}><h3 className="text-xl font-bold">{title}</h3><p className="mt-1 text-lg leading-snug text-white/90">{text}</p></div>)}
      </section>
    </SitePage>
  );
};

export default VibePage;
