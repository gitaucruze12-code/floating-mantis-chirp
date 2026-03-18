"use client";

import React from 'react';
import { motion } from 'framer-motion';

const Logo = ({ className = "" }: { className?: string }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`flex items-center gap-3 ${className}`}
    >
      <div className="relative w-14 h-14 group">
        {/* Glass Container */}
        <div className="absolute inset-0 bg-white/20 backdrop-blur-xl rounded-2xl border border-white/40 shadow-[0_8px_32px_0_rgba(255,255,255,0.2)] z-10" />
        
        <img 
          src="/src/assets/logo.jpg" 
          alt="Karibu Watamu" 
          className="w-full h-full object-contain rounded-2xl relative z-20 mix-blend-multiply opacity-90 group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Shine Effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-white/40 via-transparent to-transparent z-30 pointer-events-none" />
      </div>
      <div className="flex flex-col -space-y-1 relative z-10">
        <span className="text-2xl font-black tracking-tighter text-gray-900 drop-shadow-sm">KARIBU</span>
        <span className="text-sm font-black tracking-[0.3em] text-[#FF7F50] drop-shadow-sm">WATAMU</span>
      </div>
    </motion.div>
  );
};

export default Logo;