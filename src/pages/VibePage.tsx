import React, { useState } from 'react';
import { CalendarDays, MapPin } from 'lucide-react';
import FilterChips from '@/components/site/FilterChips';
import PageHero from '@/components/site/PageHero';
import RequestForm from '@/components/site/RequestForm';
import SitePage from '@/components/site/SitePage';
import { party, type VibeNight, vibeNights } from '@/data/vibeData';

const today = new Date();
const todayDate = today.toLocaleDateString('en-CA');
const current = vibeNights.filter((night) => !night.until || night.until >= todayDate);
const tonight = current.filter((night) => night.days?.includes(today.getDay()) || (night.until && night.when.startsWith(String(today.getDate()))));

const views = [
  { value: 'all', label: 'Everything' },
  { value: 'weekly', label: 'Every week' },
  { value: 'big', label: 'Festivals and big nights' },
] as const;

const Poster = ({ night, large }: { night: VibeNight; large?: boolean }) => (
  <article className={`group relative flex overflow-hidden rounded-2xl bg-navy text-white ${large ? 'min-h-[420px] md:col-span-2' : 'min-h-[360px]'}`}>
    <img src={night.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none" />
    <div className="relative mt-auto w-full bg-gradient-to-t from-[#050B1F] via-[#050B1F]/85 to-transparent p-5 pt-20">
      <p className="flex items-center gap-2 font-bold text-[#FFC857]"><CalendarDays size={17} aria-hidden="true" />{night.when}</p>
      <h3 className="font-display mt-1 text-3xl leading-tight">{night.name}</h3>
      <p className="mt-1 leading-snug text-white/90">{night.description}</p>
      <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${night.venue} ${night.area} Kenya`)}`} target="_blank" rel="noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4"><MapPin size={17} aria-hidden="true" />{night.venue}, {night.area}</a>
    </div>
  </article>
);

const VibePage = () => {
  const [view, setView] = useState<typeof views[number]['value']>('all');
  const shown = current.filter((night) => view === 'all' || (view === 'weekly') === Boolean(night.days));

  return (
    <SitePage>
      <PageHero title="The coast after dark" text="Beach parties, Bango nights, sunset sessions and festivals in Watamu and along the Kenyan coast." image={party('1711743658461-38c875d37c8e', 1600)} imageAlt="Friends dancing together at night" moreImages={[
        { image: party('1669437959848-911956487cea', 1600), alt: 'Dancing at a beach party' },
        { image: party('1758599669457-ba85102558a1', 1600), alt: 'Friends celebrating by the water at sunset' },
        { image: party('1768244016470-271b210a8407', 1600), alt: 'Three friends laughing together' },
      ]} />
      {tonight.length > 0 && (
        <section className="rounded-2xl bg-navy p-5 text-white sm:p-8">
          <h2 className="font-display text-4xl">Tonight</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{tonight.map((night) => <li key={night.id} className="rounded-xl bg-white/10 px-4 py-3"><strong className="block text-lg">{night.name}</strong><span className="text-white/80">{night.area}</span></li>)}</ul>
        </section>
      )}
      <section>
        <h2 className="font-display text-4xl">Nights on the coast</h2>
        <p className="mb-5 text-[#4F6670]">Times and entry fees change, so check before you go. Photos show the mood, not these events.</p>
        <div className="mb-6"><FilterChips label="Kind of night" options={views} value={view} onChange={(value) => setView(value)} /></div>
        <div className="grid gap-4 md:grid-cols-3">{shown.map((night, at) => <Poster key={night.id} night={night} large={at % 5 === 0} />)}</div>
      </section>
      <section className="grid gap-8 rounded-2xl bg-sand p-6 sm:p-10 md:grid-cols-3">
        {[
          ['Agree the fare first', 'Settle the tuk-tuk price before you get in, and save the driver’s number for the ride home.'],
          ['Skip the dark beach', 'Take a tuk-tuk after dark instead of walking back along the sand.'],
          ['Keep it neighbourly', 'People live beside these bars. Leave quietly and cover up away from the beach.'],
        ].map(([title, text]) => <div key={title}><h3 className="text-xl font-bold">{title}</h3><p className="mt-1 text-lg leading-snug">{text}</p></div>)}
      </section>
      <RequestForm title="Save a table for tonight" text="Tell us where and how many. We’ll check with them and confirm." types={['table']} />
    </SitePage>
  );
};

export default VibePage;
