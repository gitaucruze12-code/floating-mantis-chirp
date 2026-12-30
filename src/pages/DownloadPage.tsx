import React from 'react';
import { Link } from 'react-router-dom';
import SitePage from '@/components/site/SitePage';

const downloads = [
  ['Partner Welcome Pack', 'Brand assets, onboarding guide and support links.'],
  ['Watamu Venue Toolkit', 'A checklist for listing setup, photography and promotions.'],
  ['Guest Experience Playbook', 'How to give guests a stay they remember.'],
];

const DownloadPage = () => (
  <SitePage>
    <section className="pt-6 sm:pt-10">
      <h1 className="font-display text-[42px] leading-none sm:text-6xl">Partner downloads</h1>
      <p className="mt-3 text-lg text-[#4F6670]">Guides for businesses on Adventra. We’re still preparing them.</p>
      <ul className="mt-8 divide-y divide-[#E4DCCB] border-y border-[#E4DCCB]">
        {downloads.map(([title, text]) => (
          <li key={title} className="flex flex-wrap items-center justify-between gap-3 py-6">
            <div><h2 className="text-xl font-bold">{title}</h2><p className="text-lg text-[#4F6670]">{text}</p></div>
            <span className="rounded-full bg-sand px-4 py-2 font-semibold">Coming soon</span>
          </li>
        ))}
      </ul>
      <Link to="/advertise" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-navy px-7 font-bold text-white">List your business</Link>
    </section>
  </SitePage>
);

export default DownloadPage;
