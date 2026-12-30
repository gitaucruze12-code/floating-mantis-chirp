"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import BrandLogo from '@/components/BrandLogo';
import { getPageTagline } from '@/lib/pageTagline';

const Logo = ({ className = "" }: { className?: string }) => {
  const { pathname } = useLocation();
  const pageLabel = getPageTagline(pathname);

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`flex items-center gap-3 ${className}`}
    >
      <BrandLogo />
      <div className="relative z-10 flex flex-col leading-none">
        <span className="text-[0.7rem] uppercase tracking-[0.2em] text-[#ff9c4a] drop-shadow-[0_0_18px_rgba(255,160,100,0.55)]">{pageLabel}</span>
        <div className="mt-1 flex items-center gap-1 text-[10px] uppercase text-white/70 tracking-[0.4em]">
          <Sparkles size={10} className="text-[#00fbff] animate-pulse" />
          Watamu
        </div>
      </div>
    </motion.div>
  );
};

export default Logo;
