import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Heart, MapPin, MessageCircle } from 'lucide-react';
import { type Listing } from '@/components/site/ListingCard';
import ListingGrid from '@/components/site/ListingGrid';
import Reviews from '@/components/site/Reviews';
import SectionHeading from '@/components/site/SectionHeading';
import SitePage from '@/components/site/SitePage';
import { venues, type Venue } from '@/data/watamuData';
import { isUploaded } from '@/cms/content';
import { useSavedPlaces } from '@/hooks/useSavedPlaces';

const budgets = { Budget: 'Budget-friendly', Mid: 'Mid-range', Premium: 'Premium' };

const toListing = (item: Venue): Listing => ({
  title: item.name, label: item.subCategory ?? budgets[item.priceRange], detail: item.description, image: item.image ?? '', path: `/venue/${item.id}`,
});

const VenueDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { saved, toggleSaved } = useSavedPlaces();
  const venue = venues.find((item) => item.id === id);

  if (!venue) {
    return (
      <SitePage>
        <div className="py-20 text-center">
          <h1 className="font-display text-5xl">We can’t find that place</h1>
          <Link to="/home" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-gold px-7 font-bold text-ink">Go to the main page</Link>
        </div>
      </SitePage>
    );
  }

  const path = `/venue/${venue.id}`;
  const isSaved = saved.includes(path);
  const similar = venues.filter((item) => item.category === venue.category && item.id !== venue.id).slice(0, 4);

  return (
    <SitePage>
      <article className="grid gap-8 pt-2 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-12">
        <img src={venue.image?.replace(/w=\d+/, 'w=1400')} alt="" className="h-[300px] w-full rounded-2xl object-cover sm:h-[440px] lg:h-[520px]" />
        <div>
          <p className="font-semibold text-[#7A5410]">{[venue.subCategory ?? venue.vibe, budgets[venue.priceRange]].filter(Boolean).join(' · ')}</p>
          <h1 className="font-display mt-1 text-balance text-[42px] leading-[1.05] sm:text-6xl">{venue.name}</h1>
          <p className="mt-4 text-xl leading-relaxed">{venue.description}</p>
          <p className="mt-4 text-lg font-semibold">Price on request</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`https://wa.me/${venue.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gold px-7 font-bold text-ink"><MessageCircle size={19} /> Ask on WhatsApp</a>
            <button type="button" aria-pressed={isSaved} onClick={() => toggleSaved(path)} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-navy/40 px-7 font-bold"><Heart size={19} className={isSaved ? 'fill-[#B8452B] text-[#B8452B]' : ''} />{isSaved ? 'Saved' : 'Save'}</button>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${venue.name} Watamu`)}`} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-navy/40 px-7 font-bold"><MapPin size={19} /> Map</a>
          </div>
          {!isUploaded(venue.image) && <p className="mt-4 text-sm text-[#4F6670]">The photo is an illustration, not this exact place.</p>}
        </div>
      </article>
      <Reviews places={[{ subject: path, place: venue.name }]} />
      {similar.length > 0 && <section><SectionHeading title="Similar places" /><ListingGrid listings={similar.map(toListing)} empty="" /></section>}
    </SitePage>
  );
};

export default VenueDetail;
