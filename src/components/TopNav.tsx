"use client";

import React, { useState } from 'react';
import Logo from './Logo';
import SearchBar from './SearchBar';
import { MapPin, Menu, X, Hotel, Waves, Utensils, ShoppingBag, Info, Heart, BookOpen, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import JournalSidebar from './JournalSidebar';

const TopNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isJournalOpen, setIsJournalOpen] = useState(false);

  const menuItems = [
    { label: 'Accommodation', path: '/category/accommodation', icon: Hotel },
    { label: 'Water Sports & Fishing', path: '/category/sports', icon: Waves },
    { label: 'Bars & Restaurants', path: '/category/bars', icon: Utensils },
    { label: 'Shops & Local Businesses', path: '/category/shops', icon: ShoppingBag },
    { label: 'Directory', path: '/directory', icon: Info },
    { label: 'About', path: '/about', icon: Heart },
    { label: 'Partner Sign In', path: '/auth', icon: User }, // Added to menu for mobile users
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[100] px-6 py-4">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center justify-between w-full md:w-auto">
            <Link to="/">
              <Logo />
            </Link>
            <div className="flex items-center gap-2">
              {/* Mobile Auth Button */}
              <Link to="/auth" className="md:hidden glass p-2 rounded-full text-[#FF7F50]">
                <User size={14} />
              </Link>
              <div className="md:hidden flex items-center gap-2 glass px-3 py-1.5 rounded-full text-[8px] font-black tracking-widest uppercase">
                <MapPin size={10} className="text-[#FF7F50]" />
                WATAMU
              </div>
            </div>
          </div>

          <div className="flex-1 flex justify-center w-full max-w-xl">
            <SearchBar />
          </div>

          <div className="hidden md:flex items-center gap-4">
            {/* NEW SIGN IN BUTTON */}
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
            
            <div className="flex items-center gap-2 glass px-4 py-2 rounded-full text-[10px] font-black tracking-widest">
              <MapPin size={12} className="text-[#FF7F50]" />
              WATAMU, KENYA
            </div>
            
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="glass p-2.5 rounded-full hover:bg-white/60 transition-colors"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-6 right-6 mt-4 glass rounded-[2.5rem] p-8 border-white/40 shadow-2xl"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {menuItems.map((item) => (
                  <Link 
                    key={item.path} 
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/40 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <item.icon size={24} className="text-[#FF7F50]" />
                    </div>
                    <span className="font-black text-sm uppercase tracking-tight">{item.label}</span>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <JournalSidebar isOpen={isJournalOpen} setIsOpen={setIsJournalOpen} />
    </>
  );
};

export default TopNav;