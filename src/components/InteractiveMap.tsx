"use client";

import React from 'react';
import { MapPin, ExternalLink, Navigation } from 'lucide-react';
import GlassCard from './GlassCard';

const InteractiveMap = () => {
  return (
    <GlassCard className="p-0 overflow-hidden border-white h-[400px] relative group">
      <div className="absolute inset-0 bg-gray-200">
        {/* Google Maps Iframe Placeholder */}
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15934.444444444444!2d40.01!3d-3.35!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x183f8f8f8f8f8f8f%3A0x8f8f8f8f8f8f8f8f!2sWatamu%2C%20Kenya!5e0!3m2!1sen!2ske!4v1234567890" 
          className="w-full h-full border-none grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
          allowFullScreen
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/10 pointer-events-none" />
      </div>
      
      <div className="absolute bottom-6 left-6 right-6 z-10 flex items-end justify-between">
        <div className="glass p-4 rounded-2xl border-white/40 max-w-[200px]">
          <div className="flex items-center gap-2 mb-1">
            <MapPin size={14} className="text-[#FF7F50]" />
            <span className="text-xs font-black uppercase tracking-tighter">Watamu Center</span>
          </div>
          <p className="text-[10px] text-gray-600 leading-tight">Explore the village, beaches, and hidden creek spots.</p>
        </div>
        
        <button className="bg-white text-black font-black px-6 py-3 rounded-full flex items-center gap-2 hover:scale-105 transition-transform shadow-2xl text-xs">
          OPEN MAPS <ExternalLink size={14} />
        </button>
      </div>
    </GlassCard>
  );
};

export default InteractiveMap;