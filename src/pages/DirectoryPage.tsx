import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, MapPin, Phone, Waves } from 'lucide-react';
import SectionHeading from '@/components/site/SectionHeading';
import SitePage from '@/components/site/SitePage';

const mapLink = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

const nearby = [
  ['Hospitals and clinics', 'hospital near Watamu Kenya'], ['Pharmacies', 'pharmacy Watamu Kenya'],
  ['Police station', 'police station Watamu Kenya'], ['ATMs and banks', 'ATM Watamu Kenya'],
  ['Fuel', 'petrol station Watamu Kenya'], ['Supermarkets', 'supermarket Watamu Kenya'],
];

const DirectoryPage = () => (
  <SitePage>
    <section className="pt-6 sm:pt-10">
      <h1 className="font-display text-[42px] leading-none sm:text-6xl">Handy to know</h1>
      <p className="mt-3 text-lg text-[#4F6670]">Help, tides and the nearest everything.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-[1.3fr_1fr]">
        <div className="rounded-2xl bg-[#A33D2C] p-6 text-white sm:p-8">
          <h2 className="font-display text-4xl">In an emergency</h2>
          <p className="mt-2 text-lg">Kenya’s emergency lines for police, fire and ambulance.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {['999', '112'].map((number) => <a key={number} href={`tel:${number}`} className="inline-flex min-h-14 items-center gap-3 rounded-full bg-white px-8 text-2xl font-bold text-[#8A2F20]"><Phone size={22} /> Call {number}</a>)}
          </div>
        </div>
        <a href="https://www.google.com/search?q=Watamu+Kenya+tide+times+today" target="_blank" rel="noreferrer" className="group flex flex-col rounded-2xl bg-navy p-6 text-white sm:p-8">
          <Waves size={30} className="text-gold" />
          <h2 className="font-display mt-3 text-4xl">Tide times</h2>
          <p className="mt-2 text-lg leading-snug text-white/90">Low tide opens the sandbanks. High tide brings the swimming.</p>
          <span className="mt-auto inline-flex items-center gap-2 pt-5 font-bold underline underline-offset-4">Check today’s tides <ExternalLink size={16} /></span>
        </a>
      </div>
    </section>
    <section>
      <SectionHeading title="Find it nearby" text="Opens in Google Maps" />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {nearby.map(([label, query]) => (
          <li key={label}><a href={mapLink(query)} target="_blank" rel="noreferrer" className="flex min-h-16 items-center gap-3 rounded-xl bg-panel px-5 text-lg font-semibold hover:bg-sand"><MapPin size={20} className="text-[#8A6118]" /> {label}</a></li>
        ))}
      </ul>
    </section>
    <section>
      <SectionHeading title="Need a plumber, a ride or a repair?" text="Local services are listed in Shop Local." >
        <Link to="/category/shops/services" className="inline-flex min-h-12 items-center rounded-full bg-navy px-7 font-bold text-white">See services</Link>
      </SectionHeading>
    </section>
  </SitePage>
);

export default DirectoryPage;
