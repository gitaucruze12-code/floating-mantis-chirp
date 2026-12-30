import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { isPreview } from '@/cms/content';
import { editableText } from '@/cms/editable';
import { whatsappLink } from '@/services/enquiries';
import plotsImage from '@/assets/images/land/plots.jpg';
import oceanPlotImage from '@/assets/images/land/ocean-plot.jpg';
import creekImage from '@/assets/images/land/creek.jpg';

const READING_TIME = 10000;

interface Message { id: string; tab: string; title: string; text: string; points: string[]; action: string; request: string; image: string; alt: string; focus: string }

const messages: Message[] = [
  {
    id: 'sell', tab: 'Sell your land', title: 'Own land here? Put it in front of buyers.',
    text: 'Contact us and we’ll talk through listing your plot on Adventra. Have these ready:',
    points: ['Your title deed and ID', 'A recent land search', 'The plot’s size and location', 'Your price, with clear photos'],
    action: 'Sell my land', request: 'Sell my land', image: plotsImage, alt: 'Plots with new access roads, seen from above', focus: 'object-center',
  },
  {
    id: 'buy', tab: 'Buy land', title: 'Imagine waking up to this view.',
    text: 'A home by the ocean starts with the right piece of ground. Tell us what you’re looking for:',
    points: ['How close to the water', 'The size you need', 'Your budget', 'When you can visit'],
    action: 'Find my plot', request: 'Buy land', image: oceanPlotImage, alt: 'A plot marked out beside the ocean, seen from above', focus: 'object-[62%_center]',
  },
  {
    id: 'check', tab: 'Before you pay', title: 'Walk\u00a0it. Search\u00a0it. Then\u00a0pay.',
    text: 'Whoever you buy from, do these four things first. If you’re not a Kenyan citizen, you can lease land for up to 99 years, but not own it freehold.',
    points: ['Do an official title search', 'Have a surveyor confirm the boundaries', 'Ask what you’re allowed to build', 'Use your own advocate, not the seller’s'],
    action: 'Ask us a question', request: 'Ask about land', image: creekImage, alt: 'Palms and mangroves beside a creek', focus: 'object-center',
  },
];

// Letters are laid like bricks, one after another, and lifted off again when the message changes.
const wall: Variants = {
  built: { transition: { staggerChildren: 0.022, delayChildren: 0.25 } },
  gone: { transition: { staggerChildren: 0.007, staggerDirection: -1 } },
};
const brick: Variants = {
  waiting: (index: number) => ({ opacity: 0, y: -52, rotate: index % 2 ? 14 : -14 }),
  built: { opacity: 1, y: 0, rotate: 0, transition: { type: 'spring', stiffness: 420, damping: 24 } },
  gone: (index: number) => ({ opacity: 0, y: -26, rotate: index % 2 ? -8 : 8, transition: { duration: 0.18, ease: 'easeIn' } }),
};
// The rest goes up floor by floor, under the finished title.
const floors: Variants = {
  built: { transition: { staggerChildren: 0.11, delayChildren: 1 } },
  gone: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
};
const floor: Variants = {
  waiting: { opacity: 0, y: 30, clipPath: 'inset(0 0 100% 0)' },
  built: { opacity: 1, y: 0, clipPath: 'inset(-10% -5% -10% -5%)', transition: { duration: 0.5, ease: [0.2, 0.9, 0.3, 1] } },
  gone: { opacity: 0, y: 14, transition: { duration: 0.16 } },
};
// The builder's string line that the title stands on.
const line: Variants = {
  waiting: { scaleX: 0 },
  built: { scaleX: 1, transition: { duration: 0.7, ease: [0.7, 0, 0.2, 1] } },
  gone: { scaleX: 0, transition: { duration: 0.35, ease: 'easeIn' } },
};

const Title = ({ words }: { words: string }) => {
  const { text, style, marker } = editableText(words);
  let position = 0;
  return (
    <motion.h2 variants={wall} aria-label={text} style={style} {...marker} className="font-display text-balance text-[40px] leading-[1.05] sm:text-6xl">
      {text.split(' ').map((word, wordIndex) => (
        <React.Fragment key={wordIndex}>
          {wordIndex > 0 && ' '}
          <span aria-hidden="true" className="inline-block whitespace-nowrap">
            {[...word].map((letter) => {
              const index = position++;
              return <motion.span key={index} custom={index} variants={brick} className="inline-block">{letter}</motion.span>;
            })}
          </span>
        </React.Fragment>
      ))}
    </motion.h2>
  );
};

const Words = ({ message, onAsk }: { message: Message; onAsk: (request: string) => void }) => {
  const whatsapp = whatsappLink(`Hello Adventra. ${message.request}.`);
  return (
    <>
      <Title words={message.title} />
      <motion.span aria-hidden="true" variants={line} className="mt-4 block h-[3px] w-full max-w-md origin-left bg-gold" />
      <motion.div variants={floors}>
        <motion.p variants={floor} className="mt-5 max-w-xl text-lg leading-snug">{message.text}</motion.p>
        <ul className="mt-5 grid max-w-xl gap-x-6 gap-y-2 sm:grid-cols-2">
          {message.points.map((point) => <motion.li key={point} variants={floor} className="border-l-[3px] border-gold pl-3 text-lg font-semibold leading-snug">{point}</motion.li>)}
        </ul>
        <motion.div variants={floor} className="mt-7 flex flex-wrap gap-3">
          <a href="#enquire" onClick={() => onAsk(message.request)} className="inline-flex min-h-12 items-center rounded-full bg-gold px-7 font-bold text-ink hover:bg-gold-light">{message.action}</a>
          {whatsapp && <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/70 px-6 font-bold hover:bg-white/10"><MessageCircle size={19} aria-hidden="true" /> WhatsApp us</a>}
        </motion.div>
      </motion.div>
    </>
  );
};

const shade = 'absolute inset-0 z-[3] bg-[linear-gradient(to_top,rgba(4,34,44,.95)_50%,rgba(4,34,44,.72)_70%,rgba(4,34,44,.1)_92%)] lg:bg-[linear-gradient(to_right,rgb(4,34,44)_32%,rgba(4,34,44,.8)_50%,rgba(4,34,44,0)_72%)]';
// On a wide screen the picture fills the side the words don't use.
const photo = 'absolute inset-0 h-full w-full object-cover lg:left-[30%] lg:w-[70%]';
const frame = 'relative isolate overflow-hidden rounded-2xl bg-navy text-white';
const inside = 'relative z-[4] px-5 pb-6 pt-44 sm:px-10 lg:pt-14';

interface LandShowcaseProps { onAsk: (request: string) => void }

// One box that stays in place while its picture and words change: selling, buying, then staying safe.
const LandShowcase = ({ onAsk }: LandShowcaseProps) => {
  const still = Boolean(useReducedMotion());
  const [{ current, previous }, setShown] = useState({ current: 0, previous: -1 });
  const [reading, setReading] = useState(false);

  const show = (index: number) => setShown((shown) => (index === shown.current ? shown : { current: index, previous: shown.current }));

  useEffect(() => {
    if (isPreview || reading) return undefined;
    const timer = window.setTimeout(() => show((current + 1) % messages.length), READING_TIME);
    return () => window.clearTimeout(timer);
  }, [current, reading]);

  // The admin shows all three at once, so each can be clicked and changed.
  if (isPreview) {
    return (
      <div className="space-y-6">
        {messages.map((message) => (
          <section key={message.id} className={frame}>
            <img src={message.image} alt={message.alt} className={`${photo} ${message.focus}`} />
            <div className={`${shade} pointer-events-none`} />
            <div className={inside}><Words message={message} onAsk={onAsk} /><p className="mt-8 font-bold">{message.tab}</p></div>
          </section>
        ))}
      </div>
    );
  }

  const message = messages[current];
  return (
    <section
      aria-label="Land"
      className={frame}
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') setReading(true); }}
      onPointerLeave={() => setReading(false)}
      onFocus={(event) => { if (event.target.matches(':focus-visible')) setReading(true); }}
      onBlur={() => setReading(false)}
    >
      <span className="slideshow absolute inset-0 block">
        {messages.map((item, index) => (
          <img key={item.id} src={item.image} alt={item.alt} aria-hidden={index !== current} data-slide={index === current ? 'current' : index === previous ? 'previous' : undefined} className={`${photo} ${item.focus}`} />
        ))}
      </span>
      <div className={shade} />
      <div className={inside}>
        <div className="grid lg:max-w-[560px]">
          {/* Invisible copies keep the box as tall as its longest message, so nothing below it jumps. */}
          {messages.map((item) => <div key={item.id} aria-hidden="true" className="pointer-events-none invisible [grid-area:1/1]"><Words message={item} onAsk={onAsk} /></div>)}
          <div className="[grid-area:1/1]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={message.id} initial={still ? false : 'waiting'} animate="built" exit={still ? undefined : 'gone'}>
                <Words message={message} onAsk={onAsk} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div role="group" aria-label="Land topics" className="mt-10 grid grid-cols-3 gap-3 sm:gap-6 lg:max-w-[640px]">
          {messages.map((item, index) => (
            <button key={item.id} type="button" aria-pressed={index === current} onClick={() => show(index)} className={`min-h-12 border-t-[3px] pt-2 text-left font-semibold leading-tight ${index === current ? 'border-gold' : 'border-white/40 text-white/80 hover:text-white'}`}>{item.tab}</button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LandShowcase;
