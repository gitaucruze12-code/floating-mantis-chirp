"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Clock, ArrowLeft } from 'lucide-react';
import { pulseEvents } from '@/data/watamuData';
import GlassCard from '@/components/GlassCard';
import BottomNav from '@/components/BottomNav';
import { useNavigate } from 'react-router-dom';

const PulsePage = () => {
  const navigate = useNavigate();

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

        <div className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <Activity className="text-[#FF7F50] animate-pulse" size={32} />
            <h1 className="text-5xl font-black uppercase tracking-tighter summer-gradient">Pulse</h1>
          </div>
          <p className="text-gray-500">What's happening in Watamu right now.</p>
        </div>

        <div className="space-y-6">
          {pulseEvents.map((event) => (
            <GlassCard key={event.id} className="p-0 overflow-hidden border-white">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/3 h-48 md:h-auto relative">
                  <img 
                    src={event.image} 
                    alt={event.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black border border-white/20">
                    {event.type}
                  </div>
                </div>
                <div className="flex-1 p-8">
                  <div className="flex items-center gap-2 text-[#00FBFF] mb-2">
                    <Clock size={14} />
                    <span className="text-xs font-bold uppercase tracking-widest">{event.time}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{event.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{event.description}</p>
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

export default PulsePage;