"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Waves, Utensils, ShoppingBag, Heart, Hotel, Beer, 
  ArrowRight, Sparkles, Megaphone, Activity, Map as MapIcon,
  Compass, Home, Gem
} from 'lucide-react';
import GlassCard from '@/components/GlassCard';
import JournalSidebar from '@/components/JournalSidebar';
import RafikiAI from '@/components/RafikiAI';
import TopNav from '@/components/TopNav';
import WeatherWidget from '@/components/WeatherWidget';
import InteractiveMap from '@/components/InteractiveMap';
import Footer from '@/components/Footer';
import { Link } from 'react-router-dom';
import { pulseEvents, venues } from '@/data/watamuData';
import wageniCover from '@/assets/images/wageni-stay/cover.png';
import propertyCover from '@/assets/images/property-accommodation/cover.png';
import tastyCover from '@/assets/images/tasty/cover.png';
import blueCover from '@/assets/images/blue/cover.png';
import vibeCover from '@/assets/images/vibe/cover-1.png';
import heartCover from '@/assets/images/heart/cover.png';
import shopCover from '@/assets/images/shop-local/cover.png';

const leftCategories = [
  { id: 'accommodation', icon: Hotel, label: 'Property & Accommodation', img: propertyCover },
  { id: 'sports', icon: Waves, label: 'Blue', img: blueCover },
  { id: 'safari', icon: Compass, label: 'Safari & Excursions', img: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800' },
  { id: 'realestate', icon: Home, label: 'Wageni Stay', img: wageniCover },
];

const rightCategories = [
  { id: 'bars', icon: Beer, label: 'Vibe', img: vibeCover },
  { id: 'restaurants', icon: Utensils, label: 'Tasty', img: tastyCover },
  { id: 'shops', icon: ShoppingBag, label: 'SHOP LOCAL', img: shopCover },
  { id: 'local', icon: Heart, label: 'Heart', img: heartCover },
];

const Index = () => {
  const hiddenGems = venues.filter(v => v.isHiddenGem);
  
  const gemLoop = [...hiddenGems, ...hiddenGems, ...hiddenGems, ...hiddenGems, ...hiddenGems, ...hiddenGems];
  const pulseLoop = [...pulseEvents, ...pulseEvents, ...pulseEvents, ...pulseEvents, ...pulseEvents, ...pulseEvents];

  return (
    <div className="min-h-screen pb-40 relative">
      <TopNav />
      <RafikiAI />


      <main className="container mx-auto px-4 sm:px-6 pt-[170px] md:pt-[180px] relative z-10">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16 sm:mb-20"
        >
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter leading-[1.0] sm:leading-[0.95] mb-5 text-gray-900 drop-shadow-sm">
            ADVENTRA <br />
            <span className="summer-gradient">WATAMU</span>
          </h1>
          <p className="text-gray-700 text-base sm:text-lg max-w-xl mx-auto font-medium bg-white/10 backdrop-blur-sm rounded-full py-3 px-5 inline-block">
            Your sun-drenched guide to the Kenyan coast.
          </p>
        </motion.div>

        {/* Category Grid */}
        <section className="mb-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {[...leftCategories, ...rightCategories].map((cat, index) => (
              <Link key={cat.id} to={cat.id === 'realestate' ? '/wageni' : `/category/${cat.id}`}>
                <GlassCard 
                  animate={{ x: 0, opacity: 1 }}
                  initial={{ x: index % 2 === 0 ? -50 : 50, opacity: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.8, ease: "easeOut" }}
                  className="aspect-square max-h-[260px] sm:max-h-[300px] md:max-h-none flex flex-col justify-end p-0 group relative overflow-hidden border-white/60 rounded-[2.5rem]"
                >
                  <div className="absolute inset-0 overflow-hidden">
                    <img 
                      src={cat.img} 
                      alt={cat.label} 
                      className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                  <div className="relative z-10 flex flex-col justify-end h-full gap-3 p-5">
                    <div className="inline-flex items-center justify-center rounded-2xl bg-white/15 px-3 py-2 text-white text-xs uppercase tracking-[0.25em] backdrop-blur-xl border border-white/10 shadow-lg">
                      <cat.icon size={16} className="mr-2 text-[#A0F7FF]" /> {cat.label}
                    </div>
                    <div>
                      {cat.id === 'accommodation' ? (
                        <h3 className="text-2xl sm:text-3xl leading-tight"><span className="block text-[#A8BDA8]" style={{ fontFamily: '"Marcellus", serif' }}>Property &</span><span className="block text-[18px] text-[#F3E7D3] normal-case" style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic' }}>Accommodation</span></h3>
                      ) : cat.id === 'realestate' ? (
                        <h3 className="text-2xl sm:text-3xl leading-[.95]"><span className="block text-[#FFF9F0]" style={{ fontFamily: '"Bebas Neue", sans-serif' }}>Wageni</span><span className="block text-[#FFF9F0] italic" style={{ fontFamily: '"Cormorant Garamond", serif' }}>Stay</span></h3>
                      ) : cat.id === 'safari' ? (
                        <h3 className="text-2xl sm:text-3xl leading-[.95]"><span className="block text-[#F06445]" style={{ fontFamily: '"Alfa Slab One", serif' }}>Safari &</span><span className="block text-white italic" style={{ fontFamily: '"Marcellus", serif' }}>Excursions</span></h3>
                      ) : cat.id === 'sports' ? (
                        <h3 className="text-3xl font-black tracking-tight text-[#43C7F4] leading-tight" style={{ fontFamily: '"Bebas Neue", sans-serif' }}>Blue</h3>
                      ) : cat.id === 'bars' ? (
                        <h3 className="text-3xl font-black tracking-tight text-[#A78BFA] leading-tight" style={{ fontFamily: '"Bebas Neue", sans-serif' }}>Vibe</h3>
                      ) : cat.id === 'restaurants' ? (
                        <h3 className="text-3xl text-[#D8B7A5] leading-tight" style={{ fontFamily: '"Cormorant Garamond", serif' }}>Tasty</h3>
                      ) : cat.id === 'local' ? (
                        <h3 className="text-3xl text-[#DFA0A0] leading-tight" style={{ fontFamily: '"Bebas Neue", sans-serif' }}>Heart</h3>
                      ) : cat.id === 'shops' ? (
                        <h3 className="text-[24px] leading-[.95]"><span className="block text-[13px] text-[#F3E7D3] normal-case" style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic' }}>LOCAL</span><span className="block text-[#F4B183]" style={{ fontFamily: '"Marcellus", serif' }}>SHOP</span></h3>
                      ) : (
                        <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">{cat.label}</h3>
                      )}
                      <p className="mt-2 text-sm sm:text-base text-white/75 max-w-[90%]">
                        Explore the best of Watamu’s {cat.label.toLowerCase()} scene.
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </Link>
            ))}
          </div>
        </section>

        {/* Hidden Gems Section */}
        <section className="mb-24 relative overflow-hidden">
          <div className="flex items-center justify-between mb-8 px-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Gem className="text-[#00FBFF]" size={20} />
                <h2 className="text-3xl font-black uppercase tracking-tighter">Hidden Gems</h2>
              </div>
              <p className="text-gray-600 text-sm font-medium">Off the beaten path favorites</p>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#EAE7E2] to-transparent z-20 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#EAE7E2] to-transparent z-20 pointer-events-none" />
            
            <motion.div 
              className="flex gap-6 py-4"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ 
                duration: 40, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              style={{ width: "fit-content" }}
            >
              {gemLoop.map((gem, index) => (
                <Link key={`${gem.id}-${index}`} to={`/venue/${gem.id}`} className="min-w-[320px]">
                  <GlassCard className="p-0 overflow-hidden border-white h-full group">
                    <div className="h-52 relative">
                      <img src={gem.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
                      <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest">
                        {gem.category}
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2">{gem.name}</h3>
                      <p className="text-gray-500 text-xs line-clamp-2 mb-4">{gem.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black text-[#FF7F50] uppercase tracking-widest">{gem.vibe}</span>
                        <ArrowRight size={16} className="text-gray-300 group-hover:text-[#00FBFF] transition-colors" />
                      </div>
                    </div>
                  </GlassCard>
                </Link>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Pulse Section */}
        <section className="mb-24 relative overflow-hidden">
          <div className="flex items-center justify-between mb-8 px-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Activity className="text-[#FF7F50] animate-pulse" size={20} />
                <h2 className="text-3xl font-black uppercase tracking-tighter">The Pulse</h2>
              </div>
              <p className="text-gray-600 text-sm font-medium">What's happening right now</p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#EAE7E2] to-transparent z-20 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#EAE7E2] to-transparent z-20 pointer-events-none" />

            <motion.div 
              className="flex gap-8 py-4"
              animate={{ x: ["-50%", "0%"] }}
              transition={{ 
                duration: 45, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              style={{ width: "fit-content" }}
            >
              {pulseLoop.map((event, index) => (
                <div key={`${event.id}-${index}`} className="min-w-[480px]">
                  <GlassCard className="p-0 overflow-hidden flex flex-col md:flex-row h-full border-white">
                    <div className="md:w-2/5 h-52 md:h-auto relative">
                      <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black border border-white/20">
                        {event.type}
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                        <p className="text-gray-600 text-sm line-clamp-2">{event.description}</p>
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-[10px] font-black text-[#00FBFF] uppercase tracking-widest">{event.time}</span>
                        <button className="text-xs font-black uppercase tracking-widest flex items-center gap-2 text-gray-900">
                          Details <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  </GlassCard>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Map & Weather Section */}
        <section className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <InteractiveMap />
            </div>
            <div>
              <WeatherWidget />
            </div>
          </div>
        </section>

        {/* Advertise Section */}
        <section className="mb-24">
          <Link to="/advertise">
            <GlassCard className="p-12 border-white text-center relative overflow-hidden group min-h-[400px] flex flex-col items-center justify-center">
              {/* Background Image */}
              <img 
                src="https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&q=80&w=2000" 
                className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000" 
                alt="Coastal Background" 
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#00FBFF]/20 to-[#FF7F50]/20 mix-blend-overlay" />
              
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00FBFF] via-[#FF7F50] to-[#00FBFF] animate-marquee" />
              
              <div className="relative z-10">
                <Megaphone className="mx-auto mb-6 text-[#FF7F50] group-hover:scale-125 transition-transform duration-500 drop-shadow-[0_0_15px_rgba(255,127,80,0.5)]" size={64} />
                <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-4 text-gray-900">Advertise Your Business</h2>
                <p className="text-gray-800 text-xl max-w-2xl mx-auto mb-8 font-bold">
                  Join the most premium digital directory on the coast. Reach thoughtful travelers and grow your brand with ADVENTRA.
                </p>
                <div className="inline-flex items-center gap-3 bg-black text-white px-12 py-6 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-transform shadow-2xl relative overflow-hidden group/btn">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
                  GET STARTED NOW <ArrowRight size={20} />
                </div>
              </div>
            </GlassCard>
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;