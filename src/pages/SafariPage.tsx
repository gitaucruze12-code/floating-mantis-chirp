import React from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight, Backpack, CalendarDays, Heart, Share2 } from 'lucide-react';
import CreditedPhoto from '@/components/site/CreditedPhoto';
import FilterChips from '@/components/site/FilterChips';
import { type Listing } from '@/components/site/ListingCard';
import ListingGrid from '@/components/site/ListingGrid';
import PhotoSlideshow from '@/components/site/PhotoSlideshow';
import RequestForm from '@/components/site/RequestForm';
import Reviews from '@/components/site/Reviews';
import SectionHeading from '@/components/site/SectionHeading';
import SitePage from '@/components/site/SitePage';
import TripPlanner from '@/components/site/TripPlanner';
import { type PhotoName, photoUrl } from '@/data/photos';
import { getSafariDestination, safariDestinations, type SafariDestination, type SafariDestinationType } from '@/data/safariDestinations';
import { useSavedPlaces } from '@/hooks/useSavedPlaces';

const PAGE = '/category/safari';
type Show = 'all' | SafariDestinationType;

const groups: Record<SafariDestinationType, { title: string; text: string; label: string }> = {
  ocean: { title: 'In the blue', text: 'Reefs, dhows, whales and wind', label: 'Ocean' },
  excursion: { title: 'Day trips from Watamu', text: 'Ruins, canyons, forest and old towns', label: 'Day trip' },
  safari: { title: 'On safari', text: 'Kenya’s parks and wild places', label: 'Safari' },
};

const filters: ReadonlyArray<{ value: Show; label: string }> = [
  { value: 'all', label: 'Everything' },
  { value: 'ocean', label: 'Ocean' },
  { value: 'excursion', label: 'Day trips' },
  { value: 'safari', label: 'Wildlife safaris' },
];

const toListing = (item: SafariDestination): Listing => ({
  title: item.name,
  label: groups[item.type].label,
  detail: item.highlights.join(', '),
  image: item.cardImage,
  path: `${PAGE}/${item.slug}`,
});

// First and last month, counted from January = 1. A season can run past December.
const seasons = [
  { name: 'Diving and snorkelling', from: 11, to: 3, color: '#0E7C93' },
  { name: 'Whale sharks', from: 10, to: 3, color: '#0E7C93' },
  { name: 'Turtle nesting', from: 3, to: 7, color: '#0E7C93' },
  { name: 'Kitesurfing', from: 6, to: 9, color: '#0E7C93' },
  { name: 'Humpback whales', from: 7, to: 10, color: '#0E7C93' },
  { name: 'Mara migration', from: 7, to: 10, color: '#B88207' },
];
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const inSeason = (month: number, from: number, to: number) =>
  from <= to ? month >= from && month <= to : month >= from || month <= to;

const care = [
  ['Look, don’t touch', 'Coral is alive. Standing on it or holding a turtle does real harm.'],
  ['Go with licensed guides', 'They know the tides, the reef channels and the animals.'],
  ['Give wildlife room', 'Never ask a driver or skipper to go closer or to chase.'],
  ['Take everything home', 'Leave shells, coral and litter-free beaches behind you.'],
];

const shareTrip = (items: Listing[]) =>
  `https://wa.me/?text=${encodeURIComponent(`My Watamu trip ideas:\n${items.map((item) => `• ${item.title}`).join('\n')}`)}`;

const DestinationPage = ({ slug }: { slug: string }) => {
  const { saved, toggleSaved } = useSavedPlaces();
  const item = getSafariDestination(slug);

  if (!item) {
    return (
      <SitePage>
        <div className="py-20 text-center">
          <h1 className="font-display text-5xl">We can’t find that trip</h1>
          <Link to={PAGE} className="mt-6 inline-flex min-h-12 items-center rounded-full bg-gold px-7 font-bold text-ink">See all trips</Link>
        </div>
      </SitePage>
    );
  }

  const path = `${PAGE}/${item.slug}`;
  const isSaved = saved.includes(path);
  const others = safariDestinations.filter((other) => other.type === item.type && other.slug !== item.slug).slice(0, 4);

  return (
    <SitePage>
      <article>
        <Link to={`${PAGE}?show=${item.type}`} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">All {groups[item.type].title.toLowerCase()}</Link>
        <h1 className="font-display mb-5 text-balance text-[42px] leading-[1.05] sm:text-6xl">{item.name}</h1>
        {item.photoName
          ? <CreditedPhoto name={item.photoName} alt={item.name} className="h-[300px] sm:h-[440px] lg:h-[520px]" sizes="100vw" />
          : <img src={item.image} alt="" className="h-[300px] w-full rounded-xl object-cover sm:h-[440px] lg:h-[520px]" />}

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="text-xl leading-relaxed">{item.overview}</p>
            <h2 className="font-display mt-9 text-3xl">What you’ll find</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {item.highlights.map((highlight) => <li key={highlight} className="rounded-xl bg-panel px-5 py-4 font-semibold first-letter:uppercase">{highlight}</li>)}
            </ul>
            <h2 className="font-display mt-9 text-3xl">Before you go</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-lg leading-snug marker:text-[#B88207]">
              {item.tips.map((tip) => <li key={tip}>{tip}</li>)}
            </ul>
          </div>
          <aside className="h-max space-y-6 rounded-2xl bg-navy p-6 text-white sm:p-8">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-bold"><CalendarDays size={20} className="text-gold" /> When to go</h2>
              <p className="mt-1 text-white/90">{item.bestTime}</p>
            </div>
            <div>
              <h2 className="flex items-center gap-2 text-lg font-bold"><Backpack size={20} className="text-gold" /> What to carry</h2>
              <p className="mt-1 text-white/90">{item.carry}</p>
            </div>
            <div className="space-y-3">
              <button type="button" aria-pressed={isSaved} onClick={() => toggleSaved(path)} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gold font-bold text-ink">
                <Heart size={19} className={isSaved ? 'fill-current' : ''} /> {isSaved ? 'Saved to my trip' : 'Save to my trip'}
              </button>
              <a href={shareTrip([toListing(item)])} target="_blank" rel="noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/50 font-bold"><Share2 size={18} /> Share on WhatsApp</a>
            </div>
          </aside>
        </div>
      </article>

      <RequestForm title={`Plan ${item.name}`} text="Give us a date and we’ll come back with guides, times and prices." types={['trip']} about={{ path, name: item.name }} />
      <Reviews places={[{ subject: path, place: item.name }]} />

      <section>
        <SectionHeading title="You might also like" />
        <ListingGrid listings={others.map(toListing)} empty="" />
      </section>
    </SitePage>
  );
};

const slidesOf = (...names: PhotoName[]) => names.map((name) => ({ image: photoUrl(name), alt: '' }));
const tilePhotos = {
  ocean: slidesOf('dhow', 'reef-fish', 'whale-shark', 'kitesurf'),
  safari: slidesOf('elephants', 'amboseli', 'samburu', 'nakuru'),
};

const SafariPage = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [params, setParams] = useSearchParams();
  const savedPlaces = useSavedPlaces();

  if (slug) return <DestinationPage slug={slug} />;

  const requested = params.get('show');
  const show: Show = filters.find((item) => item.value === requested)?.value ?? 'all';
  const setShow = (value: Show) => setParams(value === 'all' ? {} : { show: value }, { replace: true });
  const openGroup = (value: Show) => {
    setShow(value);
    document.getElementById('trips')?.scrollIntoView({ behavior: 'smooth' });
  };

  const trip = safariDestinations.map(toListing).filter((item) => savedPlaces.saved.includes(item.path));
  const thisMonth = new Date().getMonth() + 1;
  const visible = (Object.keys(groups) as SafariDestinationType[]).filter((type) => show === 'all' || show === type);

  return (
    <SitePage>
      <section>
        <div className="py-6 text-center sm:py-10">
          <h1 className="font-display text-balance text-[42px] leading-[1.02] sm:text-6xl">Wild land, blue ocean</h1>
          <p className="mx-auto mt-3 max-w-xl text-lg leading-snug text-[#4F6670]">Elephants under Kilimanjaro or turtles on the reef. From Watamu you can have both.</p>
          <a href="#planner" className="mt-5 inline-flex min-h-12 items-center rounded-full bg-gold px-8 font-bold text-ink">Build your safari and see the price</a>
        </div>
        <div className="grid gap-3 sm:gap-4 md:grid-cols-2">
          {([
            ['ocean', 'In the blue', 'Snorkel, dive, sail and kite', tilePhotos.ocean, 'object-[70%_50%]'],
            ['safari', 'On safari', 'Parks, wildlife and open plains', tilePhotos.safari, 'object-center'],
          ] as const).map(([type, title, text, slides, position], tile) => (
            <button key={type} type="button" onClick={() => openGroup(type)} className="group relative h-[260px] overflow-hidden rounded-2xl text-left text-white sm:h-[340px] lg:h-[440px]">
              <PhotoSlideshow slides={slides} delay={tile * 2500} className="absolute inset-0" imageClassName={position} />
              <span className="absolute inset-0 bg-gradient-to-t from-[#04222C]/90 via-[#04222C]/10 to-transparent" />
              <span className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
                <span><span className="font-display block text-4xl leading-tight lg:text-5xl">{title}</span><span className="text-lg text-white/90">{text}</span></span>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold text-ink"><ArrowRight size={22} /></span>
              </span>
            </button>
          ))}
        </div>
      </section>

      {trip.length > 0 && (
        <section className="rounded-2xl bg-sand p-5 sm:p-8">
          <SectionHeading title="My trip" text={`${trip.length} ${trip.length === 1 ? 'idea' : 'ideas'} saved on this device`}>
            <a href={shareTrip(trip)} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gold px-6 font-bold text-ink"><Share2 size={18} /> Share on WhatsApp</a>
          </SectionHeading>
          <ul className="flex flex-wrap gap-2">
            {trip.map((item) => <li key={item.path}><Link to={item.path} className="inline-flex min-h-11 items-center rounded-full bg-ivory px-5 font-semibold hover:underline">{item.title}</Link></li>)}
          </ul>
        </section>
      )}

      <TripPlanner />

      <section id="trips" className="scroll-mt-6 space-y-12">
        <FilterChips label="Kind of trip" options={filters} value={show} onChange={setShow} />
        {visible.map((type) => (
          <div key={type}>
            <SectionHeading title={groups[type].title} text={groups[type].text} />
            <ListingGrid listings={safariDestinations.filter((item) => item.type === type).map(toListing)} empty="No trips here yet." savedPlaces={savedPlaces} />
          </div>
        ))}
      </section>

      <section className="rounded-2xl bg-panel p-5 sm:p-8">
        <SectionHeading title="What’s in season" text={`It’s ${months[thisMonth - 1]} now. Nature keeps its own calendar, so treat these as the likely months.`} />
        <ul className="space-y-5">
          {seasons.map((season) => (
            <li key={season.name} className="grid gap-2 md:grid-cols-[210px_1fr] md:items-center">
              <p className="font-bold">
                {season.name}
                <span className="ml-2 font-normal text-[#4F6670] md:ml-0 md:block md:text-sm">{months[season.from - 1].slice(0, 3)} to {months[season.to - 1].slice(0, 3)}{inSeason(thisMonth, season.from, season.to) ? ', in season now' : ''}</span>
              </p>
              <div aria-hidden="true" className="grid grid-cols-12 gap-1 text-center text-sm font-semibold">
                {months.map((month, index) => {
                  const on = inSeason(index + 1, season.from, season.to);
                  return <span key={month} style={on ? { backgroundColor: season.color, color: season.color === '#B88207' ? '#06222C' : '#fff' } : undefined} className={`rounded-md py-2 ${on ? '' : 'bg-ivory text-[#4F6670]'} ${index + 1 === thisMonth ? 'ring-2 ring-navy' : ''}`}>{month[0]}</span>;
                })}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <CreditedPhoto name="turtle-beach" alt="A hawksbill turtle on the sand" caption="A hawksbill turtle in Watamu" className="aspect-[3/2]" />
        <div>
          <h2 className="font-display text-4xl leading-tight">Leave it as wild as you found it</h2>
          <dl className="mt-6 space-y-5">
            {care.map(([title, text]) => <div key={title}><dt className="text-lg font-bold">{title}</dt><dd className="text-[#4F6670]">{text}</dd></div>)}
          </dl>
        </div>
      </section>
    </SitePage>
  );
};

export default SafariPage;
