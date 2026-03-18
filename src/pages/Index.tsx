"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Waves, Utensils, ShoppingBag, Heart, Hotel, Beer, 
  ArrowRight, Sparkles, Megaphone, Activity, Map as MapIcon,
  Compass, Home, Gem
} from 'lucide-react';
import GlassCard from '@/components/GlassCard';
import BottomNav from '@/components/BottomNav';
import JournalSidebar from '@/components/JournalSidebar';
import RafikiAI from '@/components/RafikiAI';
import TopNav from '@/components/TopNav';
import NewsTicker from '@/components/NewsTicker';
import WeatherWidget from '@/components/WeatherWidget';
import InteractiveMap from '@/components/InteractiveMap';
import { Link } from 'react-router-dom';
import { pulseEvents, venues } from '@/data/watamuData';

const leftCategories = [
  { id: 'accommodation', icon: Hotel, label: 'Stay', img: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=800' },
  { id: 'sports', icon: Waves, label: 'Blue', img: 'https://images.unsplash.com/photo-1500930287596-c1ecaa373bb2?auto=format&fit=crop&q=80&w=800' },
  { id: 'safari', icon: Compass, label: 'Safari', img: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800' },
  { id: 'realestate', icon: Home, label: 'Wageni', img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800' },
];

const rightCategories = [
  { id: 'bars', icon: Beer, label: 'Vibe', img: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800' },
  { id: 'restaurants', icon: Utensils, label: 'Eat', img: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=800' },
  { id: 'shops', icon: ShoppingBag, label: 'Souk', img: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=800' },
  { id: 'local', icon: Heart, label: 'Heart', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800' },
];

const Index = () => {
  const hiddenGems = venues.filter(v => v.isHiddenGem);

  return (
    <div className="min-h-screen pb-40 relative">
      <TopNav />
      <JournalSidebar />
      <RafikiAI />

      <div className="fixed top-24 left-0 right-0 z-[80]">
        <NewsTicker />
      </div>

      <main className="container mx-auto px-6 pt-48 md:pt-56 relative z-10">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-[0.8] mb-6 text-gray-900 drop-shadow-sm">
            KARIBU <br />
            <span className="summer-gradient">WATAMU</span>
          </h1>
          <p className="text-gray-700 text-lg max-w-md mx-auto font-medium bg-white/10 backdrop-blur-sm rounded-full py-2 px-4 inline-block">
            Your sun-drenched guide to the Kenyan coast.
          </p>
        </motion.div>

        {/* Category Grid - Reduced Size */}
        <section className="mb-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-5xl mx-auto">
            {leftCategories.map((cat, index) => (
              <Link key={cat.id} to={`/category/${cat.id}`}>
                <GlassCard 
                  animate={{ x: 0, opacity: 1 }}
                  initial={{ x: -150, opacity: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.8, ease: "easeOut" }}
                  className="aspect-[4/5] flex flex-col items-center justify-end p-3 group relative overflow-hidden border-white/60 scale-90"
                >
                  <img 
                    src={cat.img} 
                    alt={cat.label} 
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="relative z-10 text-center">
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mx-auto mb-2 border border-white/30">
                      <cat.icon size={16} className="text-white" />
                    </div>
                    <span className="font-black tracking-widest uppercase text-[9px] text-white">{cat.label}</span>
                  </div>
                </GlassCard>
              </Link>
            ))}
            {rightCategories.map((cat, index) => (
              <Link key={cat.id} to={`/category/${cat.id}`}>
                <GlassCard 
                  animate={{ x: 0, opacity: 1 }}
                  initial={{ x: 150, opacity: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.8, ease: "easeOut" }}
                  className="aspect-[4/5] flex flex-col items-center justify-end p-3 group relative overflow-hidden border-white/60 scale-90"
                >
                  <img 
                    src={cat.img} 
                    alt={cat.label} 
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="relative z-10 text-center">
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mx-auto mb-2 border border-white/30">
                      <cat.icon size={16} className="text-white" />
                    </div>
                    <span className="font-black tracking-widest uppercase text-[9px] text-white">{cat.label}</span>
                  </div>
                </GlassCard>
              </Link>
            ))}
          </div>
        </section>

        {/* Hidden Gems Section - Smooth Sliding & Disappearing */}
        <section className="mb-24 relative">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Gem className="text-[#00FBFF]" size={20} />
                <h2 className="text-3xl font-black uppercase tracking-tighter">Hidden Gems</h2>
              </div>
              <p className="text-gray-600 text-sm font-medium">Off the beaten path favorites</p>
            </div>
          </div>
          
          <div className="relative overflow-hidden -mx-6 px-6">
            {/* Fade Masks */}
            <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#EAE7E2] to-transparent z-20 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#EAE7E2] to-transparent z-20 pointer-events-none" />
            
            <motion.div 
              className="flex gap-6 pb-8"
              animate={{ x: [0, -1000] }}
              transition={{ 
                duration: 40, 
                repeat: Infinity, 
                ease: "linear" 
              }}
            >
              {[...hiddenGems, ...hiddenGems].map((gem, index) => (
                <Link key={`${gem.id}-${index}`} to={`/venue/${gem.id}`} className="min-w-[280px] md:min-w-[320px]">
                  <GlassCard className="p-0 overflow-hidden border-white h-full group">
                    <div className="h-48 relative">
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

        {/* Pulse Section - Smooth Sliding & Disappearing */}
        <section className="mb-24 relative">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Activity className="text-[#FF7F50] animate-pulse" size={20} />
                <h2 className="text-3xl font-black uppercase tracking-tighter">The Pulse</h2>
              </div>
              <p className="text-gray-600 text-sm font-medium">What's happening right now</p>
            </div>
            <Link to="/pulse" className="text-[#FF7F50] font-bold text-sm flex items-center gap-1">
              VIEW ALL <ArrowRight size={16} />
            </Link>
          </div>

          <div className="relative overflow-hidden -mx-6 px-6">
            <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#EAE7E2] to-transparent z-20 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#EAE7E2] to-transparent z-20 pointer-events-none" />

            <motion.div 
              className="flex gap-8 pb-8"
              animate={{ x: [-1000, 0] }}
              transition={{ 
                duration: 40, 
                repeat: Infinity, 
                ease: "linear" 
              }}
            >
              {[...pulseEvents, ...pulseEvents].map((event, index) => (
                <div key={`${event.id}-${index}`} className="min-w-[400px]">
                  <GlassCard className="p-0 overflow-hidden flex flex-col md:flex-row h-full border-white">
                    <div className="md:w-2/5 h-48 md:h-auto relative">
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
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <MapIcon className="text-[#00FBFF]" size={20} />
                <h2 className="text-3xl font-black uppercase tracking-tighter">Explore & Conditions</h2>
              </div>
              <p className="text-gray-600 text-sm font-medium">Find your way and check the wind</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <InteractiveMap />
            </div>
            <div>
              <WeatherWidget />
            </div>
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
};

export default Index;