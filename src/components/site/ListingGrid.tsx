import React from 'react';
import ListingCard, { type Listing } from '@/components/site/ListingCard';
import { useSavedPlaces } from '@/hooks/useSavedPlaces';

interface ListingGridProps {
  listings: Listing[];
  empty: string;
  onClear?: () => void;
  savedPlaces?: ReturnType<typeof useSavedPlaces>;
}

const ListingGrid = ({ listings, empty, onClear, savedPlaces }: ListingGridProps) => {
  const own = useSavedPlaces();
  const { saved, toggleSaved } = savedPlaces ?? own;

  if (!listings.length) {
    return (
      <div className="rounded-2xl bg-panel px-6 py-10 text-center">
        <p className="text-lg">{empty}</p>
        {onClear && <button type="button" onClick={onClear} className="mt-4 min-h-11 rounded-full bg-navy px-6 font-semibold text-white">Show everything</button>}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 md:grid-cols-3 lg:grid-cols-4">
      {listings.map((listing) => (
        <ListingCard key={listing.path} listing={listing} saved={saved.includes(listing.path)} onToggleSaved={() => toggleSaved(listing.path)} />
      ))}
    </div>
  );
};

export default ListingGrid;
