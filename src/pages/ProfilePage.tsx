import React from 'react';
import SitePage from '@/components/site/SitePage';

const staff = [
  { name: 'Amina Hassan', role: 'Guest Relations', team: 'Guest Experience' },
  { name: 'Daniel Mwangi', role: 'Operations Lead', team: 'Logistics' },
  { name: 'Sofia Otieno', role: 'Events & Tours', team: 'Local Adventures' },
  { name: 'James Kariuki', role: 'Safety Supervisor', team: 'Beach Services' },
];

const ProfilePage = () => (
  <SitePage>
    <section className="pt-6 sm:pt-10">
      <h1 className="font-display text-[42px] leading-none sm:text-6xl">Your team</h1>
      <p className="mt-3 text-lg text-[#4F6670]">An example of how a partner’s staff list will look.</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {staff.map((member) => (
          <li key={member.name} className="rounded-2xl bg-panel p-6">
            <h2 className="text-xl font-bold">{member.name}</h2>
            <p className="text-lg">{member.role}</p>
            <p className="font-semibold text-[#8A6118]">{member.team}</p>
          </li>
        ))}
      </ul>
    </section>
  </SitePage>
);

export default ProfilePage;
