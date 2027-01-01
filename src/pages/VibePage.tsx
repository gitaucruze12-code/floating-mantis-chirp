import React, { useState } from 'react';
import { CalendarDays, MapPin } from 'lucide-react';
import FilterChips from '@/components/site/FilterChips';
import PageHero from '@/components/site/PageHero';
import RequestForm from '@/components/site/RequestForm';
import SitePage from '@/components/site/SitePage';
import { party, type VibeNight, vibeNights } from '@/data/vibeData';
import { locale } from '@/i18n';
import coastStage from '@/assets/images/vibe/coast-stage.jpg';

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
      <PageHero title="The coast after dark" text="Beach parties, Bango nights, sunset sessions and festivals in Watamu and along the Kenyan coast." image={coastStage} imageAlt="A crowd dancing under purple stage lights" moreImages={[
        { image: party('1669437959848-911956487cea', 1600), alt: 'Dancing at a beach party' },
        { image: party('1758599669457-ba85102558a1', 1600), alt: 'Friends celebrating by the water at sunset' },
        { image: party('1768244016470-271b210a8407', 1600), alt: 'Three friends laughing together' },
      ]} />
      {tonight.length > 0 && (
        <section className="relative overflow-hidden rounded-3xl bg-[#0B0720] p-5 text-white sm:p-8">
          <div aria-hidden="true" className="tonight-glow absolute inset-0" />
          <div className="relative">
            <p className="flex items-center gap-3 font-bold uppercase tracking-widest text-[#FFC857]">
              <span aria-hidden="true" className="relative flex h-3 w-3"><span className="absolute inset-0 rounded-full bg-[#FF3D81] motion-safe:animate-ping" /><span className="relative h-3 w-3 rounded-full bg-[#FF3D81]" /></span>
              {today.toLocaleDateString(locale(), { weekday: 'long' })} night
            </p>
            <h2 className="tonight-title font-display mt-1 text-6xl leading-none sm:text-8xl">Tonight</h2>
            <ul className="mt-6 flex snap-x gap-4 overflow-x-auto pb-2">
              {tonight.map((night) => (
                <li key={night.id} className="group relative flex min-h-[320px] min-w-[250px] flex-1 snap-start overflow-hidden rounded-2xl border border-white/20">
                  <img src={night.image} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 motion-reduce:transform-none" />
                  <div className="relative mt-auto w-full bg-gradient-to-t from-[#0B0720] via-[#0B0720]/85 to-transparent p-5 pt-20">
                    <h3 className="font-display text-3xl leading-tight">{night.name}</h3>
                    <p className="font-semibold text-[#FFC857]">{night.area} · {night.when}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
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
