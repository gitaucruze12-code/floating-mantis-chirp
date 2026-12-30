import React, { useState } from 'react';
import { photoUrl } from '@/data/photos';
import { Link, useParams } from 'react-router-dom';
import { BedDouble, Heart, MapPin, Users } from 'lucide-react';
import EnquiryForm, { Field, SelectField } from '@/components/site/EnquiryForm';
import FilterChips from '@/components/site/FilterChips';
import { type Listing } from '@/components/site/ListingCard';
import ListingGrid from '@/components/site/ListingGrid';
import PageHero from '@/components/site/PageHero';
import SectionHeading from '@/components/site/SectionHeading';
import SitePage from '@/components/site/SitePage';
import { getPropertyListing, propertyListings, type PropertyListing, type PropertyPurpose } from '@/data/propertyData';
import { isUploaded } from '@/cms/content';
import { useSavedPlaces } from '@/hooks/useSavedPlaces';

const PAGE = '/category/accommodation';
const heroImage = 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=84&w=1600';
const smaller = (url: string) => url.replace(/w=\d+/, 'w=640');
const rooms = (count: number) => `${count} ${count === 1 ? 'bedroom' : 'bedrooms'}`;

const toListing = (item: PropertyListing): Listing => ({
  title: item.name,
  label: item.purpose === 'Rent' ? `${item.type} to rent` : `${item.type} for sale`,
  detail: [rooms(item.bedrooms), item.pool && 'Pool', item.seaView && 'Sea view'].filter(Boolean).join(' · '),
  note: item.price,
  image: smaller(item.photos[0] ?? ''),
  path: `${PAGE}/${item.id}`,
});

const buyingSteps = [
  ['Search the title', 'Do an official title search before you pay anything.'],
  ['Check the boundaries', 'Have a licensed surveyor confirm the plot on the ground.'],
  ['Confirm the use', 'Ask the authorities what you’re allowed to build.'],
  ['Use your own advocate', 'Never share a lawyer with the seller.'],
];

const enquiry = (property?: string) => (
  <EnquiryForm title={property ? `Ask about ${property}` : 'Tell us what you need'} text={property ? 'Check dates, price or book a viewing.' : 'Book a viewing, find a villa or list a home of your own.'} action="Send enquiry" detailsLabel="Anything else?">
    <SelectField label="I want to" options={property ? ['Ask about dates', 'Book a viewing'] : ['Rent a home', 'Buy a home', 'Buy land', 'List my home or land']} />
    <Field label="Your name" name="name" required autoComplete="name" />
    <Field label="Phone or WhatsApp" name="phone" type="tel" required autoComplete="tel" />
    <Field label="Dates" name="dates" placeholder="For example, 10 to 17 August" />
  </EnquiryForm>
);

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
  const isSaved = saved.includes(path);
  return (
    <SitePage>
      <article>
        <Link to={PAGE} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">All homes</Link>
        <h1 className="font-display mb-5 text-[42px] leading-[1.05] sm:text-6xl">{property.name}</h1>
        <div className="grid grid-cols-3 gap-2 overflow-hidden rounded-2xl md:h-[480px] md:grid-cols-4 md:grid-rows-3">
          {property.photos.slice(0, 4).map((photo, index) => (
            <img key={photo} src={photo} alt={index === 0 ? `Example view of ${property.name}` : ''} className={index === 0 ? 'col-span-3 h-[280px] w-full object-cover md:row-span-3 md:h-full' : 'h-24 w-full object-cover md:h-full'} />
          ))}
        </div>
        {!isUploaded(property.photos[0]) && <p className="mt-2 text-sm text-[#4F6670]">These are example photos. Ask for current pictures before you book.</p>}
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="flex flex-wrap gap-x-6 gap-y-2 text-lg font-semibold">
              <span className="flex items-center gap-2"><BedDouble size={20} className="text-[#7A5410]" />{rooms(property.bedrooms)}</span>
              <span className="flex items-center gap-2"><Users size={20} className="text-[#7A5410]" />Up to {property.guests} guests</span>
              <span className="flex items-center gap-2"><MapPin size={20} className="text-[#7A5410]" />{property.area}</span>
            </p>
            <p className="mt-5 text-xl leading-relaxed">{property.description}</p>
            <h2 className="font-display mt-9 text-3xl">What it offers</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">{property.amenities.map((item) => <li key={item} className="rounded-xl bg-panel px-5 py-4 font-semibold">{item}</li>)}</ul>
          </div>
          <aside className="h-max space-y-4 rounded-2xl bg-navy p-6 text-white sm:p-8">
            <p className="text-white/90">{property.purpose === 'Rent' ? 'To rent' : 'For sale'}</p>
            <p className="font-display text-3xl">{property.price}</p>
            <a href="#enquire" className="flex min-h-12 items-center justify-center rounded-full bg-gold font-bold text-ink">Ask about this home</a>
            <button type="button" aria-pressed={isSaved} onClick={() => toggleSaved(path)} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/50 font-bold"><Heart size={19} className={isSaved ? 'fill-current' : ''} />{isSaved ? 'Saved' : 'Save'}</button>
          </aside>
        </div>
      </article>
      {enquiry(property.name)}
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
  const [bedrooms, setBedrooms] = useState(0);
  const [pool, setPool] = useState(false);
  const [seaView, setSeaView] = useState(false);

  if (id) return <PropertyDetail key={id} id={id} />;

  const listings = propertyListings.filter((item) =>
    (purpose === 'All' || item.purpose === purpose) && (type === 'Any' || item.type === type)
    && item.bedrooms >= bedrooms && (!pool || item.pool) && (!seaView || item.seaView)).map(toListing);
  const clear = () => { setPurpose('All'); setType('Any'); setBedrooms(0); setPool(false); setSeaView(false); };

  return (
    <SitePage>
      <PageHero title="Own the view. Live the coast." text="Villas and apartments in Watamu, to rent or to buy." image={heroImage} imageAlt="White villa beside a swimming pool" moreImages={heroPhotos} />
      <section>
        <SectionHeading title="Homes" text="Photos are examples until owners send their own" />
        <div className="mb-8 space-y-3">
          <FilterChips label="Rent or buy" options={purposes} value={purpose} onChange={(value) => setPurpose(value)} />
          <div className="flex flex-wrap gap-2">
            <select aria-label="Type of home" value={type} onChange={(event) => setType(event.target.value)} className={selectClass}><option value="Any">Any type</option><option>Villa</option><option>Apartment</option></select>
            <select aria-label="Bedrooms" value={bedrooms} onChange={(event) => setBedrooms(Number(event.target.value))} className={selectClass}><option value={0}>Any bedrooms</option>{[1, 2, 3, 4, 5].map((count) => <option key={count} value={count}>{count}+ bedrooms</option>)}</select>
            {([['Pool', pool, setPool], ['Sea view', seaView, setSeaView]] as const).map(([label, on, set]) => (
              <button key={label} type="button" aria-pressed={on} onClick={() => set(!on)} className={`min-h-11 rounded-full border px-5 font-semibold ${on ? 'border-navy bg-navy text-white' : 'border-navy/30'}`}>{label}</button>
            ))}
          </div>
        </div>
        <ListingGrid listings={listings} empty="No home matches all of that yet." onClear={clear} />
      </section>
      <section className="rounded-2xl bg-navy p-6 text-white sm:p-10">
        <h2 className="font-display text-4xl">Buying land? Go slowly.</h2>
        <p className="mt-2 max-w-2xl text-lg text-white/90">We have no plots listed yet. Whoever you buy from, take these four steps, in this order.</p>
        <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {buyingSteps.map(([title, text], index) => <li key={title} className="border-t-2 border-gold pt-4"><h3 className="text-xl font-bold">{index + 1}. {title}</h3><p className="mt-1 leading-snug text-white/90">{text}</p></li>)}
        </ol>
        <p className="mt-8 max-w-3xl text-white/90">Not a Kenyan citizen? You can hold land on a lease of up to 99 years, but not freehold. Ask an advocate about the current law.</p>
      </section>
      {enquiry()}
    </SitePage>
  );
};

export default PropertyPage;
