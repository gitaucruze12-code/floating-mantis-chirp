"use client";

import React, { useState } from 'react';
import Logo from './Logo';
import SearchBar from './SearchBar';
import { MapPin, Menu, X, Hotel, Waves, Utensils, ShoppingBag, Info, Heart, Download, BookOpen, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import JournalSidebar from './JournalSidebar';
import NewsTicker from './NewsTicker';

const TopNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isJournalOpen, setIsJournalOpen] = useState(false);

  const menuItems = [
    { label: 'Home', path: '/explore', icon: Hotel },
    { label: 'Property & Accommodation', path: '/category/accommodation', icon: Hotel },
    { label: 'Water Sports & Fishing', path: '/category/sports', icon: Waves },
    { label: 'Bars & Restaurants', path: '/category/bars', icon: Utensils },
    { label: 'SHOP LOCAL', path: '/category/shops', icon: ShoppingBag },
    { label: 'Wageni Stay', path: '/wageni', icon: Hotel },
    { label: 'Directory', path: '/directory', icon: Info },
    { label: 'About', path: '/about', icon: Heart },
    { label: 'Terms', path: '/terms', icon: Info },
    { label: 'Privacy', path: '/privacy', icon: Info },
    { label: 'Partner Sign In', path: '/auth', icon: User },
  ];

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-[110]">
        <NewsTicker />
      </div>

      <nav className="fixed top-[64px] left-0 right-0 z-[100] px-6 py-4">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="glass p-2.5 rounded-full hover:bg-white/10 transition-colors"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <Link to="/explore">
              <Logo />
            </Link>
          </div>

          <div className="flex-1 min-w-[220px]">
            <SearchBar />
          </div>

          <div className="flex items-center gap-3">
            <Link 
              to="/auth" 
              className="glass p-2.5 rounded-full hover:bg-orange-500 hover:text-white transition-all text-[#FF7F50] group"
              title="Partner Sign In"
            >
              <User size={20} className="group-hover:scale-110 transition-transform" />
            </Link>

            <button 
              onClick={() => setIsJournalOpen(true)}
              className="glass p-2.5 rounded-full hover:bg-white/60 transition-colors text-[#FF0080]"
            >
              <BookOpen size={20} />
            </button>
            
            <div className="hidden md:flex items-center gap-2 glass px-4 py-2 rounded-full text-[10px] font-black tracking-widest">
              <MapPin size={12} className="text-[#FF7F50]" />
              WATAMU, KENYA
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm"
                onClick={() => setIsMenuOpen(false)}
              />
              <motion.aside
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                className="fixed inset-y-0 left-0 z-50 w-[92vw] max-w-sm p-6 glass border-white/30 shadow-2xl overflow-y-auto"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="text-sm uppercase tracking-[0.35em] text-white/80 font-black">Navigation</div>
                  <button
                    onClick={() => setIsMenuOpen(false)}
                    className="glass p-2 rounded-full text-white/90 hover:bg-white/10 transition"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="grid gap-4">
                  {menuItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/20 transition"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-[#FF7F50]">
                        <item.icon size={20} />
                      </div>
                      <div>
                        <p className="font-black uppercase tracking-tight text-sm text-white">{item.label}</p>
                        <p className="text-[11px] text-white/60">Tap to open</p>
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="mt-6">
                  <Link
                    to="/download"
                    onClick={() => setIsMenuOpen(false)}
                    className="glass flex items-center justify-between gap-3 rounded-3xl border border-white/20 bg-gradient-to-r from-[#00FBFF]/15 via-white/10 to-[#FF7F50]/15 px-5 py-4 text-white shadow-[0_25px_60px_-25px_rgba(0,255,255,0.45)] transition hover:-translate-y-0.5"
                  >
                    <span className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.35em]">
                      <Download size={18} className="text-[#A0F7FF]" />
                      Download
                    </span>
                    <span className="text-[10px] uppercase text-white/70 tracking-[0.35em]">Get files</span>
                  </Link>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>
      </nav>

      <JournalSidebar isOpen={isJournalOpen} setIsOpen={setIsJournalOpen} />
    </>
  );
};

export default TopNav;