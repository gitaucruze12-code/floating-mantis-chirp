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
  { id: 'accommodation', icon: Hotel, label: 'Stay', color: '#00FBFF' },
  { id: 'sports', icon: Waves, label: 'Blue', color: '#00FBFF' },
  { id: 'bars', icon: Beer, label: 'Vibe', color: '#FF0080' },
  { id: 'restaurants', icon: Utensils, label: 'Eat', color: '#FF0080' },
  { id: 'shops', icon: ShoppingBag, label: 'Souk', color: '#FF0080' },
  { id: 'local', icon: Heart, label: 'Local', color: '#FF0080' },
  { id: 'directory', icon: Info, label: 'Info', color: '#00FBFF' },
  { id: 'pulse', icon: Activity, label: 'Pulse', color: '#00FBFF' },
];

const Index = () => {
  return (
    <div className="min-h-screen pb-32 relative overflow-hidden">
      {/* Liquid Background */}
      <div className="fixed inset-0 liquid-bg opacity-20 pointer-events-none" />
      
      <JournalSidebar />
      <RafikiAI />

      <main className="container mx-auto px-6 pt-20 relative z-10">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-white/60 uppercase tracking-[0.3em] text-sm mb-4">The Premium Coastal Xperience</h2>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none">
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
                <GlassCard className="aspect-square flex flex-col items-center justify-center gap-4 group">
                  <div 
                    className="p-4 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors"
                    style={{ color: cat.color }}
                  >
                    <cat.icon size={32} />
                  </div>
                  <span className="font-bold tracking-widest uppercase text-xs">{cat.label}</span>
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
          <GlassCard className="p-8 flex items-center justify-between overflow-hidden relative">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest text-white/60">Live Pulse</span>
              </div>
              <h3 className="text-2xl font-bold">Sunset at Mida Creek is peaking right now.</h3>
            </div>
            <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-[#FF0080]/20 to-transparent" />
          </GlassCard>
        </motion.div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Index;