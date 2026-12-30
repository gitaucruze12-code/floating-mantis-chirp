"use client";

import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, ShieldCheck, Clock, Star, 
  MapPin, ShoppingBag, Hammer, Palette, Gem, Wrench, 
  Car, Zap, Phone
} from 'lucide-react';
import { venues } from '@/data/watamuData';
import GlassCard from '@/components/GlassCard';

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const categoryTitles: Record<string, string> = {
  sports: 'Blue',
  bars: 'Vibe',
  local: 'Heart',
  shops: 'The Souk',
  realestate: 'Wageni',
};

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
      default: return <Gem size={18} className="text-navy" />;
    }
  };

  return (
    <div className={`min-h-screen pb-12 relative transition-colors duration-1000 ${getBgColor()}`}>
      <div className="fixed inset-0 liquid-bg-summer opacity-20 pointer-events-none" />
      
      <main className="container mx-auto px-4 pt-6 sm:px-6 lg:pt-12 relative z-10">
        <button 
          onClick={() => navigate(-1)}
          className="glass text-white p-3 rounded-full mb-5"
        >
          <ArrowLeft size={20} />
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 lg:mb-12">
          <div>
            <h1 className="text-5xl font-black uppercase tracking-tighter text-white">
              {categoryTitles[id ?? ''] ?? id}
            </h1>
            <p className="text-white/90 mt-2">
              {id === 'shops' ? 'Watamu Marketplace: From local artisans to essential utility services.' : 
               id === 'realestate' ? 'Find your perfect coastal home: Villas, Apartments, and AirBNBs.' :
               `Discover the best of Watamu's ${id} scene.`}
            </p>
          </div>

          <div className="glass self-start md:self-auto p-1 rounded-full flex items-center gap-1">
            <button 
              onClick={() => setIsResident(false)}
              className={`min-h-11 px-4 py-2 rounded-full text-xs font-black transition-all ${!isResident ? 'bg-[#00FBFF] text-black' : 'text-white/90'}`}
            >
              NON-RESIDENT
            </button>
            <button 
              onClick={() => setIsResident(true)}
              className={`min-h-11 px-4 py-2 rounded-full text-xs font-black transition-all ${isResident ? 'bg-[#00FBFF] text-black' : 'text-white/90'}`}
            >
              CITIZEN
            </button>
          </div>
        </div>

        {subCategories.length > 1 && (
          <div className="flex gap-3 overflow-x-auto pb-6 no-scrollbar">
            {subCategories.map((sub) => (
              <button
                key={sub}
                onClick={() => setActiveSub(sub)}
                className={`px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest whitespace-nowrap transition-all ${
                  activeSub === sub ? 'bg-black text-white' : 'glass text-navy'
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
                <GlassCard className="!bg-white/85 p-0 overflow-hidden group border-white h-full flex flex-col rounded-3xl">
                  <div className="aspect-square relative overflow-hidden">
                    <img src={venue.image} alt={venue.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-2 right-2 bg-white/90 p-1.5 rounded-full shadow-lg">
                      {getShopIcon(venue.subCategory)}
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <span className="text-xs font-black text-navy uppercase tracking-widest mb-1">{venue.subCategory}</span>
                    <h3 className="text-sm font-bold mb-1 line-clamp-1">{venue.name}</h3>
                    <div className="flex items-center gap-1 text-yellow-500 mb-3">
                      <Star size={10} fill="currentColor" />
                      <span className="text-xs font-bold">4.8</span>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
                      <span className="text-xs font-black text-[#00FBFF]">{isResident ? 'Local' : 'Premium'}</span>
                      <div className="bg-[#25D366]/90 backdrop-blur-sm text-white p-1.5 rounded-full group-hover:scale-110 transition-transform border border-white/20">
                        <WhatsAppIcon className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                </GlassCard>
              ) : (
                <GlassCard className="!bg-white/85 p-0 overflow-hidden group border-white">
                  <div className="flex flex-col md:flex-row">
                    {venue.image && (
                      <div className="md:w-1/3 h-48 md:h-auto relative overflow-hidden">
                        <img src={venue.image} alt={venue.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      </div>
                    )}
                    <div className="flex-1 p-5 sm:p-8">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl font-bold">{venue.name}</h3>
                        {venue.status === 'Verified' && <ShieldCheck size={18} className="text-[#FF7F50]" />}
                      </div>
                      <p className="text-navy mb-6 text-sm leading-relaxed">{venue.description}</p>
                      <div className="flex flex-wrap gap-3 mb-6">
                        <div className="flex items-center gap-1 text-xs font-bold bg-gray-100 px-3 py-1 rounded-full"><Clock size={12} />{venue.isOpen ? 'OPEN NOW' : 'CLOSED'}</div>
                        {venue.subCategory && <div className="text-xs font-bold bg-[#00FBFF]/10 text-[#0B6475] px-3 py-1 rounded-full">{venue.subCategory}</div>}
                      </div>
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pt-5 border-t border-gray-100">
                        <div><span className="text-xs text-navy uppercase tracking-widest block mb-1">Starting from</span><p className="text-2xl font-black text-navy">{isResident ? 'KES 5,000' : '$50'}</p></div>
                        <div className="w-full md:w-auto bg-[#25D366]/90 backdrop-blur-md text-white font-black px-5 sm:px-8 py-4 whitespace-nowrap rounded-full flex items-center justify-center gap-2 shadow-lg border border-white/20 group/btn relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700" />
                          <WhatsAppIcon className="w-5 h-5" /> BOOK VIA WHATSAPP
                        </div>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              )}
            </Link>
          ))}
        </div>
      </main>

    </div>
  );
};

export default CategoryPage;