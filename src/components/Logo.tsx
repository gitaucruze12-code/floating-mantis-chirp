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
      <div className="relative w-12 h-12">
        <img 
          src="/src/assets/logo.jpg" 
          alt="Karibu Watamu" 
          className="w-full h-full object-contain rounded-xl shadow-lg"
        />
        <div className="absolute inset-0 rounded-xl ring-1 ring-white/20" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-xl font-black tracking-tighter text-gray-900">KARIBU</span>
        <span className="text-sm font-black tracking-[0.2em] text-[#FF7F50]">WATAMU</span>
      </div>
    </motion.div>
  );
};

export default Logo;