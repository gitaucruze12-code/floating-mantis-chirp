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
        scale: 1.05, 
        y: -10,
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        borderColor: "rgba(255, 255, 255, 0.8)"
      }}
      whileTap={{ scale: 0.98 }}
      animate={animate}
      initial={initial}
      transition={transition || { type: "spring", stiffness: 300, damping: 20 }}
      onClick={onClick}
      className={cn(
        "glass rounded-[2.5rem] p-6 transition-all duration-500 cursor-pointer relative overflow-hidden group",
        "border border-white/30 shadow-[0_8px_32px_0_rgba(255,255,255,0.1)]",
        "before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/30 before:to-transparent before:pointer-events-none",
        "after:absolute after:inset-0 after:border-t after:border-l after:border-white/50 after:rounded-[2.5rem] after:pointer-events-none",
        className
      )}
    >
      {/* Moving Shine Effect */}
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
      
      {/* Inner Glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-tr from-[#00FBFF]/5 to-[#FF7F50]/5 pointer-events-none" />
      
      {children}
    </motion.div>
  );
};

export default GlassCard;