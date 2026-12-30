import React from 'react';
import { Link } from 'react-router-dom';
import { type Listing } from '@/components/site/ListingCard';
import ListingGrid from '@/components/site/ListingGrid';
import SitePage from '@/components/site/SitePage';
import { propertyListings } from '@/data/propertyData';
import { safariDestinations } from '@/data/safariDestinations';
import { tastyVenues } from '@/data/tastyData';
import { venues } from '@/data/watamuData';
import { useSavedPlaces } from '@/hooks/useSavedPlaces';

const places: Listing[] = [
  ...safariDestinations.map((item) => ({ title: item.name, label: 'Safari & Blue', detail: item.highlights.join(', '), image: item.cardImage, path: `/category/safari/${item.slug}` })),
  ...propertyListings.map((item) => ({ title: item.name, label: 'Property', detail: `${item.type} in ${item.area}`, image: item.photos[0].replace(/w=\d+/, 'w=640'), path: `/category/accommodation/${item.id}` })),
  ...tastyVenues.map((item) => ({ title: item.name, label: 'Tasty', detail: item.knownFor, image: item.image.replace(/w=\d+/, 'w=640'), path: `/category/restaurants/${item.slug}` })),
  ...venues.map((item) => ({ title: item.name, label: item.category === 'bars' ? 'Vibe' : 'Stay', detail: item.description, image: item.image ?? '', path: `/venue/${item.id}` })),
];

const UserDashboard = () => {
  const savedPlaces = useSavedPlaces();
  const listings = places.filter((place) => savedPlaces.saved.includes(place.path));
  return (
    <SitePage>
      <div className="min-h-[50vh] pt-6 sm:pt-10">
        <h1 className="font-display text-[42px] leading-none sm:text-6xl">Your saved places</h1>
        <p className="mb-8 mt-3 text-lg text-[#4F6670]">Tap a heart anywhere on Adventra to keep it here. Your list stays on this device.</p>
        <ListingGrid listings={listings} savedPlaces={savedPlaces} empty="Nothing saved yet." />
        {!listings.length && <div className="mt-6 text-center"><Link to="/home" className="inline-flex min-h-12 items-center rounded-full bg-navy px-7 font-bold text-white">Find places to save</Link></div>}
      </div>
    </SitePage>
  );
};

export default UserDashboard;
