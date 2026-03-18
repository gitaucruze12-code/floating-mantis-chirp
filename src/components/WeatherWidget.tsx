"use client";

import React from 'react';
import { CloudSun, Wind } from 'lucide-react';
import GlassCard from './GlassCard';

const WeatherWidget = () => {
  return (
    <GlassCard className="p-6 border-white h-full flex flex-col">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-full bg-[#FFD700]/20 text-[#FFD700]">
          <CloudSun size={20} />
        </div>
        <div>
          <h3 className="font-bold text-lg">Coastal Weather</h3>
          <p className="text-[10px] text-gray-400 uppercase tracking-widest">Windfinder Live</p>
        </div>
      </div>

      <div className="flex-1 bg-white/30 rounded-2xl border border-white/20 overflow-hidden relative min-h-[200px]">
        {/* Placeholder for Windfinder Iframe */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <Wind size={32} className="text-[#00FBFF] mb-2 animate-pulse" />
          <p className="text-xs font-bold text-gray-600 mb-1">WATAMU WIND DATA</p>
          <p className="text-[10px] text-gray-400 uppercase tracking-tighter">Widget Loading...</p>
          
          {/* In a real scenario, you'd drop the Windfinder iframe here */}
          {/* <iframe src="https://www.windfinder.com/widget/forecast/watamu?unit_wind=kts..." className="w-full h-full border-none" /> */}
        </div>
      </div>
    </GlassCard>
  );
};

export default WeatherWidget;