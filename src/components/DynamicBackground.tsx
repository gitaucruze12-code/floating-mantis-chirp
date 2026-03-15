"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const backgrounds = [
  {
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=2000',
    color: 'rgba(0, 251, 255, 0.1)'
  },
  {
    url: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=2000',
    color: 'rgba(255, 127, 80, 0.1)'
  },
  {
    url: 'https://images.unsplash.com/photo-1500930287596-c1ecaa373bb2?auto=format&fit=crop&q=80&w=2000',
    color: 'rgba(255, 215, 0, 0.1)'
  },
  {
    url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=2000',
    color: 'rgba(0, 251, 255, 0.05)'
  }
];

const DynamicBackground = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % backgrounds.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 0.4, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <img 
            src={backgrounds[index].url} 
            alt="Coastal Background" 
            className="w-full h-full object-cover"
          />
          <div 
            className="absolute inset-0 transition-colors duration-[2000ms]" 
            style={{ backgroundColor: backgrounds[index].color }}
          />
        </motion.div>
      </AnimatePresence>
      
      {/* Overlays for depth and readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#EAE7E2]" />
      <div className="absolute inset-0 backdrop-blur-[2px]" />
    </div>
  );
};

export default DynamicBackground;