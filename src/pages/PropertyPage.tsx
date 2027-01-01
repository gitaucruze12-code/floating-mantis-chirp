import React, { useState } from 'react';
import { photoUrl } from '@/data/photos';
import { Link, useParams } from 'react-router-dom';
import { BedDouble, Heart, MapPin, Users } from 'lucide-react';
import FilterChips from '@/components/site/FilterChips';
import ListingGrid from '@/components/site/ListingGrid';
import LandShowcase from '@/components/site/LandShowcase';
import PageHero from '@/components/site/PageHero';
import RequestForm from '@/components/site/RequestForm';
import Reviews from '@/components/site/Reviews';
import SectionHeading from '@/components/site/SectionHeading';
import SitePage from '@/components/site/SitePage';
import { budgetNames, getPropertyListing, hasOffer, propertyListings, rooms, statusLabel, toPropertyCard, type Budget, type PropertyPurpose } from '@/data/propertyData';
import ContactCard from '@/components/property/ContactCard';
import { amenityIcon } from '@/data/amenities';
import type { RequestType } from '@/data/requestTypes';
import { isUploaded } from '@/cms/content';
import { convertPrices } from '@/lib/money';
import { useSavedPlaces } from '@/hooks/useSavedPlaces';

const PAGE = '/category/accommodation';
const heroImage = 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=84&w=1600';
const requestChoices: RequestType[] = ['stay', 'viewing', 'buy-home', 'buy-land', 'sell-land', 'land-question', 'list-home'];

const budgetChoices: ReadonlyArray<{ value: 'Any' | Budget; label: string }> = [
  { value: 'Any', label: 'Any budget' },
  ...(['Budget', 'Mid', 'Premium'] as const).map((value) => ({ value, label: budgetNames[value] })),
];
const kinds = [...new Set(propertyListings.map((item) => item.type))];

const PropertyDetail = ({ id }: { id: string }) => {
  const { saved, toggleSaved } = useSavedPlaces();
  const property = getPropertyListing(id);

  if (!property) {
    return (
      <SitePage>
        <div className="py-20 text-center">
          <h1 className="font-display text-5xl">This home isn’t listed</h1>
          <Link to={PAGE} className="mt-6 inline-flex min-h-12 items-center rounded-full bg-gold px-7 font-bold text-ink">See all homes</Link>
        </div>
      </SitePage>
    );
  }

  const path = `${PAGE}/${property.id}`;
  const sold = property.status === 'Sold';
  const offer = hasOffer(property);
  const isSaved = saved.includes(path);
  return (
    <SitePage>
      <article>
        <Link to={PAGE} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">All homes</Link>
        <h1 className="font-display mb-5 text-[42px] leading-[1.05] sm:text-6xl">{property.name}</h1>
        <p className="mb-4 flex flex-wrap gap-2 font-bold">
          {offer && <span className="rounded-full bg-gold px-4 py-1 text-ink">On offer</span>}
          <span className={`rounded-full px-4 py-1 ${sold || property.status === 'Booked' ? 'bg-navy text-white' : 'bg-sand'}`}>{statusLabel(property)}</span>
        </p>
        {property.photos.length > 0 && (
          <div className="grid grid-cols-3 gap-2 overflow-hidden rounded-2xl md:grid-cols-4">
            {property.photos.map((photo, index) => (
              <img key={photo} src={photo} alt={index === 0 ? `View of ${property.name}` : ''} loading={index > 3 ? 'lazy' : undefined} className={index === 0 ? 'col-span-3 h-[280px] w-full object-cover md:col-span-4 md:h-[440px]' : 'h-24 w-full object-cover md:h-40'} />
            ))}
          </div>
        )}
        {!isUploaded(property.photos[0]) && <p className="mt-2 text-sm text-[#4F6670]">These are example photos. Ask for current pictures before you book.</p>}
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="flex flex-wrap gap-x-6 gap-y-2 text-lg font-semibold">
              {Boolean(property.bedrooms) && <span className="flex items-center gap-2"><BedDouble size={20} className="text-[#7A5410]" />{rooms(property.bedrooms!)}</span>}
              {Boolean(property.guests) && <span className="flex items-center gap-2"><Users size={20} className="text-[#7A5410]" />Up to {property.guests} guests</span>}
              <span className="flex items-center gap-2"><MapPin size={20} className="text-[#7A5410]" />{property.area}</span>
            </p>
            <p className="mt-5 text-xl leading-relaxed">{property.description}</p>
            <h2 className="font-display mt-9 text-3xl">What it offers</h2>
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">{property.amenities.map((item) => { const Icon = amenityIcon(item); return <li key={item} className="flex items-center gap-3 rounded-xl bg-panel px-4 py-3 font-semibold"><Icon size={22} className="shrink-0 text-[#7A5410]" aria-hidden="true" />{item}</li>; })}</ul>
          </div>
          <aside id="contact" className="h-max space-y-4 rounded-2xl bg-sand p-5 sm:p-6">
            {offer && property.offerText
              ? <><p className="text-[#4F6670] line-through">{convertPrices(property.price)}</p><p className="font-display text-3xl">{convertPrices(property.offerText)}</p></>
              : <p className="font-display text-3xl">{convertPrices(property.price)}</p>}
            {property.status === 'Booked' && <p className="font-semibold">Booked at the moment. Ask about other dates.</p>}
            {sold
              ? <p className="font-semibold">This home has been sold.</p>
              : <ContactCard key={property.id} property={property} path={path} />}
            <button type="button" aria-pressed={isSaved} onClick={() => toggleSaved(path)} className="mx-auto flex min-h-11 items-center gap-1.5 rounded-full border border-navy/30 px-4 text-sm font-semibold"><Heart size={16} className={isSaved ? 'fill-[#B8452B] text-[#B8452B]' : ''} />{isSaved ? 'Saved' : 'Save'}</button>
          </aside>
        </div>
      </article>
      <Reviews places={[{ subject: path, place: property.name }]} />
    </SitePage>
  );
};

const purposes: ReadonlyArray<{ value: 'All' | PropertyPurpose; label: string }> = [
  { value: 'All', label: 'All' }, { value: 'Rent', label: 'To rent' }, { value: 'Sale', label: 'For sale' },
];
const selectClass = 'min-h-11 rounded-full border border-navy/30 bg-ivory px-4 font-semibold';

// Shown after the first picture at the top of the page.
const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=1600`;
const heroPhotos = [
  { image: unsplash('1600607687939-ce8a6c25118c'), alt: 'Bright living room open to a terrace' },
  { image: photoUrl('watamu-beach'), alt: 'White sand along the Watamu coast' },
  { image: unsplash('1600585154340-be6161a56a0c'), alt: 'Modern house under a large tree' },
  { image: unsplash('1600210492486-724fe5c67fb0'), alt: 'Sunny sitting room with leather chairs' },
];

const PropertyPage = () => {
  const { id } = useParams<{ id?: string }>();
  const [purpose, setPurpose] = useState<'All' | PropertyPurpose>('All');
  const [type, setType] = useState('Any');
  const [budget, setBudget] = useState<'Any' | Budget>('Any');
  const [bedrooms, setBedrooms] = useState(0);
  const [pool, setPool] = useState(false);
  const [request, setRequest] = useState<RequestType>('stay');
  const [seaView, setSeaView] = useState(false);
  const [offers, setOffers] = useState(false);

  if (id) return <PropertyDetail key={id} id={id} />;

  const listings = propertyListings.filter((item) =>
    (purpose === 'All' || item.purpose === purpose) && (budget === 'Any' || (item.priceRange ?? 'Mid') === budget)
    && (type === 'Any' || item.type === type) && (item.bedrooms ?? 0) >= bedrooms
    && (!pool || item.pool) && (!seaView || item.seaView) && (!offers || hasOffer(item))).map(toPropertyCard);
  const clear = () => { setPurpose('All'); setBudget('Any'); setType('Any'); setBedrooms(0); setPool(false); setSeaView(false); setOffers(false); };

  return (
    <SitePage>
      <PageHero title="Own the view. Live the coast." text="Villas, apartments and studios in Watamu, to stay, rent or buy." image={heroImage} imageAlt="White villa beside a swimming pool" moreImages={heroPhotos} />
      <section id="homes" className="scroll-mt-6">
        <SectionHeading title="Homes" text="Photos are examples until owners send their own" />
        <div className="mb-8 space-y-3">
          <FilterChips label="Rent or buy" options={purposes} value={purpose} onChange={(value) => setPurpose(value)} />
          <FilterChips label="Budget" options={budgetChoices} value={budget} onChange={(value) => setBudget(value)} />
          <div className="flex flex-wrap gap-2">
            <select aria-label="Type of home" value={type} onChange={(event) => setType(event.target.value)} className={selectClass}><option value="Any">Any type</option>{kinds.map((kind) => <option key={kind}>{kind}</option>)}</select>
            <select aria-label="Bedrooms" value={bedrooms} onChange={(event) => setBedrooms(Number(event.target.value))} className={selectClass}><option value={0}>Any bedrooms</option>{[1, 2, 3, 4, 5].map((count) => <option key={count} value={count}>{count}+ bedrooms</option>)}</select>
            {([['Pool', pool, setPool], ['Sea view', seaView, setSeaView], ['On offer', offers, setOffers]] as const).map(([label, on, set]) => (
              <button key={label} type="button" aria-pressed={on} onClick={() => set(!on)} className={`min-h-11 rounded-full border px-5 font-semibold ${on ? 'border-navy bg-navy text-white' : 'border-navy/30'}`}>{label}</button>
            ))}
          </div>
        </div>
        <ListingGrid listings={listings} empty="No home matches all of that yet." onClear={clear} />
      </section>
      <section id="lands" className="scroll-mt-6">
        <SectionHeading title="LANDS" text="Sell your plot or find the right one" />
        <LandShowcase onAsk={setRequest} />
      </section>
      <RequestForm title="Tell us what you need" text="Rent, buy, sell or list. Choose one and answer a few questions." types={requestChoices} type={request} onType={setRequest} />
    </SitePage>
  );
};

export default PropertyPage;
