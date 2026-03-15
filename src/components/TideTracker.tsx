"use client";

import React from 'react';
import { Waves, ArrowUp, ArrowDown, Clock } from 'lucide-react';
import GlassCard from './GlassCard';

const TideTracker = () => {
  const tides = [
    { type: 'High', time: '10:45 AM', height: '3.2m', active: true },
    { type: 'Low', time: '04:52 PM', height: '0.4m', active: false },
    { type: 'High', time: '11:15 PM', height: '3.0m', active: false },
  ];

  return (
    <GlassCard className="p-6 overflow-hidden relative border-white">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-full bg-[#00FBFF]/20 text-[#00FBFF]">
          <Waves size={20} />
        </div>
        <div>
          <h3 className="font-bold text-lg">Tide Tracker</h3>
          <p className="text-[10px] text-gray-400 uppercase tracking-widest">Watamu Marine Park</p>
        </div>
      </div>

      <div className="space-y-4">
        {tides.map((tide, i) => (
          <div 
            key={i} 
            className={`flex items-center justify-between p-3 rounded-2xl border transition-colors ${
              tide.active ? 'bg-[#00FBFF]/10 border-[#00FBFF]/30' : 'bg-white/50 border-gray-100'
            }`}
          >
            <div className="flex items-center gap-3">
              {tide.type === 'High' ? (
                <ArrowUp size={16} className="text-[#00FBFF]" />
              ) : (
                <ArrowDown size={16} className="text-[#FF7F50]" />
              )}
              <div>
                <p className="text-xs font-bold">{tide.type} Tide</p>
                <div className="flex items-center gap-1 text-[10px] text-gray-400">
                  <Clock size={10} />
                  <span>{tide.time}</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-black text-gray-800">{tide.height}</p>
              {tide.active && (
                <span className="text-[8px] font-black text-[#00FBFF] uppercase tracking-tighter">Current</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
};

export default TideTracker;