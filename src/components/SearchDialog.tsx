import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { propertyListings } from '@/data/propertyData';
import { safariDestinations } from '@/data/safariDestinations';
import { shopListings } from '@/data/shopLocalData';
import { tastyVenues } from '@/data/tastyData';
import { venues } from '@/data/watamuData';

interface SearchEntry {
  name: string;
  section: string;
  path: string;
  text: string;
}

const entry = (name: string, section: string, path: string, ...extra: string[]): SearchEntry => ({
  name, section, path, text: [name, section, ...extra].join(' ').toLowerCase(),
});

const venueSections: Record<string, string> = { bars: 'Vibe' };

const entries: SearchEntry[] = [
  entry('Property & Accommodation', 'Page', '/category/accommodation', 'villa house rent sale'),
  entry('Wageni Stay', 'Page', '/wageni', 'villa apartment airbnb studio'),
  entry('Safari & Blue', 'Page', '/category/safari', 'wildlife tours excursions ocean water sports fishing diving'),
  entry('Vibe', 'Page', '/category/bars', 'bars nightlife music'),
  entry('Tasty', 'Page', '/category/restaurants', 'restaurants food dining'),
  entry('Shop Local', 'Page', '/category/shops', 'market crafts services'),
  entry('Heart', 'Page', '/category/local', 'community culture heritage people history giriama swahili bajuni welfare'),
  entry('Saved places', 'Page', '/dashboard', 'favourites hearts trip'),
  entry('Directory', 'Page', '/directory', 'emergency tide map'),
  ...propertyListings.map((item) => entry(item.name, 'Property', `/category/accommodation/${item.id}`, item.type, item.area, item.description)),
  ...safariDestinations.map((item) => entry(item.name, item.type === 'ocean' ? 'Ocean' : item.type === 'safari' ? 'Safari' : 'Day trip', `/category/safari/${item.slug}`, item.overview, ...item.highlights)),
  ...tastyVenues.map((item) => entry(item.name, 'Tasty', `/category/restaurants/${item.slug}`, item.knownFor, ...item.filters)),
  ...shopListings.map((item) => entry(item.name, 'Shop Local', `/category/shops/detail/${item.id}`, item.seller, item.category, item.location)),
  ...venues.filter((item) => item.category === 'realestate')
    .map((item) => entry(item.name, 'Wageni Stay', '/wageni', item.subCategory ?? '', item.description)),
  ...venues.filter((item) => item.category in venueSections)
    .map((item) => entry(item.name, venueSections[item.category], `/venue/${item.id}`, item.vibe ?? '', item.description)),
];

const SearchDialog = ({ className, children }: { className?: string; children?: React.ReactNode }) => {
  const [query, setQuery] = useState('');
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = words.length
    ? entries.filter((item) => words.every((word) => item.text.includes(word))).slice(0, 20)
    : entries.filter((item) => item.section === 'Page');

  return (
    <Dialog onOpenChange={(open) => { if (open) setQuery(''); }}>
      <DialogTrigger aria-label="Search" className={className}>{children ?? <Search size={20} />}</DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="top-4 z-[90] max-h-[80svh] w-[calc(100%-2rem)] translate-y-0 grid-rows-[auto_auto_1fr] overflow-hidden rounded-2xl bg-ivory text-navy sm:top-20"
      >
        <DialogTitle>Search Adventra</DialogTitle>
        <input
          type="search"
          autoFocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Search places, food, safaris and shops"
          placeholder="Try seafood, villa or elephant"
          className="h-12 w-full rounded-xl border border-navy/30 px-4 text-base placeholder:text-slate-500"
        />
        <ul className="min-h-0 overflow-y-auto" aria-live="polite">
          {results.map((item) => (
            <li key={`${item.section}-${item.name}-${item.path}`} className="border-b border-slate-200 last:border-0">
              <Link to={item.path} className="flex min-h-12 items-center justify-between gap-4 px-2 py-2 hover:bg-slate-100">
                <span className="font-semibold">{item.name}</span>
                <span className="shrink-0 text-sm text-slate-600">{item.section}</span>
              </Link>
            </li>
          ))}
          {results.length === 0 && <li className="px-2 py-4 text-slate-600">No matches for “{query.trim()}”.</li>}
        </ul>
      </DialogContent>
    </Dialog>
  );
};

export default SearchDialog;
