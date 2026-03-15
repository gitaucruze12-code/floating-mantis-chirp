"use client";

import React from 'react';
import { Home, Waves, Utensils, ShoppingBag, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: Waves, label: 'Blue', path: '/category/sports' },
  { icon: Utensils, label: 'Vibe', path: '/category/restaurants' },
  { icon: ShoppingBag, label: 'Souk', path: '/category/shops' },
  { icon: Heart, label: 'Local', path: '/category/local' },
];

const BottomNav = () => {
  const location = useLocation();

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md">
      <div className="glass rounded-full px-6 py-4 flex items-center justify-between shadow-2xl border-white/30">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link key={item.path} to={item.path}>
              <motion.div
                whileTap={{ scale: 0.9 }}
                className="relative flex flex-col items-center"
              >
                <item.icon 
                  size={24} 
                  className={isActive ? "text-[#00FBFF] drop-shadow-[0_0_8px_#00FBFF]" : "text-white/60"} 
                />
                {isActive && (
                  <motion.div 
                    layoutId="nav-glow"
                    className="absolute -bottom-1 w-1 h-1 bg-[#00FBFF] rounded-full shadow-[0_0_10px_#00FBFF]"
                  />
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