import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Search, User } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '@/config/site';

const categories = [
  { id: 'accommodation', area: 'Watamu coast', name: 'Stay', image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=85&w=900' },
  { id: 'sports', area: 'Ocean activities', name: 'Blue', image: 'https://images.unsplash.com/photo-1500930287596-c1ecaa373bb2?auto=format&fit=crop&q=85&w=900' },
  { id: 'safari', area: 'Wild Kenya', name: 'Safari', image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=85&w=900' },
  { id: 'realestate', area: 'Watamu homes', name: 'Wageni', image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=85&w=900' },
  { id: 'bars', area: 'Sunset spots', name: 'Vibe', image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=85&w=900' },
  { id: 'restaurants', area: 'Local tables', name: 'Eat', image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=85&w=900' },
  { id: 'shops', area: 'Watamu market', name: 'Shop', image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=85&w=900' },
  { id: 'local', area: 'Community', name: 'Heart', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=85&w=900' },
];

const normalizeRailPosition = (position: number) => {
  if (position >= categories.length * 2) return position - categories.length;
  if (position < 0) return position + categories.length * 2;
  return position;
};

const LandingPage = () => {
  const reduceMotion = useReducedMotion();
  const [railPosition, setRailPosition] = useState(categories.length);
  const [dragOffset, setDragOffset] = useState(0);
  const [isRailPaused, setIsRailPaused] = useState(false);
  const suppressClickUntil = useRef(0);
  const didDrag = useRef(false);
  const activeIndex = ((railPosition % categories.length) + categories.length) % categories.length;
  const current = categories[activeIndex];
  const visibleCategories = Array.from({ length: categories.length * 3 }, (_, offset) =>
    categories[offset % categories.length]
  );

  useEffect(() => {
    categories.slice(0, 8).forEach((category) => {
      const image = new Image();
      image.src = category.image;
    });
  }, []);

  useEffect(() => {
    if (reduceMotion || isRailPaused) return;

    const timer = window.setInterval(() => {
      setRailPosition((position) => normalizeRailPosition(position + 1));
    }, 6000);

    return () => window.clearInterval(timer);
  }, [reduceMotion, isRailPaused]);

  const handleDragStart = () => {
    setIsRailPaused(true);
  };

  const handleDrag = (_event: MouseEvent | TouchEvent | PointerEvent, info: { offset: { x: number } }) => {
    if (Math.abs(info.offset.x) > 8) {
      didDrag.current = true;
    }
    setDragOffset(info.offset.x);
  };

  const handleSwipe = (_event: MouseEvent | TouchEvent | PointerEvent, info: { offset: { x: number }; velocity: { x: number } }) => {
    setDragOffset(0);

    if (didDrag.current) {
      suppressClickUntil.current = Date.now() + 500;
      const projected = info.offset.x + info.velocity.x * 70;
      const steps = -Math.round(projected / 238);
      setRailPosition((position) => normalizeRailPosition(position + steps));
    }

    didDrag.current = false;
    window.setTimeout(() => setIsRailPaused(false), 1200);
  };

  const handleWheel = (event: React.WheelEvent<HTMLElement>) => {
    if (Math.abs(event.deltaX) < 18) return;

    event.preventDefault();
    setIsRailPaused(true);
    const steps = event.deltaX > 0 ? 1 : -1;
    setRailPosition((position) => normalizeRailPosition(position + steps));
    window.setTimeout(() => setIsRailPaused(false), 1200);
  };

  return (
    <main className="relative h-[100svh] min-h-[740px] overflow-hidden bg-[#073B4C] text-white">
      <motion.img
        key={current.id}
        initial={reduceMotion ? false : { opacity: 0.2, scale: 1.02 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.6, ease: [0.77, 0, 0.18, 1] }}
        src={current.image}
        alt={`Explore ${current.name} in Watamu`}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.55)_0%,rgba(0,0,0,.28)_42%,rgba(0,0,0,.08)_72%),linear-gradient(rgba(0,0,0,.12),rgba(0,0,0,.12))]" />

      <header className="absolute inset-x-0 top-0 z-30 h-20">
        <div className="flex h-full items-center px-10">
          <Link to="/" aria-label={`${siteConfig.name} home`} className="flex items-center gap-3">
            <span className="grid h-7 w-7 place-items-center rounded-full border border-white/70 text-xs">A</span>
            <span className="flex flex-col leading-none">
              <span className="text-[13px] font-bold uppercase tracking-[4px]">{siteConfig.shortName}</span>
              <span className="mt-1 text-[8px] uppercase tracking-[2px] text-white/70">{siteConfig.fundamentals}</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="absolute left-1/2 flex -translate-x-1/2 items-center gap-12">
            <Link to="/explore" className="relative py-3 text-[12px] font-semibold">Explore<span className="absolute bottom-0 left-0 h-[3px] w-7 bg-[#E2A83B]" /></Link>
            <Link to="/pulse" className="py-3 text-[12px] font-semibold">Pulse</Link>
            <Link to="/directory" className="py-3 text-[12px] font-semibold">Directory</Link>
            <Link to="/blog" className="py-3 text-[12px] font-semibold">Stories</Link>
            <button type="button" className="py-3 text-[12px] font-semibold" aria-label="Saved places">Saved</button>
            <Link to="/auth" className="py-3 text-[12px] font-semibold">Sign in</Link>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <button type="button" aria-label="Search" className="grid h-11 w-11 place-items-center rounded-full border border-white/0 transition hover:border-white/40"><Search size={20} /></button>
            <Link to="/auth" aria-label="Partner account" className="grid h-11 w-11 place-items-center rounded-full border border-white/0 transition hover:border-white/40"><User size={20} /></Link>
          </div>
        </div>
      </header>

      <section className="absolute left-[72px] top-[282px] z-20 max-w-[440px]">
        <div className="mb-5 h-1 w-7 bg-white" />
        <p className="mb-2 text-[24px] leading-none">{current.area}</p>
        <motion.h1
          key={`title-${current.id}`}
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.77, 0, 0.18, 1] }}
          style={{ fontFamily: '"Bebas Neue", sans-serif' }}
          className="max-w-[440px] text-[120px] uppercase leading-[.9]"
        >
          {current.name}
        </motion.h1>
        <p className="mt-[-5px] max-w-[390px] text-[14px] leading-[1.7] text-white/75">
          A slower way to discover Watamu, from quiet stays to clear-water adventures.
        </p>
        <div className="mt-7 flex items-center gap-4">
          <button type="button" aria-label={`Save ${current.name}`} className="grid h-12 w-12 place-items-center rounded-full bg-[#E2A83B] text-white"><Bookmark size={18} /></button>
          <Link to={current.id === 'realestate' ? '/wageni' : `/category/${current.id}`} className="grid h-11 w-[180px] place-items-center rounded-full border border-white/80 text-[12px] font-semibold">Open {current.name}</Link>
        </div>
      </section>

      <div
        className="absolute bottom-[143px] left-[592px] right-0 z-20 h-[325px] overflow-hidden"
        onMouseEnter={() => setIsRailPaused(true)}
        onMouseLeave={() => setIsRailPaused(false)}
        onFocus={() => setIsRailPaused(true)}
        onBlur={() => setIsRailPaused(false)}
      >
        <motion.section
          aria-label="Choose a category"
          drag={reduceMotion ? false : "x"}
          dragConstraints={{ left: -23800, right: 23800 }}
          dragElastic={0.08}
          dragMomentum
          onDragStart={handleDragStart}
          onDrag={handleDrag}
          onDragEnd={handleSwipe}
          onWheel={handleWheel}
          animate={{ x: -(railPosition * 238) + dragOffset }}
          transition={{ duration: reduceMotion ? 0 : 0.32, type: "spring", stiffness: 220, damping: 28 }}
          className="absolute left-0 top-0 flex cursor-grab touch-pan-y gap-7 active:cursor-grabbing"
        >
          {visibleCategories.map((category, index) => (
            <motion.div
              key={`loop-${index}-${category.id}`}
              initial={reduceMotion ? false : { opacity: 0.92, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: [0.77, 0, 0.18, 1] }}
            >
              <Link
                to={category.id === 'realestate' ? '/wageni' : `/category/${category.id}`}
                draggable={false}
                onClick={(event) => {
                  if (didDrag.current || Date.now() < suppressClickUntil.current) {
                    event.preventDefault();
                    didDrag.current = false;
                  }
                }}
                className="group relative flex h-[325px] w-[210px] shrink-0 overflow-hidden rounded-[14px] shadow-[0_24px_40px_rgba(0,0,0,.35)]"
              >
                <img src={category.image} alt={`Explore ${category.name} in Watamu`} draggable={false} className="h-full w-full select-none object-cover transition duration-700 group-hover:scale-105" loading="eager" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent" />
                <div className="absolute inset-x-5 bottom-5">
                  <div className="mb-3 h-[3px] w-5 bg-[#E2A83B]" />
                  <p className="text-[12px] text-white/85">{category.area}</p>
                  <h2 style={{ fontFamily: '"Bebas Neue", sans-serif' }} className="mt-1 text-[30px] uppercase leading-none">{category.name}</h2>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.section>
      </div>

      <div className="pointer-events-none absolute inset-0 hidden bg-black/10 md:block" />
    </main>
  );
};

export default LandingPage;
