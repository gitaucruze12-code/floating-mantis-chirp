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
      whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(255,255,255,0.4)" }}
      whileTap={{ scale: 0.98 }}
      animate={animate}
      initial={initial}
      transition={transition}
      onClick={onClick}
      className={cn(
        "glass rounded-[2.5rem] p-6 transition-all duration-300 cursor-pointer relative overflow-hidden group",
        "border border-white/40 shadow-[0_8px_32px_0_rgba(0,0,0,0.1)]",
        "before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/20 before:to-transparent before:pointer-events-none",
        "after:absolute after:inset-0 after:border-t after:border-l after:border-white/60 after:rounded-[2.5rem] after:pointer-events-none",
        className
      )}
    >
      {/* Moving Shine Effect */}
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
      
      {children}
    </motion.div>
  );
};

export default GlassCard;