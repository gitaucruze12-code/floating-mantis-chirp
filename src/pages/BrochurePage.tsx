"use client";

import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Utensils, Beer, Sparkles, Calendar, MapPin } from 'lucide-react';
import { venues } from '@/data/watamuData';
import GlassCard from '@/components/GlassCard';
import BottomNav from '@/components/BottomNav';

const BrochurePage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const venue = venues.find(v => v.id === id);

  if (!venue) return null;

  const isRestaurant = venue.category === 'restaurants' || venue.category === 'bars';

  return (
    <div className="min-h-screen pb-32 relative bg-[#FFFDF5]">
      <div className="fixed inset-0 liquid-bg-summer opacity-10 pointer-events-none" />
      
      <main className="container mx-auto px-6 pt-12 relative z-10">
        <button 
          onClick={() => navigate(-1)}
          className="glass p-3 rounded-full mb-8"
        >
          <ArrowLeft size={20} />
        </button>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-black uppercase tracking-tighter summer-gradient mb-2">
              {venue.name}
            </h1>
            <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">
              {isRestaurant ? 'Menu & Specials' : 'Brochure & Offerings'}
            </p>
          </div>

          <div className="grid gap-8">
            {/* Featured Section */}
            <GlassCard className="p-8 border-white">
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="text-[#FFD700]" size={24} />
                <h2 className="text-2xl font-black uppercase tracking-tight">What's Special</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <img src={venue.image} className="w-full h-64 object-cover rounded-[2rem] shadow-lg" alt="" />
                </div>
                <div className="space-y-6">
                  <div className="bg-white/40 p-6 rounded-[2rem] border border-white/20">
                    <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                      <Calendar size={18} className="text-[#FF7F50]" />
                      Weekly Events
                    </h3>
                    <p className="text-sm text-gray-600">
                      {venue.name === 'Papa Remo' ? 'Beach Parties every Thursday! Great food, drinks, and the best coastal vibes.' : 'Daily sunset sessions and live acoustic music.'}
                    </p>
                  </div>
                  <div className="bg-white/40 p-6 rounded-[2rem] border border-white/20">
                    <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                      <Utensils size={18} className="text-[#00FBFF]" />
                      Signature Dish
                    </h3>
                    <p className="text-sm text-gray-600">
                      Freshly caught seafood platter with local Swahili spices and coconut rice.
                    </p>
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Menu/Details Grid */}
            <div className="grid md:grid-cols-2 gap-8">
              <GlassCard className="p-8 border-white">
                <h3 className="text-xl font-black mb-6 uppercase tracking-tight flex items-center gap-2">
                  <Beer size={20} className="text-[#FF7F50]" />
                  {isRestaurant ? 'Drinks & Cocktails' : 'Activities'}
                </h3>
                <div className="space-y-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex justify-between items-center border-b border-gray-100 pb-2">
                      <span className="font-bold text-sm">Coastal Breeze {isRestaurant ? 'Cocktail' : 'Tour'}</span>
                      <span className="text-[#00FBFF] font-black">KES {i * 500}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard className="p-8 border-white">
                <h3 className="text-xl font-black mb-6 uppercase tracking-tight flex items-center gap-2">
                  <Utensils size={20} className="text-[#00FBFF]" />
                  {isRestaurant ? 'Main Courses' : 'Pricing'}
                </h3>
                <div className="space-y-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex justify-between items-center border-b border-gray-100 pb-2">
                      <span className="font-bold text-sm">Swahili {isRestaurant ? 'Platter' : 'Experience'}</span>
                      <span className="text-[#FF7F50] font-black">KES {i * 1200}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>

            {/* Location Info */}
            <GlassCard className="p-8 border-white text-center">
              <MapPin className="text-[#FF7F50] mx-auto mb-4" size={32} />
              <h3 className="text-xl font-black mb-2 uppercase tracking-tight">Find Us</h3>
              <p className="text-gray-500 text-sm mb-6">Located in the heart of Watamu, just steps away from the crystal clear waters.</p>
              <button className="bg-black text-white font-black px-10 py-4 rounded-full hover:scale-105 transition-transform">
                GET DIRECTIONS
              </button>
            </GlassCard>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default BrochurePage;