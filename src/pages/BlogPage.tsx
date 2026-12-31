import React from 'react';
import { Link } from 'react-router-dom';
import CreditedPhoto from '@/components/site/CreditedPhoto';
import PromoBanner from '@/components/site/PromoBanner';
import SitePage from '@/components/site/SitePage';
import { photoUrl } from '@/data/photos';
import emmanuelImage from '@/assets/images/blog/emmanuel.png';
import kellyImage from '@/assets/images/blog/kelly.png';

const profiles = [
  { name: 'Emmanuel Gitau', role: 'Founder and Director', bio: 'I built Adventra so that a guest can find a home, a boat, a good meal and a great night in one place, and so that the local people behind them are seen and paid for their work.', quote: 'Watamu opened its doors to us. My job is to hold them open for everyone who comes next.', image: emmanuelImage },
  { name: 'Director Kelly', role: 'Director of Photography and Film', bio: 'I photograph and film the places and people on Adventra honestly, so what you see on your screen is what greets you when you arrive.', quote: 'A good picture doesn’t sell you a place. It makes you miss it before you’ve been.', image: kellyImage },
];

const stories = [
  { title: 'The people of Watamu', text: 'Who lives here, what they remember, and how to be a good guest.', photo: 'festival', path: '/category/local', alt: 'Dancer in a white hando skirt' },
  { title: 'Sunset at Marafa', text: 'The canyon locals call Hell’s Kitchen turns to fire at the end of the day.', photo: 'marafa', path: '/category/safari/marafa-hell-s-kitchen', alt: 'Orange canyon walls at sunset' },
  { title: 'A town under the trees', text: 'Gedi’s streets and mosques, wrapped in roots.', photo: 'gedi-tree', path: '/category/safari/gede-ruins', alt: 'Tree roots over ruins' },
] as const;

const BlogPage = () => (
  <SitePage>
    <section className="pt-6 sm:pt-10">
      <h1 className="font-display text-[42px] leading-none sm:text-6xl">Stories from the coast</h1>
      <p className="mt-3 text-lg text-[#4F6670]">Places to linger over, and the people behind Adventra.</p>
      <div className="mt-8 grid gap-x-5 gap-y-10 md:grid-cols-3">
        {stories.map((story) => (
          <article key={story.path}>
            <CreditedPhoto name={story.photo} alt={story.alt} className="aspect-[4/5]" sizes="(min-width: 768px) 33vw, 100vw" />
            <h2 className="font-display mt-3 text-3xl leading-tight"><Link to={story.path} className="hover:underline">{story.title}</Link></h2>
            <p className="mt-1 text-lg leading-snug text-[#4F6670]">{story.text}</p>
            <Link to={story.path} aria-label={`Read ${story.title}`} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Read it</Link>
          </article>
        ))}
      </div>
    </section>
    <section className="space-y-12">
      <h2 className="font-display text-4xl">Who makes Adventra</h2>
      {profiles.map((person, index) => (
        <article key={person.name} className="grid gap-6 md:grid-cols-2 md:items-center md:gap-12">
          <img src={person.image} alt={person.name} loading="lazy" className={`aspect-[4/3] w-full rounded-2xl object-cover md:aspect-square ${index % 2 ? 'md:order-2' : ''}`} />
          <div>
            <h3 className="font-display text-4xl">{person.name}</h3>
            <p className="font-semibold text-[#7A5410]">{person.role}</p>
            <p className="mt-4 text-lg leading-relaxed text-[#33505B]">{person.bio}</p>
            <blockquote className="font-display mt-6 text-balance text-2xl leading-snug sm:text-3xl">“{person.quote}”</blockquote>
          </div>
        </article>
      ))}
    </section>
    <PromoBanner title="Go and see for yourself" text="Reefs, ruins, canyons and big skies." action="Plan a trip" to="/category/safari" image={photoUrl('dhow-sunset')} imageAlt="A dhow sailing at golden hour" />
  </SitePage>
);

export default BlogPage;
