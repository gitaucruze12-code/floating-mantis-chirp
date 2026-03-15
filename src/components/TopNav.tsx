"use client";

import React from 'react';
import Logo from './Logo';
import SearchBar from './SearchBar';
import { MapPin, Menu } from 'lucide-react';

const TopNav = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[90] px-6 py-4">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center justify-between w-full md:w-auto">
          <Logo />
          <div className="md:hidden flex items-center gap-2 glass px-3 py-1.5 rounded-full text-[8px] font-black tracking-widest">
            <MapPin size={10} className="text-[#FF7F50]" />
            WATAMU
          </div>
        </div>

        <div className="flex-1 flex justify-center w-full max-w-xl">
          <SearchBar />
        </div>

        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2 glass px-4 py-2 rounded-full text-[10px] font-black tracking-widest">
            <MapPin size={12} className="text-[#FF7F50]" />
            WATAMU, KENYA
          </div>
          <button className="glass p-2.5 rounded-full">
            <Menu size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default TopNav;