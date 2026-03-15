"use client";

import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { venues } from '@/data/watamuData';
import { Link } from 'react-router-dom';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<typeof venues>([]);

  const handleSearch = (val: string) => {
    setQuery(val);
    if (val.length > 1) {
      const filtered = venues.filter(v => 
        v.name.toLowerCase().includes(val.toLowerCase()) || 
        v.category.toLowerCase().includes(val.toLowerCase())
      ).slice(0, 5);
      setResults(filtered);
    } else {
      setResults([]);
    }
  };

  return (
    <div className="relative w-full max-w-md">
      <div className="glass flex items-center px-4 py-2 rounded-full border-white/40 focus-within:border-[#00FBFF]/50 transition-all">
        <Search size={18} className="text-gray-400 mr-2" />
        <input 
          type="text" 
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search spots, activities..."
          className="bg-transparent border-none outline-none text-sm w-full placeholder:text-gray-400"
        />
        {query && (
          <button onClick={() => handleSearch('')}>
            <X size={16} className="text-gray-400" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-full left-0 right-0 mt-2 glass rounded-3xl overflow-hidden z-[100] border-white/40 shadow-2xl"
          >
            {results.map((venue) => (
              <Link 
                key={venue.id} 
                to={`/venue/${venue.id}`}
                onClick={() => setResults([])}
                className="flex items-center gap-3 p-3 hover:bg-white/20 transition-colors border-b border-white/10 last:border-none"
              >
                <img src={venue.image} className="w-10 h-10 rounded-xl object-cover" alt="" />
                <div>
                  <p className="text-sm font-bold">{venue.name}</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest">{venue.category}</p>
                </div>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchBar;