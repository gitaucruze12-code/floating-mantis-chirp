"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, X, History, Heart, ArrowRight } from 'lucide-react';
import GlassCard from './GlassCard';
import { venues } from '@/data/watamuData';
import { Link } from 'react-router-dom';

const JournalSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'history' | 'favorites'>('history');
  const [history, setHistory] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const savedHistory = localStorage.getItem('watamu_journal');
    if (savedHistory) setHistory(JSON.parse(savedHistory));

    const savedFavs = localStorage.getItem('watamu_favorites');
    if (savedFavs) setFavorites(JSON.parse(savedFavs));
  }, [isOpen]);

  const favoriteVenues = venues.filter(v => favorites.includes(v.id));

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed top-6 right-6 z-40 glass p-3 rounded-full shadow-xl border-white/40"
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
              className="fixed right-0 top-0 h-full w-80 glass z-[60] p-8 border-l border-white/20 flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-black text-[#FF0080] uppercase tracking-tighter">The Journal</h2>
                <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/20 rounded-full">
                  <X size={24} />
                </button>
              </div>

              <div className="flex gap-2 mb-8 glass p-1 rounded-full">
                <button 
                  onClick={() => setActiveTab('history')}
                  className={`flex-1 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'history' ? 'bg-white text-black' : 'text-gray-500'}`}
                >
                  HISTORY
                </button>
                <button 
                  onClick={() => setActiveTab('favorites')}
                  className={`flex-1 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'favorites' ? 'bg-[#FF7F50] text-white' : 'text-gray-500'}`}
                >
                  FAVORITES
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                {activeTab === 'history' ? (
                  <>
                    <div className="flex items-center gap-2 text-gray-400 text-[10px] font-black uppercase tracking-widest mb-4">
                      <History size={14} />
                      <span>Recent Visits</span>
                    </div>
                    {history.length === 0 ? (
                      <p className="text-gray-400 italic text-sm">Your journey begins here...</p>
                    ) : (
                      history.map((item, i) => (
                        <GlassCard key={i} className="p-4 rounded-2xl border-white/40">
                          <p className="text-sm font-bold">{item}</p>
                        </GlassCard>
                      ))
                    )}
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-2 text-[#FF7F50] text-[10px] font-black uppercase tracking-widest mb-4">
                      <Heart size={14} />
                      <span>Saved Spots</span>
                    </div>
                    {favoriteVenues.length === 0 ? (
                      <p className="text-gray-400 italic text-sm">No favorites yet. Tap the heart on any spot!</p>
                    ) : (
                      favoriteVenues.map((venue) => (
                        <Link key={venue.id} to={`/venue/${venue.id}`} onClick={() => setIsOpen(false)}>
                          <GlassCard className="p-3 rounded-2xl border-white/40 mb-3 group">
                            <div className="flex items-center gap-3">
                              <img src={venue.image} className="w-10 h-10 rounded-xl object-cover" alt="" />
                              <div className="flex-1">
                                <p className="text-sm font-bold">{venue.name}</p>
                                <p className="text-[8px] text-gray-400 uppercase tracking-widest">{venue.category}</p>
                              </div>
                              <ArrowRight size={14} className="text-gray-300 group-hover:text-[#FF7F50] transition-colors" />
                            </div>
                          </GlassCard>
                        </Link>
                      ))
                    )}
                  </>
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