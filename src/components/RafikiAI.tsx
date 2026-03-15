"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Sparkles, Send } from 'lucide-react';

const RafikiAI = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-28 right-6 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="glass w-72 mb-4 rounded-[2rem] p-4 overflow-hidden"
          >
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={18} className="text-[#00FBFF]" />
              <span className="font-bold text-sm">Rafiki Concierge</span>
            </div>
            <div className="bg-white/5 rounded-xl p-3 mb-4 text-xs text-white/80">
              Jambo! I can help you find the best sunset spots or book a goggle boat. What's on your mind?
            </div>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Ask Rafiki..."
                className="w-full bg-white/10 border border-white/20 rounded-full py-2 px-4 text-xs focus:outline-none focus:border-[#00FBFF]"
              />
              <Send size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="glass p-4 rounded-full shadow-[0_0_20px_rgba(0,251,255,0.3)] border-[#00FBFF]/30"
      >
        <MessageCircle size={24} className="text-[#00FBFF]" />
      </motion.button>
    </div>
  );
};

export default RafikiAI;