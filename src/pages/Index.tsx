"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Waves, Utensils, ShoppingBag, Heart, Hotel, Beer, Info, Activity, Star, ArrowRight } from 'lucide-react';
import GlassCard from '@/components/GlassCard';
import BottomNav from '@/components/BottomNav';
import JournalSidebar from '@/components/JournalSidebar';
import RafikiAI from '@/components/RafikiAI';
import { Link } from 'react-router-dom';

const categories = [
  { id: 'accommodation', icon: Hotel, label: 'Stay', color: '#00FBFF', img: 'pasted-image-2026-03-15T17-50-40-197Z-4.jpeg' },
  { id: 'sports', icon: Waves, label: 'Blue', color: '#00FBFF', img: 'pasted-image-2026-03-15T17-50-40-197Z-7.jpeg' },
  { id: 'bars', icon: Beer, label: 'Vibe', color: '#FF0080', img: 'pasted-image-2026-03-15T17-50-40-197Z-5.jpeg' },
  { id: 'restaurants', icon: Utensils, label: 'Eat', color: '#FF0080', img: 'pasted-image-2026-03-15T17-50-40-197Z-9.jpeg' },
  { id: 'shops', icon: ShoppingBag, label: 'Souk', color: '#FF0080', img: 'pasted-image-2026-03-15T17-50-40-197Z-10.jpeg' },
  { id: 'local', icon: Heart, label: 'Local', color: '#FF0080', img: 'pasted-image-2026-03-15T17-50-40-197Z-1.jpeg' },
  { id: 'directory', icon: Info, label: 'Info', color: '#00FBFF', img: 'pasted-image-2026-03-15T17-50-40-197Z-2.jpeg', path: '/directory' },
  { id: 'pulse', icon: Activity, label: 'Pulse', color: '#00FBFF', img: 'pasted-image-2026-03-15T17-50-40-197Z-2.jpeg', path: '/pulse' },
];

const featured = [
  { id: 'r2', name: 'Lichthaus', tag: 'Sunset Spot', img: 'pasted-image-2026-03-15T17-50-40-197Z-5.jpeg' },
  { id: 'a1', name: 'Medina Palms', tag: 'Luxury Stay', img: 'pasted-image-2026-03-15T17-50-40-197Z-4.jpeg' },
];

const Index = () => {
  return (
    <div className="min-h-screen pb-40 relative overflow-hidden">
      {/* Hero Background Image */}
      <div className="fixed inset-0 z-0">
        <img 
          src="pasted-image-2026-03-15T17-50-40-197Z-2.jpeg" 
          alt="Watamu Beach" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
      </div>
      
      <JournalSidebar />
      <RafikiAI />

      <main className="container mx-auto px-6 pt-16 relative z-10">
        {/* Logo & Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <img 
            src="pasted-image-2026-03-15T17-50-40-197Z-3.png" 
            alt="Tembea Watamu Logo" 
            className="h-28 mx-auto mb-8 drop-shadow-[0_0_20px_rgba(0,251,255,0.4)]"
          />
          <div className="inline-block glass px-4 py-1 rounded-full mb-4 border-[#00FBFF]/30">
            <span className="text-[#00FBFF] text-[10px] font-black uppercase tracking-[0.2em]">Premium Coastal Xperience</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85] mb-4">
            EXPLORE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FBFF] to-[#FF0080] animate-neon-pulse">WATAMU</span>
          </h1>
          <p className="text-white/40 text-sm max-w-xs mx-auto leading-relaxed">
            Your digital concierge to the most exclusive spots on the Kenyan coast.
          </p>
        </motion.div>

        {/* Featured Section */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xs font-black uppercase tracking-[0.3em] text-white/60">Featured Spots</h2>
            <div className="h-px flex-1 bg-white/10 mx-4" />
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
            {featured.map((item) => (
              <Link key={item.id} to={`/venue/${item.id}`} className="shrink-0 w-[80%] md:w-1/2">
                <GlassCard className="p-0 h-64 relative overflow-hidden group">
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <div className="flex items-center gap-1 text-[#00FBFF] mb-1">
                      <Star size={12} className="fill-[#00FBFF]" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">{item.tag}</span>
                    </div>
                    <h3 className="text-2xl font-black uppercase tracking-tighter">{item.name}</h3>
                  </div>
                  <div className="absolute top-6 right-6 glass p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight size={16} />
                  </div>
                </GlassCard>
              </Link>
            ))}
          </div>
        </section>

        {/* Category Grid */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xs font-black uppercase tracking-[0.3em] text-white/60">Categories</h2>
            <div className="h-px flex-1 bg-white/10 mx-4" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat, index) => (
              <Link key={cat.id} to={cat.path || `/category/${cat.id}`}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <GlassCard className="aspect-square flex flex-col items-center justify-center gap-4 group relative overflow-hidden p-0 border-white/5 hover:border-[#00FBFF]/30">
                    <img 
                      src={cat.img} 
                      alt={cat.label} 
                      className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700"
                    />
                    <div className="relative z-10 flex flex-col items-center gap-3">
                      <div 
                        className="p-4 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 group-hover:scale-110 transition-transform"
                        style={{ color: cat.color }}
                      >
                        <cat.icon size={24} />
                      </div>
                      <span className="font-black tracking-[0.2em] uppercase text-[9px] text-white/80 group-hover:text-white transition-colors">{cat.label}</span>
                    </div>
                  </GlassCard>
                </motion.div>
              </Link>
            ))}
          </div>
        </section>

        {/* Live Pulse Preview */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-16"
        >
          <Link to="/pulse">
            <GlassCard className="p-0 flex items-center justify-between overflow-hidden relative h-32 border-[#FF0080]/20">
              <img 
                src="pasted-image-2026-03-15T17-50-40-197Z-5.jpeg" 
                alt="Pulse" 
                className="absolute inset-0 w-full h-full object-cover opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
              <div className="relative z-10 p-8">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 bg-[#FF0080] rounded-full animate-pulse shadow-[0_0_10px_#FF0080]" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#FF0080]">Live Pulse</span>
                </div>
                <h3 className="text-xl font-black uppercase tracking-tighter">Sunset at Mida Creek is peaking...</h3>
              </div>
              <div className="relative z-10 pr-8 hidden md:block">
                <div className="glass p-3 rounded-full">
                  <Activity size={20} className="text-[#FF0080]" />
                </div>
              </div>
            </GlassCard>
          </Link>
        </motion.div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Index;