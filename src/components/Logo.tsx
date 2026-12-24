"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const Logo = ({ className = "" }: { className?: string }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`flex items-center gap-3 ${className}`}
    >
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-[2.25rem] border border-[#00fbff]/30 bg-[#020617]/80 shadow-[0_0_30px_rgba(0,255,255,0.18)]" />
        <div className="absolute inset-2 rounded-[1.75rem] bg-gradient-to-br from-[#061622]/95 via-[#04101f]/80 to-[#08121d]/95 border border-white/10" />
        <div className="absolute inset-0 flex items-center justify-center text-[1.4rem] font-black tracking-[0.2em] text-[#8bf0ff] drop-shadow-[0_0_18px_rgba(0,255,255,0.75)]">
          A
        </div>
        <div className="absolute -bottom-1 left-1/2 h-1.5 w-12 -translate-x-1/2 rounded-full bg-[#00fbff]/40 blur-xl" />
      </div>
      <div className="relative z-10 flex flex-col leading-none">
        <span className="text-xl font-black tracking-[0.2em] text-[#a8f2ff] drop-shadow-[0_0_20px_rgba(0,255,255,0.35)]">ADVENTRA</span>
        <span className="text-[0.7rem] uppercase tracking-[0.2em] text-[#ff9c4a] drop-shadow-[0_0_18px_rgba(255,160,100,0.55)]">Explore • Discover • Experience</span>
        <div className="mt-1 flex items-center gap-1 text-[10px] uppercase text-white/70 tracking-[0.4em]">
          <Sparkles size={10} className="text-[#00fbff] animate-pulse" />
          Watamu
        </div>
      </div>
    </motion.div>
  );
};

export default Logo;
