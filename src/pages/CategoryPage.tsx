"use client";

import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, MessageCircle, ShieldCheck, Clock, Star, 
  MapPin, Bed, Bath, Maximize, ShoppingBag, Hammer, 
  Palette, Gem
} from 'lucide-react';
import { venues } from '@/data/watamuData';
import GlassCard from '@/components/GlassCard';
import BottomNav from '@/components/BottomNav';

const CategoryPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isResident, setIsResident] = useState(false);

  const filteredVenues = venues.filter(v => v.category === id);

  const getBgColor = () => {
    switch (id) {
      case 'sports': return 'bg-[#00FBFF]/10';
      case 'shops': return 'bg-[#FFC0CB]/20';
      case 'accommodation': return 'bg-[#FFD700]/10';
      case 'bars': return 'bg-[#FF7F50]/10';
      case 'restaurants': return 'bg-[#FFDAB9]/20';
      case 'safari': return 'bg-[#F5F5DC]/30';
      case 'realestate': return 'bg-[#F0F8FF]';
      case 'local': return 'bg-[#E0FFE0]/20';
      default: return 'bg-[#FFFDF5]';
    }
  };

  const getShopIcon = (subCat?: string) => {
    switch (subCat) {
      case 'Hardware': return <Hammer size={18} className="text-gray-600" />;
      case 'Artisan': return <Palette size={18} className="text-[#FF7F50]" />;
      case 'Boutique': return <ShoppingBag size={18} className="text-[#00FBFF]" />;
      default: return <Gem size={18} className="text-gray-400" />;
    }
  };

  return (
    <div className={`min-h-screen pb-32 relative transition-colors duration-1000 ${getBgColor()}`}>
      <div className="fixed inset-0 liquid-bg-summer opacity-10 pointer-events-none" />
      
      <main className="container mx-auto px-6 pt-12 relative z-10">
        <button 
          onClick={() => navigate(-1)}
          className="glass p-3 rounded-full mb-8"
        >
          <ArrowLeft size={20} />
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-5xl font-black uppercase tracking-tighter summer-gradient">
              {id === 'realestate' ? 'Wagenihost' : id === 'shops' ? 'The Souk' : id}
            </h1>
            <p className="text-gray-500 mt-2">
              {id === 'shops' ? 'From artisan woodwork to premium hardware.' : `Discover the best of Watamu's ${id} scene.`}
            </p>
          </div>

          <div className="glass p-1 rounded-full flex items-center gap-1">
            <button 
              onClick={() => setIsResident(false)}
              className={`px-4 py-2 rounded-full text-[10px] font-black transition-all ${!isResident ? 'bg-[#00FBFF] text-black' : 'text-gray-400'}`}
            >
              NON-RESIDENT
            </button>
            <button 
              onClick={() => setIsResident(true)}
              className={`px-4 py-2 rounded-full text-[10px] font-black transition-all ${isResident ? 'bg-[#00FBFF] text-black' : 'text-gray-400'}`}
            >
              CITIZEN
            </button>
          </div>
        </div>

        <div className={id === 'shops' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "grid gap-8"}>
          {filteredVenues.map((venue) => (
            <Link key={venue.id} to={`/venue/${venue.id}`}>
              {id === 'realestate' ? (
                <GlassCard className="p-0 overflow-hidden group border-white bg-white shadow-xl">
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-2/5 h-64 md:h-auto relative overflow-hidden">
                      <img src={venue.image} alt={venue.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-full text-[10px] font-black uppercase">Superhost</div>
                    </div>
                    <div className="flex-1 p-8">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-2xl font-bold mb-1">{venue.name}</h3>
                          <div className="flex items-center gap-1 text-gray-500 text-sm"><MapPin size={14} /><span>Watamu Beach Road</span></div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 font-bold"><Star size={16} className="text-yellow-500 fill-yellow-500" /><span>4.95</span></div>
                          <span className="text-xs text-gray-400">128 reviews</span>
                        </div>
                      </div>
                      <div className="flex gap-6 mb-6 text-gray-600 text-sm">
                        <div className="flex items-center gap-2"><Bed size={18} /><span>4 Beds</span></div>
                        <div className="flex items-center gap-2"><Bath size={18} /><span>3 Baths</span></div>
                        <div className="flex items-center gap-2"><Maximize size={18} /><span>250m²</span></div>
                      </div>
                      <p className="text-gray-500 mb-8 text-sm line-clamp-2">{venue.description}</p>
                      <div className="flex justify-between items-center pt-6 border-t border-gray-100">
                        <div><span className="text-2xl font-black text-black">{isResident ? 'KES 15,000' : '$120'}</span><span className="text-gray-500 text-sm"> / night</span></div>
                        <button className="bg-[#FF385C] text-white font-black px-8 py-3 rounded-xl hover:scale-105 transition-transform">Reserve</button>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              ) : id === 'shops' ? (
                /* Marketplace Style for Souk */
                <GlassCard className="p-0 overflow-hidden group border-white h-full flex flex-col">
                  <div className="h-56 relative overflow-hidden">
                    <img src={venue.image} alt={venue.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 right-4 bg-white/90 p-2 rounded-full shadow-lg">
                      {getShopIcon(venue.subCategory)}
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{venue.subCategory}</span>
                      <div className="flex items-center gap-1 text-yellow-500"><Star size={12} fill="currentColor" /> <span className="text-xs font-bold">4.8</span></div>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{venue.name}</h3>
                    <p className="text-gray-500 text-xs line-clamp-2 mb-6">{venue.description}</p>
                    <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
                      <span className="font-black text-[#00FBFF]">{isResident ? 'Local Rates' : 'Premium'}</span>
                      <div className="bg-black text-white p-2 rounded-full group-hover:scale-110 transition-transform">
                        <MessageCircle size={16} />
                      </div>
                    </div>
                  </div>
                </GlassCard>
              ) : (
                <GlassCard className="p-0 overflow-hidden group border-white">
                  <div className="flex flex-col md:flex-row">
                    {venue.image && (
                      <div className="md:w-1/3 h-48 md:h-auto relative overflow-hidden">
                        <img src={venue.image} alt={venue.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      </div>
                    )}
                    <div className="flex-1 p-8">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl font-bold">{venue.name}</h3>
                        {venue.status === 'Verified' && <ShieldCheck size={18} className="text-[#FF7F50]" />}
                      </div>
                      <p className="text-gray-500 mb-6 text-sm leading-relaxed">{venue.description}</p>
                      <div className="flex flex-wrap gap-3 mb-8">
                        <div className="flex items-center gap-1 text-[10px] font-bold bg-gray-100 px-3 py-1 rounded-full"><Clock size={12} />{venue.isOpen ? 'OPEN NOW' : 'CLOSED'}</div>
                        {venue.vibe && <div className="text-[10px] font-bold bg-[#FF7F50]/10 text-[#FF7F50] px-3 py-1 rounded-full">{venue.vibe} VIBE</div>}
                      </div>
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pt-6 border-t border-gray-100">
                        <div><span className="text-[10px] text-gray-400 uppercase tracking-widest block mb-1">Starting from</span><p className="text-2xl font-black text-[#00FBFF]">{isResident ? 'KES 500' : '$25'}</p></div>
                        <div className="w-full md:w-auto bg-[#25D366] text-white font-black px-8 py-4 rounded-full flex items-center justify-center gap-2 shadow-lg"><MessageCircle size={20} />BOOK VIA WHATSAPP</div>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              )}
            </Link>
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default CategoryPage;