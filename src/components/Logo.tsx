"use client";

import React from 'react';
import { Sun, Waves } from 'lucide-react';
import { motion } from 'framer-motion';

const Logo = ({ className = "" }: { className?: string }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex items-center gap-3 ${className}`}
    >
      <div className="relative">
        <div className="w-12 h-12 bg-gradient-to-br from-[#FFD700] to-[#FF7F50] rounded-2xl flex items-center justify-center shadow-lg rotate-3">
          <Sun size={24} className="text-white" />
        </div>
        <Waves size={16} className="absolute -bottom-1 -right-1 text-[#00FBFF] drop-shadow-md" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-xl font-black tracking-tighter text-gray-900">TEMBEA</span>
        <span className="text-sm font-black tracking-[0.2em] text-[#FF7F50]">WATAMU</span>
      </div>
    </motion.div>
  );
};

export default Logo;