"use client";

import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  MessageCircle, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Share2, 
  Heart,
  Info,
  Star
} from 'lucide-react';
import { venues } from '@/data/watamuData';
import GlassCard from '@/components/GlassCard';
import BottomNav from '@/components/BottomNav';

const VenueDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const venue = venues.find(v => v.id === id);

  useEffect(() => {
    if (venue) {
      const saved = localStorage.getItem('watamu_journal');
      const history = saved ? JSON.parse(saved) : [];
      if (!history.includes(venue.name)) {
        const newHistory = [venue.name, ...history].slice(0, 10);
        localStorage.setItem('watamu_journal', JSON.stringify(newHistory));
      }
    }
  }, [venue]);

  if (!venue) return null;

  return (
    <div className="min-h-screen pb-32 relative bg-[#FFFDF5]">
      <div className="fixed inset-0 liquid-bg-summer opacity-10 pointer-events-none" />
      
      {/* Hero Image Section */}
      <div className="relative h-[50vh] w-full overflow-hidden">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          src={venue.image} 
          alt={venue.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FFFDF5] via-transparent to-black/20" />
        
        <div className="absolute top-8 left-6 right-6 flex justify-between items-center z-20">
          <button 
            onClick={() => navigate(-1)}
            className="glass p-3 rounded-full"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex gap-3">
            <button className="glass p-3 rounded-full">
              <Share2 size={20} />
            </button>
            <button className="glass p-3 rounded-full">
              <Heart size={20} className="text-[#FF7F50]" />
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 left-6 right-6 z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-[#00FBFF] text-black text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider">
                {venue.category}
              </span>
              {venue.status === 'Verified' && (
                <div className="flex items-center gap-1 text-[#FF7F50] text-[10px] font-bold">
                  <ShieldCheck size={12} />
                  VERIFIED
                </div>
              )}
            </div>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-2 text-black">
              {venue.name}
            </h1>
            <div className="flex items-center gap-4 text-gray-600 text-sm">
              <div className="flex items-center gap-1">
                <MapPin size={14} />
                <span>Watamu, Kenya</span>
              </div>
              <div className="flex items-center gap-1">
                <Star size={14} className="text-yellow-500 fill-yellow-500" />
                <span>4.9 (120+ reviews)</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <main className="container mx-auto px-6 -mt-6 relative z-30">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <GlassCard className="p-8 border-white">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Info size={20} className="text-[#00FBFF]" />
                About this spot
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                {venue.description} Experience the authentic vibe of Watamu at {venue.name}. 
                Known for its exceptional service and unique coastal atmosphere.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="bg-white/50 p-4 rounded-2xl border border-gray-100">
                  <span className="text-[10px] text-gray-400 uppercase block mb-1">Price Range</span>
                  <span className="font-bold text-[#00FBFF]">{venue.priceRange}</span>
                </div>
                <div className="bg-white/50 p-4 rounded-2xl border border-gray-100">
                  <span className="text-[10px] text-gray-400 uppercase block mb-1">Vibe</span>
                  <span className="font-bold text-[#FF7F50]">{venue.vibe || 'Chill'}</span>
                </div>
                <div className="bg-white/50 p-4 rounded-2xl border border-gray-100">
                  <span className="text-[10px] text-gray-400 uppercase block mb-1">Status</span>
                  <span className="font-bold text-green-600">{venue.isOpen ? 'Open Now' : 'Closed'}</span>
                </div>
              </div>
            </GlassCard>

            {venue.special && (
              <GlassCard className="p-8 border-[#00FBFF]/30">
                <h2 className="text-xl font-bold mb-4 text-[#00FBFF]">Rafiki's Recommendation</h2>
                <p className="text-gray-600 italic">"Don't leave without trying the {venue.special}. It's what they're famous for!"</p>
              </GlassCard>
            )}
          </div>

          <div className="space-y-6">
            <GlassCard className="p-8 sticky top-8 border-white">
              <div className="mb-6">
                <span className="text-[10px] text-gray-400 uppercase tracking-widest block mb-1">Starting from</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-[#00FBFF]">KES 1,500</span>
                  <span className="text-gray-400 text-sm">/ person</span>
                </div>
              </div>

              <div className="space-y-4">
                <a 
                  href={`https://wa.me/${venue.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] text-white font-black py-4 rounded-full flex items-center justify-center gap-2 hover:scale-105 transition-transform shadow-lg"
                >
                  <MessageCircle size={20} />
                  BOOK ON WHATSAPP
                </a>
                <button className="w-full glass py-4 rounded-full font-bold text-sm hover:bg-white/40 transition-colors">
                  VIEW MENU / BROCHURE
                </button>
              </div>
            </GlassCard>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default VenueDetail;