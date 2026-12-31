import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import CreditedPhoto from '@/components/site/CreditedPhoto';
import PageHero from '@/components/site/PageHero';
import SectionHeading from '@/components/site/SectionHeading';
import SitePage from '@/components/site/SitePage';
import { photoCredits, photoUrl, type PhotoName } from '@/data/photos';

const communities = [
  { name: 'Giriama and the Mijikenda', text: 'Mijikenda means “nine homesteads”: nine related peoples of this coast. The Giriama are the largest, with farming, music and forest traditions that reach far inland.' },
  { name: 'Bajuni', text: 'A seafaring people with roots along the coast north to Lamu. Bajuni families brought fishing, sailing and boat skills to Watamu’s shore.' },
  { name: 'Swahili coast', text: 'Centuries of Indian Ocean trade between African, Arab and Asian ports shaped the language, the food, the carved doors and the Muslim faith of many families.' },
  { name: 'Kenyans from upcountry', text: 'Luo, Kisii, Kikuyu, Kamba, Kalenjin, Luhya and others moved here for work, many in hotels, and made Watamu home.' },
  { name: 'Italians and other settlers', text: 'Italians have lived around Malindi and Watamu for decades. You’ll hear Italian in the shops, and find gelato a short walk from the mosque.' },
];

const timeline = [
  { when: '10th to 17th century', what: 'Gedi flourishes', text: 'A walled Swahili town of coral stone, with mosques, a palace and goods from China and Venice.' },
  { when: '1913', what: 'Mekatilili speaks up', text: 'Mekatilili wa Menza rallies the Giriama against British rule and forced labour. She is arrested and sent away, and becomes a symbol of courage.' },
  { when: '1968', what: 'The sea is protected', text: 'Watamu’s reefs become one of Kenya’s first marine parks.' },
  { when: '1997', what: 'Neighbours guard the turtles', text: 'Residents begin patrolling nests, the start of today’s turtle rescue work.' },
  { when: '2008', what: 'Kaya forests recognised', text: 'UNESCO lists the sacred Mijikenda Kaya forests as World Heritage.' },
  { when: '2024', what: 'Gedi joins the list', text: 'Watamu’s own ancient town becomes a UNESCO World Heritage Site.' },
];

const heritage: Array<{ photo: PhotoName; alt: string; title: string; text: string; shape: string }> = [
  { photo: 'hando', alt: 'Women in white hando skirts and wraps walking at a festival', title: 'The hando', text: 'A short skirt of gathered cotton that makes every step of the dance visible. Once dismissed as old-fashioned, it is proudly worn again at weddings and festivals.', shape: 'aspect-[4/3]' },
  { photo: 'vigango', alt: 'Tall carved wooden memorial posts in a museum', title: 'Vigango', text: 'Carved posts that honour respected men of the Gohu society and hold their spirit. Many were stolen and sold abroad; 85 have recently come home. They are never souvenirs.', shape: 'aspect-[4/3] object-top' },
  { photo: 'gedi-tree', alt: 'Tree roots growing over a coral stone wall at Gedi', title: 'Gedi, the town in the forest', text: 'Streets, wells and mosques under old trees, a few kilometres from the beach. Walk it with a local guide.', shape: 'aspect-[4/3]' },
  { photo: 'mekatilili', alt: 'People in colourful wraps around the statue of Mekatilili in Malindi', title: 'Mekatilili’s festival', text: 'Each year people walk, sing and dance on this coast in memory of the woman who stood up to an empire.', shape: 'aspect-[4/3]' },
];

const daily: Array<{ photo: PhotoName; alt: string; caption: string }> = [
  { photo: 'fish-landing', alt: 'Beach office with a painted fish beside a white beach', caption: 'The beach is a workplace first. Fishing still feeds many homes.' },
  { photo: 'tuktuk', alt: 'A blue tuk-tuk on a Watamu street', caption: 'Tuk-tuks carry shopping, school children and all the news.' },
  { photo: 'mosque', alt: 'White mosque with a tall minaret in Watamu', caption: 'The call to prayer marks the day, and Friday is special.' },
  { photo: 'ugali', alt: 'Giriama women stirring a large pot over a fire', caption: 'A big pot of ugali means people are coming together.' },
];

const helpers = [
  { name: 'Local Ocean Conservation', area: 'Sea turtles', text: 'Works with fishers to free turtles caught by accident, and nurses the injured ones. It has recorded thousands of rescues.', url: 'https://localocean.co' },
  { name: 'ASSETS by A Rocha Kenya', area: 'School bursaries', text: 'Since 2001, eco-bursaries have helped children living beside Arabuko-Sokoke Forest and Mida Creek go to secondary school.', url: 'https://www.arocha.or.ke/assets/' },
  { name: 'Mida Creek Conservation and Awareness Group', area: 'Mangroves and youth work', text: 'Local guides who built a boardwalk and bird hide, so that caring for the creek also earns young people a living.', url: 'https://naturekenya.org/2021/05/04/exploring-mida-creek/' },
  { name: 'Dabaso Rock Conservation Group', area: 'Mangroves and clean-ups', text: 'Neighbours restoring mangroves, cleaning beaches and villages, and training young leaders.', url: 'https://www.dabasorockconservationgroup.org' },
  { name: 'Dabaso Tujengane and Sauti Ya Wanawake', area: 'Women’s livelihoods', text: 'Community groups known for making natural soaps, plant oils and virgin coconut oil.', url: 'https://www.hemingways-collection.com/latest-news/watamu-community-and-conservation-efforts/' },
];

const manners = [
  ['Greet first', 'A warm hello comes before any question or price.'],
  ['Ask before a photo', 'Ask every time, and wait for a parent when there are children.'],
  ['Dress for the village', 'Swimwear is for the beach. Cover shoulders and knees in town.'],
  ['Give through people who know', 'Sweets and cash for children can keep them out of school. Give to a school or local group instead.'],
];

const words = [
  ['Karibu', 'Welcome'], ['Habari?', 'How are you?'], ['Nzuri', 'I’m well'], ['Asante sana', 'Thank you very much'],
  ['Shikamoo', 'Respectful hello to an elder'], ['Pole pole', 'Slowly, take it easy'],
];

const sources = [
  ['UNESCO: Gedi World Heritage listing', 'https://whc.unesco.org/en/list/1720'],
  ['UNESCO: Sacred Mijikenda Kaya Forests', 'https://whc.unesco.org/en/list/1231'],
  ['UNESCO: Kaya traditions', 'https://ich.unesco.org/en/USL/traditions-and-practices-associated-with-the-kayas-in-the-sacred-forests-of-the-mijikenda-00313'],
  ['UNESCO: 85 vigango return home', 'https://www.unesco.org/en/articles/rekindled-hope-85-sacred-vigango-return-home'],
  ['The Standard: the hando', 'https://www.standardmedia.co.ke/coast/article/2001421343/mijikenda-women-in-frontline-to-preserve-traditional-hando-dress'],
  ['University of Sheffield: Mekatilili and the Giriama War', 'https://historymatters.sites.sheffield.ac.uk/blog-archive/2021/mekatilili-wa-menza-and-the-giriama-war'],
  ['Kenya census 2019, Watamu', 'https://citypopulation.de/en/kenya/coast/kilifi/0309__watamu'],
  ['Wikipedia: Watamu', 'https://en.wikipedia.org/wiki/Watamu'],
];

// Shown after the first picture at the top of the page.
const heroPhotos = [
  { image: photoUrl('festival'), alt: 'A dancer in a white skirt' },
  { image: photoUrl('gong'), alt: 'A musician in beads and printed cloth' },
  { image: photoUrl('fish-landing'), alt: 'The fish landing beach' },
  { image: photoUrl('mosque'), alt: 'A white mosque by the road' },
];

const creditedPhotos: PhotoName[] = ['dance', 'festival', 'gong', 'fish-landing', 'mosque'];

const HeartPage = () => (
  <SitePage>
    <div>
      <PageHero
        tall
        title="Watu wa Watamu"
        text="The people of Watamu: who they are, what they remember and how they look after each other."
        image={photoUrl('dance')}
        imageAlt="Laughing dancers in beads and printed wraps at a Mijikenda celebration"
        moreImages={heroPhotos}
      />
      <p className="mt-2 text-sm text-[#4F6670]">Photos: {creditedPhotos.map((name, index) => <React.Fragment key={name}>{index > 0 && '; '}<a href={photoCredits[name].source} target="_blank" rel="noreferrer" className="underline underline-offset-2">{photoCredits[name].by}</a>, {photoCredits[name].licence}</React.Fragment>)}</p>
    </div>

    <section className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
      <p className="font-display text-balance text-3xl leading-[1.25] sm:text-4xl">The name is usually traced to Swahili words for “sweet people”. Spend a morning here and you’ll see why it stuck.</p>
      <div className="space-y-4 text-lg leading-relaxed text-[#33505B]">
        <p>Long before the hotels, this was a fishing shore beside an old Swahili town. The 2019 census counted 27,857 people, almost three times as many as ten years earlier.</p>
        <p>Mosques and churches share the same streets. So do Giriama, Swahili, English and Italian.</p>
      </div>
    </section>

    <section>
      <SectionHeading title="Many peoples, one village" text="A few of the communities who call Watamu home" />
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
        <CreditedPhoto name="wedding" alt="Hands joined during a wedding blessing, with white shell necklaces" caption="A Mijikenda wedding blessing" className="aspect-[5/4] lg:aspect-[4/5]" />
        <dl className="divide-y divide-[#E4DCCB] self-center">
          {communities.map((item) => (
            <div key={item.name} className="py-5 first:pt-0">
              <dt className="text-xl font-bold">{item.name}</dt>
              <dd className="mt-1 text-lg leading-snug text-[#4F6670]">{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <section>
      <SectionHeading title="An ordinary day" text="What life looks like away from the sunbeds" />
      <div className="grid gap-x-4 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
        {daily.map((item) => <CreditedPhoto key={item.photo} name={item.photo} alt={item.alt} caption={item.caption} className="aspect-[4/5]" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />)}
      </div>
    </section>

    <section className="-mx-4 bg-navy px-4 py-12 text-white sm:mx-0 sm:rounded-2xl sm:px-10 lg:py-16">
      <h2 className="font-display text-4xl">How we got here</h2>
      <ol className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
        {timeline.map((item) => (
          <li key={item.when} className="border-t-2 border-gold pt-4">
            <p className="font-bold text-[#D9A62E]">{item.when}</p>
            <h3 className="mt-1 text-xl font-bold">{item.what}</h3>
            <p className="mt-1 leading-snug text-white/90">{item.text}</p>
          </li>
        ))}
      </ol>
    </section>

    <section>
      <SectionHeading title="Culture that is still alive" text="Danced, carved, worn and argued about, not kept behind glass" />
      <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">
        {heritage.map((item) => (
          <article key={item.title}>
            <CreditedPhoto name={item.photo} alt={item.alt} className={item.shape} />
            <h3 className="font-display mt-3 text-3xl">{item.title}</h3>
            <p className="mt-1 text-lg leading-snug text-[#4F6670]">{item.text}</p>
          </article>
        ))}
      </div>
      <div className="mt-12 rounded-2xl bg-sand p-6 sm:p-10">
        <h3 className="font-display text-3xl">The Kaya forests</h3>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-[#33505B]">Kayas are the hidden forest homes where the Mijikenda once lived. Councils of elders still care for them as sacred ground, for prayer and for the ancestors. They also protect rare trees. Go only when invited, or with a guide the elders have agreed to, and follow what you are told.</p>
      </div>
    </section>

    <section>
      <SectionHeading title="People looking after people" text="Local groups doing the quiet work. Contact them directly to visit, volunteer or give." />
      <ul className="divide-y divide-[#E4DCCB] border-y border-[#E4DCCB]">
        {helpers.map((item) => (
          <li key={item.name}>
            <a href={item.url} target="_blank" rel="noreferrer" className="group grid gap-1 py-6 md:grid-cols-[1fr_1.5fr_auto] md:items-center md:gap-8">
              <span><span className="block text-xl font-bold leading-tight group-hover:underline">{item.name}</span><span className="font-semibold text-[#7A5410]">{item.area}</span></span>
              <span className="text-lg leading-snug text-[#4F6670]">{item.text}</span>
              <span className="inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">Read more <ExternalLink size={16} aria-hidden="true" /></span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[#4F6670]">Adventra isn’t part of these groups and takes nothing from them.</p>
    </section>

    <section className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 className="font-display text-4xl">Come as a good guest</h2>
        <dl className="mt-6 space-y-5">
          {manners.map(([title, text]) => <div key={title}><dt className="text-lg font-bold">{title}</dt><dd className="text-lg leading-snug text-[#4F6670]">{text}</dd></div>)}
        </dl>
      </div>
      <div className="h-max rounded-2xl bg-panel p-6 sm:p-8">
        <h2 className="font-display text-4xl">Say it in Swahili</h2>
        <dl className="mt-5 divide-y divide-[#E4DCCB]">
          {words.map(([word, meaning]) => <div key={word} className="flex items-baseline justify-between gap-4 py-3"><dt className="text-xl font-bold">{word}</dt><dd className="text-right text-[#4F6670]">{meaning}</dd></div>)}
        </dl>
      </div>
    </section>

    <details className="border-t border-[#E4DCCB] pt-5 text-[#4F6670]">
      <summary className="min-h-11 cursor-pointer py-2 font-semibold text-navy">Where this information comes from</summary>
      <ul className="mt-2 space-y-1">
        {sources.map(([label, url]) => <li key={url}><a href={url} target="_blank" rel="noreferrer" className="inline-block py-1.5 underline underline-offset-2">{label}</a></li>)}
      </ul>
      <p className="mt-3">Is something wrong or missing about your community? We’d like to correct it. <Link to="/contact" className="font-semibold underline underline-offset-4">Tell us</Link></p>
    </details>
  </SitePage>
);

export default HeartPage;
