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
      <div className="relative w-14 h-14">
        <img 
          src="/src/assets/logo.jpg" 
          alt="Karibu Watamu" 
          className="w-full h-full object-contain rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.15)]"
        />
        <div className="absolute inset-0 rounded-2xl ring-1 ring-white/30" />
      </div>
      <div className="flex flex-col -space-y-1">
        <span className="text-2xl font-black tracking-tighter text-gray-900">KARIBU</span>
        <span className="text-sm font-black tracking-[0.3em] text-[#FF7F50]">WATAMU</span>
      </div>
    </motion.div>
  );
};

export default Logo;