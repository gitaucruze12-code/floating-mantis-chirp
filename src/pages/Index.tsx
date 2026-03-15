"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Waves, Utensils, ShoppingBag, Heart, Hotel, Beer, Info, Activity } from 'lucide-react';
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
  { id: 'directory', icon: Info, label: 'Info', color: '#00FBFF', img: 'pasted-image-2026-03-15T17-50-40-197Z-2.jpeg' },
  { id: 'pulse', icon: Activity, label: 'Pulse', color: '#00FBFF', img: 'pasted-image-2026-03-15T17-50-40-197Z-2.jpeg' },
];

const Index = () => {
  return (
    <div className="min-h-screen pb-32 relative overflow-hidden">
      {/* Hero Background Image */}
      <div className="fixed inset-0 z-0">
        <img 
          src="pasted-image-2026-03-15T17-50-40-197Z-2.jpeg" 
          alt="Watamu Beach" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/80 via-transparent to-[#050505]" />
      </div>
      
      <JournalSidebar />
      <RafikiAI />

      <main className="container mx-auto px-6 pt-12 relative z-10">
        {/* Logo & Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <img 
            src="pasted-image-2026-03-15T17-50-40-197Z-3.png" 
            alt="Tembea Watamu Logo" 
            className="h-32 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
          />
          <h2 className="text-white/60 uppercase tracking-[0.3em] text-xs mb-2">The Premium Coastal Xperience</h2>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">
            KARIBU <br />
            <span className="text-[#00FBFF] animate-neon-pulse neon-glow">WATAMU</span>
          </h1>
        </motion.div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat, index) => (
            <Link key={cat.id} to={`/category/${cat.id}`}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <GlassCard className="aspect-square flex flex-col items-center justify-center gap-4 group relative overflow-hidden p-0">
                  <img 
                    src={cat.img} 
                    alt={cat.label} 
                    className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                  <div className="relative z-10 flex flex-col items-center gap-3">
                    <div 
                      className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20"
                      style={{ color: cat.color }}
                    >
                      <cat.icon size={24} />
                    </div>
                    <span className="font-bold tracking-widest uppercase text-[10px]">{cat.label}</span>
                  </div>
                </GlassCard>
              </motion.div>
            </Link>
          ))}
        </div>

        {/* Live Pulse Preview */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-12"
        >
          <Link to="/category/pulse">
            <GlassCard className="p-0 flex items-center justify-between overflow-hidden relative h-32">
              <img 
                src="pasted-image-2026-03-15T17-50-40-197Z-5.jpeg" 
                alt="Pulse" 
                className="absolute inset-0 w-full h-full object-cover opacity-50"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />
              <div className="relative z-10 p-8">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">Live Pulse</span>
                </div>
                <h3 className="text-xl font-bold">Sunset at Mida Creek is peaking...</h3>
              </div>
            </motion.div>
          </Link>
        </motion.div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Index;