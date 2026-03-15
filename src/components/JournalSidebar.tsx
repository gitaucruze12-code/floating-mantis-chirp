"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, X, History } from 'lucide-react';
import GlassCard from './GlassCard';

const JournalSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('watamu_journal');
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed top-6 right-6 z-40 glass p-3 rounded-full"
      >
        <BookOpen size={24} className="text-[#FF0080]" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-80 glass z-[60] p-8 border-l border-white/20"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-[#FF0080]">The Journal</h2>
                <button onClick={() => setIsOpen(false)}>
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
                  <History size={16} />
                  <span>Recent Visits</span>
                </div>
                
                {history.length === 0 ? (
                  <p className="text-white/40 italic">Your journey begins here...</p>
                ) : (
                  history.map((item, i) => (
                    <GlassCard key={i} className="p-4 rounded-2xl">
                      <p className="text-sm font-medium">{item}</p>
                    </GlassCard>
                  ))
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default JournalSidebar;