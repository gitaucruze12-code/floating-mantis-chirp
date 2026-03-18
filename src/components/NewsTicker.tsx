"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Zap, Info } from 'lucide-react';

const updates = [
  { text: "Lichthaus Sunset Party tonight! Book your hammock now.", icon: Zap },
  { text: "Kitesurfing conditions: 18 knots SE. Perfect for beginners.", icon: Sparkles },
  { text: "New seasonal menu launched at Papa Remo Beach Club.", icon: Info },
  { text: "Community Beach Cleanup: Tomorrow 8:00 AM at Garoda.", icon: Sparkles },
  { text: "Wagenihost: New luxury villas added to the collection.", icon: Zap },
];

const NewsTicker = () => {
  return (
    <div className="w-full bg-black/80 backdrop-blur-md py-3 overflow-hidden border-y border-white/10">
      <div className="flex whitespace-nowrap animate-marquee hover:[animation-play-state:paused]">
        {[...updates, ...updates].map((update, i) => (
          <div key={i} className="flex items-center gap-3 px-8 border-r border-white/10">
            <update.icon size={14} className="text-[#00FBFF]" />
            <span className="text-[10px] font-black uppercase tracking-widest text-white/80">
              {update.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsTicker;