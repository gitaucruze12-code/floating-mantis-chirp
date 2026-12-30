import React from 'react';
import { Link } from 'react-router-dom';
import SitePage from '@/components/site/SitePage';
import { pulseEvents } from '@/data/watamuData';

const PulsePage = () => (
  <SitePage>
    <section className="pt-6 sm:pt-10">
      <h1 className="font-display text-[42px] leading-none sm:text-6xl">What’s on in Watamu</h1>
      <p className="mt-3 text-lg text-[#4F6670]">Check with the venue before you go.</p>
      {pulseEvents.map((event) => (
        <article key={event.id} className="mt-8 grid items-center gap-6 rounded-2xl bg-panel p-3 md:grid-cols-2 md:gap-10">
          <img src={event.image} alt="" className="h-64 w-full rounded-xl object-cover md:h-80" />
          <div className="px-2 pb-4 md:p-0">
            <p className="font-semibold text-[#8A6118]">{event.time}</p>
            <h2 className="font-display mt-1 text-4xl">{event.title}</h2>
            <p className="mt-2 text-lg">{event.description}</p>
          </div>
        </article>
      ))}
      <Link to="/category/bars" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-navy px-7 font-bold text-white">See bars and nightlife</Link>
    </section>
  </SitePage>
);

export default PulsePage;
