import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

export interface Listing {
  title: string;
  label: string;
  detail: string;
  note?: string;
  image: string;
  path: string;
  badges?: string[];
}

interface ListingCardProps {
  listing: Listing;
  saved: boolean;
  onToggleSaved: () => void;
}

const ListingCard = ({ listing, saved, onToggleSaved }: ListingCardProps) => (
  <article className="relative">
    <Link to={listing.path} className="group block">
      <span className="relative block aspect-square overflow-hidden rounded-xl bg-[#E4DCCB]">
        {listing.badges && (
          <span className="absolute bottom-2 left-2 z-10 flex flex-wrap gap-1">
            {listing.badges.map((badge) => <span key={badge} className={`rounded-full px-3 py-1 text-xs font-bold shadow ${badge === 'On offer' ? 'bg-gold text-ink' : badge === 'Sold' || badge === 'Booked' ? 'bg-navy text-white' : 'bg-ivory text-navy'}`}>{badge}</span>)}
          </span>
        )}
        <img src={listing.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </span>
      <span className="mt-3 block text-sm font-semibold text-[#7A5410]">{listing.label}</span>
      <h3 className="text-lg font-bold leading-snug text-navy group-hover:underline">{listing.title}</h3>
      <span className="mt-1 line-clamp-2 text-[15px] leading-snug text-[#4F6670]">{listing.detail}</span>
      {listing.note && <span className="mt-1 block text-[15px] font-semibold text-navy">{listing.note}</span>}
    </Link>
    <button
      type="button"
      onClick={onToggleSaved}
      aria-pressed={saved}
      aria-label={`Save ${listing.title}`}
      className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-ivory text-navy shadow-md"
    >
      <Heart size={20} className={saved ? 'fill-[#B8452B] text-[#B8452B]' : ''} />
    </button>
  </article>
);

export default ListingCard;
