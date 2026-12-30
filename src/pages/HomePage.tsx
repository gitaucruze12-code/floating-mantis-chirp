import React from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import Footer from '@/components/Footer';
import SearchDialog from '@/components/SearchDialog';
import ListingCard, { type Listing } from '@/components/site/ListingCard';
import PhotoTile from '@/components/site/PhotoTile';
import PromoBanner from '@/components/site/PromoBanner';
import Reviews from '@/components/site/Reviews';
import ScrollRow from '@/components/site/ScrollRow';
import SiteHeader from '@/components/site/SiteHeader';
import { photoUrl, smallPhotoUrl } from '@/data/photos';
import { propertyListings } from '@/data/propertyData';
import { getSafariDestination } from '@/data/safariDestinations';
import { tastyVenues } from '@/data/tastyData';
import { useSavedPlaces } from '@/hooks/useSavedPlaces';
import blueImage from '@/assets/images/home/blue.jpg';
import emmanuelImage from '@/assets/images/home/emmanuel.jpg';
import kellyImage from '@/assets/images/home/kelly.jpg';
import shopImage from '@/assets/images/home/shop.jpg';
import tastyImage from '@/assets/images/home/tasty.jpg';
import vibeImage from '@/assets/images/home/vibe.jpg';
import wageniImage from '@/assets/images/home/wageni.jpg';

const smaller = (url: string) => url.replace(/w=\d+/, 'w=700');

const sections = [
  { title: 'Safari & Blue', note: 'Wildlife, reefs and day trips', image: photoUrl('dhow'), path: '/category/safari', wide: true },
  { title: 'Property', note: 'Villas to rent or buy', image: photoUrl('watamu-beach'), path: '/category/accommodation' },
  { title: 'Wageni Stay', note: 'Homes and apartments', image: wageniImage, path: '/wageni' },
  { title: 'Vibe', note: 'Bars and nightlife', image: vibeImage, path: '/category/bars' },
  { title: 'Tasty', note: 'Places to eat', image: tastyImage, path: '/category/restaurants' },
  { title: 'Shop Local', note: 'Crafts and services', image: shopImage, path: '/category/shops' },
  { title: 'Heart', note: 'People and culture', image: smallPhotoUrl('hando'), path: '/category/local' },
];

const stays: Listing[] = propertyListings.map((item) => ({
  title: item.name,
  label: item.purpose === 'Rent' ? `${item.type} to rent` : `${item.type} for sale`,
  detail: [
    `${item.bedrooms} ${item.bedrooms === 1 ? 'bedroom' : 'bedrooms'}`,
    item.pool && 'Pool',
    item.seaView && 'Sea view',
    item.area,
  ].filter(Boolean).join(' · '),
  note: item.price,
  image: smaller(item.photos[0] ?? ''),
  path: `/category/accommodation/${item.id}`,
}));

const tripSlugs = ['safari-blue', 'amboseli', 'turtle-conservation-visit', 'gede-ruins', 'scuba-diving', 'marafa-hell-s-kitchen', 'whale-watching', 'maasai-mara'];

const trips: Listing[] = tripSlugs.flatMap((slug) => {
  const item = getSafariDestination(slug);
  return item ? [{
    title: item.name,
    label: item.type === 'safari' ? 'Safari' : item.type === 'ocean' ? 'Ocean' : 'Day trip',
    detail: item.highlights.join(', '),
    image: item.cardImage,
    path: `/category/safari/${slug}`,
  }] : [];
});

const food: Listing[] = tastyVenues.slice(0, 8).map((item) => ({
  title: item.name,
  label: item.filters.join(' · '),
  detail: item.knownFor,
  image: smaller(item.image),
  path: `/category/restaurants/${item.slug}`,
}));

const allListings = [...stays, ...trips, ...food];

// Shown one after another in the "Find your Watamu" banner, after the turquoise bay.
const watamuPhotos = [
  { image: photoUrl('dhow-sunset'), alt: 'A dhow sailing at sunset' },
  { image: photoUrl('watamu-rock'), alt: 'Watamu beach and its rock islands' },
  { image: photoUrl('reef-fish'), alt: 'A bright fish on the reef' },
  { image: tastyImage, alt: 'Friends laughing around a dinner table' },
  { image: photoUrl('marafa'), alt: 'Orange canyon walls at Marafa' },
];

const reviewPlaces = [
  { subject: '/home', place: 'Watamu' },
  ...allListings.map((listing) => ({ subject: listing.path, place: listing.title })),
];

const people = [
  { name: 'Emmanuel Gitau', role: 'Founder and developer', text: 'Building one welcoming place for travellers, local businesses and creators.', image: emmanuelImage },
  { name: 'Director Kelly', role: 'Photography and film', text: 'Creating the pictures that make people want to visit.', image: kellyImage },
];

interface RowProps {
  title: string;
  text: string;
  listings: Listing[];
  more?: { label: string; path: string };
  saved: string[];
  onToggleSaved: (path: string) => void;
}

const ListingRow = ({ title, text, listings, more, saved, onToggleSaved }: RowProps) => (
  <section>
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        <h2 className="font-display text-3xl leading-tight">{title}</h2>
        <p className="text-[#4F6670]">{text}</p>
      </div>
      {more && <Link to={more.path} className="shrink-0 py-2 font-semibold underline underline-offset-4">{more.label}</Link>}
    </div>
    <ScrollRow label={title}>
      {listings.map((listing) => (
        <ListingCard
          key={listing.path}
          listing={listing}
          saved={saved.includes(listing.path)}
          onToggleSaved={() => onToggleSaved(listing.path)}
        />
      ))}
    </ScrollRow>
  </section>
);

const HomePage = () => {
  const { saved, toggleSaved } = useSavedPlaces();
  const savedListings = allListings.filter((listing) => saved.includes(listing.path));
  const rowProps = { saved, onToggleSaved: toggleSaved };

  return (
    <>
      <SiteHeader />
      <main className="overflow-x-clip bg-page pb-16 text-navy">
        <div className="mx-auto max-w-[1200px] space-y-14 px-4 sm:px-6">
          <div className="space-y-10 pt-10 sm:pt-14">
            <div className="text-center">
              <h1 className="font-display text-[42px] leading-none sm:text-6xl">Where to in Watamu?</h1>
              <SearchDialog className="mx-auto mt-7 flex h-16 w-full max-w-3xl items-center gap-3 rounded-full border border-navy/35 bg-ivory pl-5 pr-2 text-left shadow-[0_4px_18px_rgba(7,59,76,.14)] hover:border-navy">
                <Search size={21} className="shrink-0" aria-hidden="true" />
                <span className="min-w-0 flex-1 truncate text-[#4F6670]">Stays, food, safaris, shops</span>
                <span className="inline-flex h-12 items-center rounded-full bg-gold px-6 font-bold text-ink">Search</span>
              </SearchDialog>
            </div>
            <PromoBanner
              title="Find your Watamu"
              text="Clear water, wild places and good food, all in one local guide."
              action="Start exploring"
              to="#explore"
              image={blueImage}
              imageAlt="Boats in a clear turquoise bay"
              moreImages={watamuPhotos}
            />
          </div>

          {savedListings.length > 0 && (
            <ListingRow title="Your saved places" text="Kept on this device" listings={savedListings} {...rowProps} />
          )}

          <section id="explore" className="scroll-mt-6">
            <h2 className="font-display text-3xl leading-tight">Explore by interest</h2>
            <p className="mb-5 text-[#4F6670]">Whatever brings you to the coast</p>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
              {sections.map((section) => <PhotoTile key={section.path} {...section} />)}
            </div>
          </section>

          <ListingRow title="Places to stay" text="Villas and apartments around Watamu" listings={stays} more={{ label: 'See all', path: '/category/accommodation' }} {...rowProps} />

          <PromoBanner
            tone="sand"
            title="Support local makers"
            text="Carvings, beadwork, baskets and trusted services from people around you."
            action="Shop local"
            to="/category/shops"
            image={shopImage}
            imageAlt="Hand-carved figures and beaded sandals at a craft stall"
          />

          <ListingRow title="Safari and ocean" text="From the reef to Kilimanjaro views" listings={trips} more={{ label: 'See all', path: '/category/safari' }} {...rowProps} />
          <ListingRow title="Eat and drink" text="Seafood, pasta, curry and gelato" listings={food} more={{ label: 'See all', path: '/category/restaurants' }} {...rowProps} />

          <PromoBanner
            title="Meet the people of Watamu"
            text="Giriama dancers, Bajuni fishers and a town with a thousand years of history."
            action="Read their story"
            to="/category/local"
            image={photoUrl('dance')}
            imageAlt="Laughing dancers in beads and printed wraps"
          />

          <Reviews everyPlace title="What visitors say" places={reviewPlaces} />

          <section>
            <div className="mb-5 flex items-end justify-between gap-4">
              <h2 className="font-display text-3xl leading-tight">People behind the place</h2>
              <Link to="/blog" className="shrink-0 py-2 font-semibold underline underline-offset-4">Read more</Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {people.map((person) => (
                <article key={person.name} className="grid grid-cols-[120px_1fr] items-center gap-5 rounded-2xl bg-panel p-3 sm:grid-cols-[180px_1fr]">
                  <img src={person.image} alt={person.name} loading="lazy" className="aspect-[4/5] w-full rounded-xl object-cover" />
                  <div className="pr-2">
                    <h3 className="text-xl font-bold leading-tight">{person.name}</h3>
                    <p className="text-sm font-semibold text-[#7A5410]">{person.role}</p>
                    <p className="mt-2 leading-snug text-[#4F6670]">{person.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <PromoBanner
            title="List your business with Adventra"
            text="Help visitors find your stay, restaurant, tour or shop."
            action="Get listed"
            to="/advertise"
            image={photoUrl('beach-loungers')}
            imageAlt="Coastal homes above a sandy bay"
          />
        </div>
      </main>
      <Footer />
    </>
  );
};

export default HomePage;
