import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, User } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { isPreview } from '@/cms/content';
import { editableText } from '@/cms/editable';
import AccountMenu from '@/components/site/AccountMenu';
import BrandLogo from '@/components/BrandLogo';
import { siteConfig } from '@/config/site';
import { getPageTagline } from '@/lib/pageTagline';
import SearchDialog from '@/components/SearchDialog';
import { useEndlessRail } from '@/hooks/useEndlessRail';
import wageniCover from '@/assets/images/home/wageni.jpg';
import { photoUrl } from '@/data/photos';
import tastyCover from '@/assets/images/home/tasty.jpg';
import blueCover from '@/assets/images/home/blue.jpg';
import vibeCover from '@/assets/images/home/vibe.jpg';
import heartCover from '@/assets/images/home/heart.jpg';
import shopCover from '@/assets/images/home/shop-large.jpg';

const categories = [
  { id: 'accommodation', area: 'Watamu coast', name: 'Property & Accommodation', image: photoUrl('watamu-beach') },
  { id: 'safari', area: 'Wild land, blue ocean', name: 'Safari & Blue', image: blueCover },
  { id: 'realestate', area: 'Watamu homes', name: 'Wageni Stay', image: wageniCover },
  { id: 'bars', area: 'Sunset spots', name: 'Vibe', image: vibeCover },
  { id: 'restaurants', area: 'Local tables', name: 'Tasty', image: tastyCover },
  { id: 'shops', area: 'Watamu market', name: 'SHOP LOCAL', image: shopCover },
  { id: 'local', area: 'Community', name: 'Heart', image: heartCover },
];


interface TitleLine { words: string; font: string; color: string; italic?: boolean; big: string; small: string }

const MARCELLUS = '"Marcellus", serif';
const CORMORANT = '"Cormorant Garamond", serif';
const BEBAS = '"Bebas Neue", sans-serif';
const SLAB = '"Alfa Slab One", serif';

// Each part of the landing title: big on the left, small on the cards.
const titles: Record<string, { heading: string; card: string; lines: TitleLine[] }> = {
  accommodation: { heading: 'text-[52px] leading-[.92] sm:text-[58px]', card: 'text-[18px] leading-[1.05]', lines: [
    { words: 'Property &', font: MARCELLUS, color: '#A8BDA8', big: '', small: '' },
    { words: 'Accommodation', font: CORMORANT, color: '#E8DDC7', italic: true, big: 'text-[35px] sm:text-[42px]', small: 'text-[13px] normal-case' },
  ] },
  realestate: { heading: 'text-[92px] leading-[.82]', card: 'text-[26px] leading-[.95]', lines: [
    { words: 'Wageni', font: BEBAS, color: '#FFF9F0', big: '', small: '' },
    { words: 'Stay', font: CORMORANT, color: '#FFF9F0', italic: true, big: 'text-[35px] sm:text-[42px]', small: '' },
  ] },
  safari: { heading: 'text-[44px] leading-[.88] sm:text-[66px]', card: 'text-[20px] leading-[.95]', lines: [
    { words: 'Safari &', font: SLAB, color: '#F06445', big: '', small: '' },
    { words: 'Blue', font: MARCELLUS, color: '#FFFFFF', italic: true, big: '', small: '' },
  ] },
  bars: { heading: 'text-[120px] leading-[.9]', card: 'text-[30px] leading-none normal-case', lines: [{ words: 'Vibe', font: BEBAS, color: '#A78BFA', big: '', small: '' }] },
  restaurants: { heading: 'text-[120px] leading-[.9]', card: 'text-[30px] leading-none normal-case', lines: [{ words: 'Tasty', font: CORMORANT, color: '#D8B7A5', big: '', small: '' }] },
  shops: { heading: 'text-[120px] leading-[.9]', card: 'text-[20px] leading-[.95]', lines: [
    { words: 'LOCAL', font: CORMORANT, color: '#F3E7D3', italic: true, big: 'text-[24px] sm:text-[28px]', small: 'text-[12px] normal-case' },
    { words: 'SHOP', font: MARCELLUS, color: '#F4B183', big: 'text-[58px] sm:text-[68px]', small: '' },
  ] },
  local: { heading: 'text-[120px] leading-[.9]', card: 'text-[30px] leading-none normal-case', lines: [{ words: 'Heart', font: BEBAS, color: '#DFA0A0', big: '', small: '' }] },
};

const lineStyle = (line: TitleLine): React.CSSProperties => ({ fontFamily: line.font, color: line.color, fontStyle: line.italic ? 'italic' : undefined });

// One line of the big title. Letters arrive one by one, and words never break in the middle.
const AnimatedLine = ({ line, delay, still }: { line: TitleLine; delay: number; still: boolean }) => {
  const { text, style, marker } = editableText(line.words);
  let position = 0;
  return (
    <span className={`block ${line.big}`} style={{ ...lineStyle(line), ...style }} aria-label={text} {...marker}>
      {text.split(' ').map((word, wordIndex) => (
        <React.Fragment key={wordIndex}>
          {wordIndex > 0 && ' '}
          <span className="inline-block whitespace-nowrap" aria-hidden="true">
            {[...word].map((letter) => {
              const index = position++;
              return (
                <motion.span
                  key={index}
                  initial={still ? false : { opacity: 0, y: 10, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={still ? undefined : { opacity: 0, y: -8, filter: 'blur(3px)' }}
                  transition={{ duration: still ? 0 : 0.38, delay: still ? 0 : delay + index * 0.018 }}
                  className="inline-block"
                >{letter}</motion.span>
              );
            })}
          </span>
        </React.Fragment>
      ))}
    </span>
  );
};

const CardLine = ({ line }: { line: TitleLine }) => {
  const { text, style, marker } = editableText(line.words, false);
  return <span className={`block ${line.small}`} style={{ ...lineStyle(line), ...style }} {...marker}>{text}</span>;
};

const CARD_STEP = 238; // 210px card and 28px gap
// Three rounds of cards, so the row is always full while it loops.
const railCards = [...categories, ...categories, ...categories];

const LandingPage = () => {
  const { pathname } = useLocation();
  const reduceMotion = useReducedMotion();
  const { x, activeIndex, setResting, showCard, panHandlers } = useEndlessRail(categories.length, CARD_STEP, Boolean(reduceMotion) || isPreview);
  const current = categories[activeIndex];
  const title = titles[current.id];
  const buttonColour = title.lines[title.lines.length - 1].words === 'SHOP' ? '#F4B183' : title.lines[0].color;

  return (
    <main className="relative h-[100svh] min-h-[700px] md:min-h-[960px] lg:min-h-[740px] overflow-hidden bg-[#073B4C] text-white">
      {categories.map((category, index) => (
        <img
          key={category.id}
          src={category.image}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1400ms] ease-in-out ${index === activeIndex ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`}
        />
      ))}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.55)_0%,rgba(0,0,0,.28)_42%,rgba(0,0,0,.08)_72%),linear-gradient(rgba(0,0,0,.12),rgba(0,0,0,.12))]" />

      <header className="absolute inset-x-0 top-0 z-30 h-20 bg-gradient-to-b from-black/80 via-black/50 to-transparent">
        <div className="flex h-full items-center px-4 lg:px-10">
          <Link to="/" aria-label={`${siteConfig.name} home`} className="flex items-center gap-3">
            <BrandLogo />
            <span className="flex flex-col leading-none max-sm:hidden">
              <span className="text-xs uppercase tracking-[2px] text-white/70">{getPageTagline(pathname)}</span>
            </span>
          </Link>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            <SearchDialog className="grid h-11 w-11 place-items-center rounded-full border border-white/0 transition hover:border-white/40" />
            <AccountMenu><Link to="/auth" aria-label="Sign in" className="grid h-11 w-11 place-items-center rounded-full border border-white/0 transition hover:border-white/40"><User size={20} /></Link></AccountMenu>
          </div>
        </div>
      </header>

      <section className="landing-intro absolute left-5 right-5 top-[100px] z-20 max-w-[440px] origin-bottom-left md:bottom-[430px] md:left-10 md:right-auto md:top-auto md:scale-[1.35] lg:bottom-auto lg:left-[72px] lg:top-[282px] lg:scale-100">
        <div className="mb-5 h-1 w-7 bg-ivory" />
        <p className="mb-2 text-[24px] leading-none">{current.area}</p>
        <div className="flex h-[124px] items-end">
        <AnimatePresence mode="wait">
        <motion.h1
          key={`title-${current.id}`}
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.77, 0, 0.18, 1] }}
          className={`max-w-[440px] uppercase ${title.heading}`}
        >
          {title.lines.map((line, index) => <AnimatedLine key={line.words} line={line} delay={index * 0.14} still={Boolean(reduceMotion)} />)}
        </motion.h1>
        </AnimatePresence>
        </div>
        <p className="mt-3 max-w-[390px] text-[14px] leading-[1.7] text-white/75">
          A slower way to discover Watamu, from quiet stays to clear-water adventures.
        </p>
        <div className="mt-7 flex items-center gap-4">
          <Link
            to={current.id === 'realestate' ? '/wageni' : `/category/${current.id}`}
            aria-label={`Open ${current.name}`}
            style={{
              backgroundColor: buttonColour,
              color: '#073B4C',
            }}
            className="grid h-12 w-12 place-items-center rounded-full text-white shadow-[0_12px_30px_rgba(0,0,0,.22)] transition-[transform,background-color] duration-500 hover:scale-105"
          ><ArrowRight size={20} /></Link>
          <Link to="/home" className="grid h-12 w-[180px] place-items-center rounded-full border border-white/80 text-sm font-semibold">Open</Link>
        </div>
      </section>

      <div
        className="absolute bottom-6 left-5 right-0 z-20 h-[220px] md:bottom-10 md:left-10 md:h-[340px] lg:bottom-[143px] lg:left-[592px] lg:h-[325px] overflow-hidden"
        onMouseEnter={() => setResting(true)}
        onMouseLeave={() => setResting(false)}
        onBlur={() => setResting(false)}
      >
        <motion.section
          aria-label="Choose a category"
          {...panHandlers}
          style={{ x }}
          className="absolute left-0 top-0 flex cursor-grab touch-pan-y gap-7 will-change-transform active:cursor-grabbing"
        >
          {railCards.map((category, index) => {
            const isCopy = index >= categories.length;
            return (
              <Link
                key={`${category.id}-${index}`}
                to={category.id === 'realestate' ? '/wageni' : `/category/${category.id}`}
                draggable={false}
                aria-hidden={isCopy || undefined}
                tabIndex={isCopy ? -1 : undefined}
                onFocus={(event) => {
                  if (!event.currentTarget.matches(':focus-visible')) return;
                  setResting(true);
                  showCard(index);
                  event.currentTarget.closest('section')?.parentElement?.scrollTo({ left: 0, behavior: 'instant' });
                }}
                className="group relative flex h-[220px] w-[210px] md:h-[340px] lg:h-[325px] shrink-0 overflow-hidden rounded-[14px] shadow-[0_24px_40px_rgba(0,0,0,.35)]"
              >
                <img src={category.image} alt={`Explore ${category.name} in Watamu`} draggable={false} className="h-full w-full select-none object-cover transition duration-700 group-hover:scale-105" loading="eager" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent" />
                <div className="absolute inset-x-5 bottom-5">
                  <div className="mb-3 h-[3px] w-5 bg-[#B88207]" />
                  <p className="text-[12px] text-white/85">{category.area}</p>
                  <h2 className={`mt-1 uppercase ${titles[category.id].card}`}>
                    {titles[category.id].lines.map((line) => <CardLine key={line.words} line={line} />)}
                  </h2>
                </div>
              </Link>
            );
          })}
        </motion.section>
      </div>

      <div className="pointer-events-none absolute inset-0 hidden bg-black/10 md:block" />
    </main>
  );
};

export default LandingPage;
