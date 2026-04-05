"use client";

import React from 'react';
import { Home, Waves, Utensils, ShoppingBag, Heart, Info, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { icon: Home, label: 'Home', path: '/explore' },
  { icon: Waves, label: 'Blue', path: '/category/sports' },
  { icon: Utensils, label: 'Vibe', path: '/category/restaurants' },
  { icon: ShoppingBag, label: 'Souk', path: '/category/shops' },
  { icon: Info, label: 'Info', path: '/directory' },
  { icon: User, label: 'Profile', path: '/profile' },
];

const BottomNav = () => {
  const location = useLocation();

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md">
      <div className="glass rounded-[2rem] px-2 py-2 flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-white/10">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link key={item.path} to={item.path} className="flex-1">
              <motion.div
                whileTap={{ scale: 0.9 }}
                className={`relative flex flex-col items-center py-3 rounded-2xl transition-colors ${isActive ? 'bg-[#00FBFF]/10' : 'hover:bg-white/10'}`}
              >
                <item.icon 
                  size={20} 
                  className={isActive ? "text-[#00FBFF] drop-shadow-[0_0_22px_rgba(0,251,255,0.7)]" : "text-white/60"} 
                  strokeWidth={isActive ? 2.5 : 2}
                />
                {isActive && (
                  <>
                    <motion.div 
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-[#00FBFF]/10 rounded-2xl -z-10"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                    <motion.div 
                      layoutId="nav-dot"
                      className="absolute -bottom-1 w-2 h-2 bg-[#00FBFF] rounded-full shadow-[0_0_12px_rgba(0,251,255,0.85)]"
                    />
                  </>
                )}
              </motion.div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;