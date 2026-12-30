import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Clock, Heart, MapPin, Search } from 'lucide-react';
import EnquiryForm, { Field } from '@/components/site/EnquiryForm';
import { type Listing } from '@/components/site/ListingCard';
import ListingGrid from '@/components/site/ListingGrid';
import PageHero from '@/components/site/PageHero';
import Reviews from '@/components/site/Reviews';
import SectionHeading from '@/components/site/SectionHeading';
import SitePage from '@/components/site/SitePage';
import tastyImage from '@/assets/images/home/tasty.jpg';
import { getTastyVenue, tastyVenues, type TastyFilter, type TastyVenue } from '@/data/tastyData';
import { isUploaded } from '@/cms/content';
import { useSavedPlaces } from '@/hooks/useSavedPlaces';

const PAGE = '/category/restaurants';
const food = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=300&h=300`;

const cravings: ReadonlyArray<{ value: TastyFilter; label: string; image: string }> = [
  { value: 'All', label: 'Everything', image: food('1414235077428-338989a2e8c0') },
  { value: 'Seafood', label: 'Seafood', image: food('1559339352-11d035aa65de') },
  { value: 'Swahili', label: 'Swahili', image: food('1604329760661-e71dc83f8f26') },
  { value: 'Italian', label: 'Italian', image: food('1579751626657-72bc17010498') },
  { value: 'Indian', label: 'Indian', image: food('1565557623262-b51c2513a641') },
  { value: 'Fine dining', label: 'Fine dining', image: food('1517248135467-4c7edcad34c4') },
  { value: 'Drinks', label: 'Drinks', image: food('1551024506-0bccd828d307') },
  { value: 'Coffee', label: 'Coffee', image: food('1495474472287-4d71bcdd2085') },
  { value: 'Dessert', label: 'Gelato', image: food('1563805042-7684c019e1cb') },
];

const tryFirst = [
  ['Samaki wa kupaka', 'Grilled fish in a thick coconut sauce.'],
  ['Pilau', 'Rice cooked slowly with whole spices.'],
  ['Viazi karai', 'Potatoes fried in batter, with lemon and chilli.'],
  ['Mahamri', 'Soft coconut doughnuts, best with morning tea.'],
];

const toListing = (item: TastyVenue): Listing => ({
  title: item.name,
  label: item.filters.join(' · '),
  detail: item.knownFor,
  note: item.hours,
  image: item.image.replace(/w=\d+/, 'w=640'),
  path: `${PAGE}/${item.slug}`,
});

const RestaurantPage = ({ slug }: { slug: string }) => {
  const { saved, toggleSaved } = useSavedPlaces();
  const venue = getTastyVenue(slug);

  if (!venue) {
    return (
      <SitePage>
        <div className="py-20 text-center">
          <h1 className="font-display text-5xl">We don’t know that table</h1>
          <Link to={PAGE} className="mt-6 inline-flex min-h-12 items-center rounded-full bg-gold px-7 font-bold text-ink">See all restaurants</Link>
        </div>
      </SitePage>
    );
  }

  const path = `${PAGE}/${venue.slug}`;
  const isSaved = saved.includes(path);
  const similar = tastyVenues.filter((item) => item.slug !== venue.slug && item.filters.some((filter) => venue.filters.includes(filter))).slice(0, 4);
  return (
    <SitePage>
      <article>
        <Link to={PAGE} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">All restaurants</Link>
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-12">
          <img src={venue.image} alt="" className="h-[300px] w-full rounded-2xl object-cover sm:h-[440px] lg:h-[520px]" />
          <div>
            <p className="font-semibold text-[#7A5410]">{venue.filters.join(' · ')}</p>
            <h1 className="font-display mt-1 text-balance text-[42px] leading-[1.05] sm:text-6xl">{venue.name}</h1>
            <p className="mt-4 text-xl leading-relaxed">{venue.description}</p>
            <p className="mt-5 text-lg"><strong>Known for:</strong> {venue.knownFor}</p>
            <p className="mt-2 flex items-start gap-2 text-lg"><Clock size={20} className="mt-1 shrink-0 text-[#7A5410]" />{venue.hours}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${venue.name} Watamu`)}`} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gold px-7 font-bold text-ink"><MapPin size={19} /> Find on the map</a>
              <button type="button" aria-pressed={isSaved} onClick={() => toggleSaved(path)} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-navy/40 px-7 font-bold"><Heart size={19} className={isSaved ? 'fill-[#B8452B] text-[#B8452B]' : ''} />{isSaved ? 'Saved' : 'Save'}</button>
            </div>
            {!isUploaded(venue.image) && <p className="mt-4 text-sm text-[#4F6670]">The photo shows the style of food, not this restaurant.</p>}
          </div>
        </div>
      </article>
      <Reviews places={[{ subject: path, place: venue.name }]} />
      <section>
        <SectionHeading title="In the same mood" />
        <ListingGrid listings={similar.map(toListing)} empty="Nothing similar yet." />
      </section>
    </SitePage>
  );
};

// Shown after the first picture at the top of the page.
const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=1600`;
const heroPhotos = [
  { image: unsplash('1579751626657-72bc17010498'), alt: 'Pizza in front of a wood fire' },
  { image: unsplash('1565557623262-b51c2513a641'), alt: 'Curry with flatbread' },
  { image: unsplash('1559339352-11d035aa65de'), alt: 'Restaurant terrace beside the water' },
  { image: unsplash('1414235077428-338989a2e8c0'), alt: 'A plated dish at a busy table' },
];

const TastyPage = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [filter, setFilter] = useState<TastyFilter>('All');
  const [search, setSearch] = useState('');

  if (slug) return <RestaurantPage key={slug} slug={slug} />;

  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const listings = tastyVenues.filter((venue) => {
    const text = `${venue.name} ${venue.knownFor} ${venue.description} ${venue.filters.join(' ')}`.toLowerCase();
    return (filter === 'All' || venue.filters.includes(filter)) && words.every((word) => text.includes(word));
  }).map(toListing);

  return (
    <SitePage>
      <PageHero title="What are you hungry for?" text="Fish off the boat, coconut and spice, wood-fired pizza and proper gelato." image={tastyImage} imageAlt="Friends laughing around a dinner table" moreImages={heroPhotos}>
        <label className="flex h-14 max-w-xl items-center gap-3 rounded-full bg-ivory px-5 text-navy">
          <Search size={20} className="shrink-0" />
          <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Search restaurants and dishes" placeholder="Try pilau, crab or pizza" className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-[#4F6670]" />
        </label>
      </PageHero>

      <section>
        <div role="group" aria-label="Kind of food" className="-mx-4 mb-10 flex gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:justify-between [&::-webkit-scrollbar]:hidden">
          {cravings.map((item) => (
            <button key={item.value} type="button" aria-pressed={filter === item.value} onClick={() => setFilter(item.value)} className="w-[92px] shrink-0 pt-1 text-center font-semibold leading-tight sm:w-[108px]">
              <img src={item.image} alt="" className={`mx-auto mb-2 h-20 w-20 rounded-full object-cover sm:h-24 sm:w-24 ${filter === item.value ? 'ring-4 ring-gold ring-offset-2' : ''}`} />
              {item.label}
            </button>
          ))}
        </div>
        <SectionHeading title={filter === 'All' ? 'Where to eat' : cravings.find((item) => item.value === filter)?.label ?? ''} text={`${listings.length} ${listings.length === 1 ? 'place' : 'places'}. Hours change, so call ahead.`} />
        <ListingGrid listings={listings} empty="No restaurant matches that." onClear={() => { setFilter('All'); setSearch(''); }} />
      </section>

      <section className="rounded-2xl bg-navy p-6 text-white sm:p-10">
        <h2 className="font-display text-4xl">Eat like the coast</h2>
        <p className="mt-2 text-lg text-white/90">Four dishes to try before you leave.</p>
        <dl className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {tryFirst.map(([dish, text]) => <div key={dish} className="border-t-2 border-gold pt-4"><dt className="text-xl font-bold">{dish}</dt><dd className="mt-1 leading-snug text-white/90">{text}</dd></div>)}
        </dl>
      </section>

      <EnquiryForm title="A chef in your kitchen" text="Dinner at your villa, a birthday, or a table by the sea." action="Ask for a chef" detailsLabel="Food you love, allergies, the occasion">
        <Field label="Your name" name="name" required autoComplete="name" />
        <Field label="Phone or WhatsApp" name="phone" type="tel" required autoComplete="tel" />
        <Field label="Date" name="date" type="date" required />
        <Field label="Guests" name="guests" type="number" min="1" required />
        <Field label="Where in Watamu?" name="location" required wide />
      </EnquiryForm>
    </SitePage>
  );
};

export default TastyPage;
