"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  animate?: any;
  initial?: any;
  transition?: any;
}

const GlassCard = ({ children, className, onClick, animate, initial, transition }: GlassCardProps) => {
  return (
    <motion.div
      whileHover={{ 
        scale: 1.04, 
        y: -12,
        boxShadow: "0 30px 60px -12px rgba(0, 0, 0, 0.3), inset 0 0 20px rgba(255, 255, 255, 0.2)",
        borderColor: "rgba(255, 255, 255, 0.9)"
      }}
      whileTap={{ scale: 0.97 }}
      animate={animate}
      initial={initial}
      transition={transition || { type: "spring", stiffness: 260, damping: 20 }}
      onClick={onClick}
      className={cn(
        "glass rounded-[2.5rem] p-6 transition-all duration-500 cursor-pointer relative overflow-hidden group",
        "border border-white/40 shadow-[0_8px_32px_0_rgba(255,255,255,0.15)]",
        "before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/40 before:to-transparent before:pointer-events-none",
        "after:absolute after:inset-0 after:border-t after:border-l after:border-white/60 after:rounded-[2.5rem] after:pointer-events-none",
        className
      )}
    >
      {/* Intense Moving Shine Effect */}
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-[1200ms] ease-in-out bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none z-10" />
      
      {/* Inner Luminous Glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-tr from-[#00FBFF]/10 via-white/5 to-[#FF7F50]/10 pointer-events-none" />
      
      {/* Content Wrapper - Now full height/width to support perfect image fitting */}
      <div className="relative z-20 h-full w-full">
        {children}
      </div>
    </motion.div>
  );
};

export default GlassCard;