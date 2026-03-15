"use client";

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MessageCircle, ShieldCheck, Clock } from 'lucide-react';
import { venues, Category } from '@/data/watamuData';
import GlassCard from '@/components/GlassCard';
import BottomNav from '@/components/BottomNav';

const CategoryPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isResident, setIsResident] = useState(false);

  const filteredVenues = venues.filter(v => v.category === id);

  const addToJournal = (name: string) => {
    const saved = localStorage.getItem('watamu_journal');
    const history = saved ? JSON.parse(saved) : [];
    if (!history.includes(name)) {
      const newHistory = [name, ...history].slice(0, 10);
      localStorage.setItem('watamu_journal', JSON.stringify(newHistory));
    }
  };

  return (
    <div className="min-h-screen pb-32 relative">
      <div className="fixed inset-0 liquid-bg opacity-10 pointer-events-none" />
      
      <main className="container mx-auto px-6 pt-12 relative z-10">
        <button 
          onClick={() => navigate(-1)}
          className="glass p-3 rounded-full mb-8"
        >
          <ArrowLeft size={20} />
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-5xl font-black uppercase tracking-tighter text-[#00FBFF]">
              {id}
            </h1>
            <p className="text-white/60 mt-2">Discover the best of Watamu's {id} scene.</p>
          </div>

          {id === 'sports' && (
            <div className="glass p-1 rounded-full flex items-center gap-1">
              <button 
                onClick={() => setIsResident(false)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${!isResident ? 'bg-[#00FBFF] text-black' : 'text-white/60'}`}
              >
                NON-RESIDENT
              </button>
              <button 
                onClick={() => setIsResident(true)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${isResident ? 'bg-[#00FBFF] text-black' : 'text-white/60'}`}
              >
                CITIZEN
              </button>
            </div>
          )}
        </div>

        <div className="grid gap-6">
          {filteredVenues.map((venue) => (
            <GlassCard 
              key={venue.id} 
              className="p-8"
              onClick={() => addToJournal(venue.name)}
            >
              <div className="flex flex-col md:flex-row justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-2xl font-bold">{venue.name}</h3>
                    {venue.status === 'Verified' && (
                      <ShieldCheck size={18} className="text-[#00FBFF]" />
                    )}
                  </div>
                  <p className="text-white/60 mb-4">{venue.description}</p>
                  
                  <div className="flex flex-wrap gap-3">
                    <div className="flex items-center gap-1 text-xs font-bold bg-white/5 px-3 py-1 rounded-full">
                      <Clock size={12} />
                      {venue.isOpen ? 'OPEN NOW' : 'CLOSED'}
                    </div>
                    {venue.vibe && (
                      <div className="text-xs font-bold bg-[#FF0080]/20 text-[#FF0080] px-3 py-1 rounded-full">
                        {venue.vibe} VIBE
                      </div>
                    )}
                    {venue.special && (
                      <div className="text-xs font-bold bg-[#00FBFF]/20 text-[#00FBFF] px-3 py-1 rounded-full">
                        SPECIAL: {venue.special}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col justify-between items-end gap-4">
                  <div className="text-right">
                    <span className="text-xs text-white/40 uppercase tracking-widest">Starting from</span>
                    <p className="text-xl font-bold">
                      {isResident ? 'KES 500' : '$25'}
                    </p>
                  </div>
                  <a 
                    href={`https://wa.me/${venue.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] text-black font-bold px-6 py-3 rounded-full flex items-center gap-2 hover:scale-105 transition-transform"
                  >
                    <MessageCircle size={18} />
                    BOOK VIA WHATSAPP
                  </a>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default CategoryPage;