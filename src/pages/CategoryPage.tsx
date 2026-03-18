"use client";

import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, MessageCircle, ShieldCheck, Clock, Star, 
  MapPin, ShoppingBag, Hammer, Palette, Gem, Wrench, 
  Car, Zap, Phone
} from 'lucide-react';
import { venues } from '@/data/watamuData';
import GlassCard from '@/components/GlassCard';
import BottomNav from '@/components/BottomNav';

const CategoryPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isResident, setIsResident] = useState(false);
  const [activeSub, setActiveSub] = useState('All');

  const subCategories = id === 'realestate' 
    ? ['All', 'Villas', 'Apartments', 'AirBNBs', 'Studios']
    : id === 'shops'
    ? ['All', 'Artisan', 'Hardware', 'Boutique', 'Services']
    : ['All'];

  const filteredVenues = venues.filter(v => 
    v.category === id && (activeSub === 'All' || v.subCategory === activeSub)
  );

  const getBgColor = () => {
    switch (id) {
      case 'sports': return 'bg-[#00FBFF]/20';
      case 'shops': return 'bg-[#FFC0CB]/30';
      case 'accommodation': return 'bg-[#FFD700]/20';
      case 'bars': return 'bg-[#FF7F50]/20';
      case 'restaurants': return 'bg-[#FFDAB9]/30';
      case 'safari': return 'bg-[#F5F5DC]/40';
      case 'realestate': return 'bg-[#F0F8FF]';
      case 'local': return 'bg-[#E0FFE0]/30';
      default: return 'bg-[#FFFDF5]';
    }
  };

  const getShopIcon = (subCat?: string) => {
    switch (subCat) {
      case 'Hardware': return <Hammer size={18} className="text-gray-600" />;
      case 'Artisan': return <Palette size={18} className="text-[#FF7F50]" />;
      case 'Boutique': return <ShoppingBag size={18} className="text-[#00FBFF]" />;
      case 'Services': return <Wrench size={18} className="text-green-600" />;
      default: return <Gem size={18} className="text-gray-400" />;
    }
  };

  return (
    <div className={`min-h-screen pb-32 relative transition-colors duration-1000 ${getBgColor()}`}>
      <div className="fixed inset-0 liquid-bg-summer opacity-20 pointer-events-none" />
      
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
              {id === 'shops' ? 'The Souk' : id === 'realestate' ? 'Wageni' : id}
            </h1>
            <p className="text-gray-500 mt-2">
              {id === 'shops' ? 'Watamu Marketplace: From local artisans to essential utility services.' : 
               id === 'realestate' ? 'Find your perfect coastal home: Villas, Apartments, and AirBNBs.' :
               `Discover the best of Watamu's ${id} scene.`}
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

        {/* Sub-category Filter */}
        {subCategories.length > 1 && (
          <div className="flex gap-3 overflow-x-auto pb-8 no-scrollbar">
            {subCategories.map((sub) => (
              <button
                key={sub}
                onClick={() => setActiveSub(sub)}
                className={`px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest whitespace-nowrap transition-all ${
                  activeSub === sub ? 'bg-black text-white' : 'glass text-gray-500'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        )}

        <div className={id === 'shops' ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" : "grid gap-8"}>
          {filteredVenues.map((venue) => (
            <Link key={venue.id} to={`/venue/${venue.id}`}>
              {id === 'shops' ? (
                /* Online Store Style for Souk */
                <GlassCard className="p-0 overflow-hidden group border-white h-full flex flex-col bg-white/80 rounded-3xl">
                  <div className="aspect-square relative overflow-hidden">
                    <img src={venue.image} alt={venue.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-2 right-2 bg-white/90 p-1.5 rounded-full shadow-lg">
                      {getShopIcon(venue.subCategory)}
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">{venue.subCategory}</span>
                    <h3 className="text-sm font-bold mb-1 line-clamp-1">{venue.name}</h3>
                    <div className="flex items-center gap-1 text-yellow-500 mb-3">
                      <Star size={10} fill="currentColor" />
                      <span className="text-[10px] font-bold">4.8</span>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
                      <span className="text-xs font-black text-[#00FBFF]">{isResident ? 'Local' : 'Premium'}</span>
                      <div className="bg-[#25D366] text-white p-1.5 rounded-full group-hover:scale-110 transition-transform">
                        <MessageCircle size={14} />
                      </div>
                    </div>
                  </div>
                </GlassCard>
              ) : (
                <GlassCard className="p-0 overflow-hidden group border-white bg-white/80">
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
                        {venue.subCategory && <div className="text-[10px] font-bold bg-[#00FBFF]/10 text-[#00FBFF] px-3 py-1 rounded-full">{venue.subCategory}</div>}
                      </div>
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pt-6 border-t border-gray-100">
                        <div><span className="text-[10px] text-gray-400 uppercase tracking-widest block mb-1">Starting from</span><p className="text-2xl font-black text-[#00FBFF]">{isResident ? 'KES 5,000' : '$50'}</p></div>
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