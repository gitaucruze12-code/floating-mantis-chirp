"use client";

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  MessageCircle, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Share2, 
  Heart,
  Info,
  Star,
  ChevronRight
} from 'lucide-react';
import { venues } from '@/data/watamuData';
import GlassCard from '@/components/GlassCard';
import BottomNav from '@/components/BottomNav';
import { toast } from 'sonner';

const VenueDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const venue = venues.find(v => v.id === id);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (venue) {
      // History tracking
      const saved = localStorage.getItem('watamu_journal');
      const history = saved ? JSON.parse(saved) : [];
      if (!history.includes(venue.name)) {
        const newHistory = [venue.name, ...history].slice(0, 10);
        localStorage.setItem('watamu_journal', JSON.stringify(newHistory));
      }

      // Favorite tracking
      const favs = localStorage.getItem('watamu_favorites');
      const favorites = favs ? JSON.parse(favs) : [];
      setIsFavorite(favorites.includes(venue.id));
    }
  }, [venue]);

  const toggleFavorite = () => {
    const favs = localStorage.getItem('watamu_favorites');
    let favorites = favs ? JSON.parse(favs) : [];
    
    if (isFavorite) {
      favorites = favorites.filter((f: string) => f !== venue?.id);
      toast.info("Removed from favorites");
    } else {
      favorites.push(venue?.id);
      toast.success("Added to favorites!");
    }
    
    localStorage.setItem('watamu_favorites', JSON.stringify(favorites));
    setIsFavorite(!isFavorite);
  };

  if (!venue) return null;

  const relatedVenues = venues
    .filter(v => v.category === venue.category && v.id !== venue.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen pb-32 relative bg-[#FFFDF5]">
      <div className="fixed inset-0 liquid-bg-summer opacity-10 pointer-events-none" />
      
      {/* Hero Image Section */}
      <div className="relative h-[60vh] w-full overflow-hidden">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          src={venue.image} 
          alt={venue.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FFFDF5] via-transparent to-black/30" />
        
        <div className="absolute top-8 left-6 right-6 flex justify-between items-center z-20">
          <button 
            onClick={() => navigate(-1)}
            className="glass p-3 rounded-full"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex gap-3">
            <button className="glass p-3 rounded-full">
              <Share2 size={20} />
            </button>
            <button 
              onClick={toggleFavorite}
              className={`glass p-3 rounded-full transition-colors ${isFavorite ? 'bg-[#FF7F50]/20' : ''}`}
            >
              <Heart size={20} className={isFavorite ? "text-[#FF7F50] fill-[#FF7F50]" : "text-white"} />
            </button>
          </div>
        </div>

        <div className="absolute bottom-12 left-6 right-6 z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-[#00FBFF] text-black text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                {venue.category}
              </span>
              {venue.status === 'Verified' && (
                <div className="flex items-center gap-1 text-[#FF7F50] text-[10px] font-black bg-white/90 px-3 py-1 rounded-full">
                  <ShieldCheck size={12} />
                  VERIFIED
                </div>
              )}
            </div>
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-3 text-black drop-shadow-sm">
              {venue.name}
            </h1>
            <div className="flex items-center gap-4 text-gray-800 text-sm font-medium">
              <div className="flex items-center gap-1">
                <MapPin size={14} className="text-[#FF7F50]" />
                <span>Watamu, Kenya</span>
              </div>
              <div className="flex items-center gap-1">
                <Star size={14} className="text-yellow-500 fill-yellow-500" />
                <span>4.9 (120+ reviews)</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <main className="container mx-auto px-6 -mt-8 relative z-30">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <GlassCard className="p-8 border-white">
              <h2 className="text-2xl font-black mb-6 flex items-center gap-2 uppercase tracking-tight">
                <Info size={24} className="text-[#00FBFF]" />
                The Experience
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                {venue.description} Experience the authentic vibe of Watamu at {venue.name}. 
                Known for its exceptional service and unique coastal atmosphere.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="bg-white/60 p-5 rounded-[2rem] border border-white/40">
                  <span className="text-[10px] text-gray-400 uppercase font-black tracking-widest block mb-1">Price Range</span>
                  <span className="font-black text-xl text-[#00FBFF]">{venue.priceRange}</span>
                </div>
                <div className="bg-white/60 p-5 rounded-[2rem] border border-white/40">
                  <span className="text-[10px] text-gray-400 uppercase font-black tracking-widest block mb-1">Vibe</span>
                  <span className="font-black text-xl text-[#FF7F50]">{venue.vibe || 'Chill'}</span>
                </div>
                <div className="bg-white/60 p-5 rounded-[2rem] border border-white/40">
                  <span className="text-[10px] text-gray-400 uppercase font-black tracking-widest block mb-1">Status</span>
                  <span className={`font-black text-xl ${venue.isOpen ? 'text-green-500' : 'text-red-400'}`}>
                    {venue.isOpen ? 'Open Now' : 'Closed'}
                  </span>
                </div>
              </div>
            </GlassCard>

            {/* Gallery Section */}
            {venue.gallery && (
              <div className="space-y-4">
                <h2 className="text-2xl font-black uppercase tracking-tight px-2">Gallery</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {venue.gallery.map((img, i) => (
                    <motion.div 
                      key={i}
                      whileHover={{ scale: 1.02 }}
                      className="aspect-square rounded-[2rem] overflow-hidden border-4 border-white shadow-lg"
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Related Spots */}
            {relatedVenues.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-black uppercase tracking-tight px-2">Similar Spots</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {relatedVenues.map((v) => (
                    <Link key={v.id} to={`/venue/${v.id}`}>
                      <GlassCard className="p-4 border-white h-full">
                        <img src={v.image} className="w-full h-32 object-cover rounded-2xl mb-3" alt="" />
                        <h4 className="font-bold text-sm mb-1">{v.name}</h4>
                        <p className="text-[10px] text-gray-400 uppercase tracking-widest">{v.vibe}</p>
                      </GlassCard>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <GlassCard className="p-8 sticky top-8 border-white">
              <div className="mb-8">
                <span className="text-[10px] text-gray-400 uppercase font-black tracking-widest block mb-2">Starting from</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-black text-[#00FBFF]">KES 1,500</span>
                  <span className="text-gray-400 font-bold">/ person</span>
                </div>
              </div>

              <div className="space-y-4">
                <a 
                  href={`https://wa.me/${venue.whatsapp}?text=Jambo! I found ${venue.name} on Tembea Watamu and would like to make an inquiry.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] text-white font-black py-5 rounded-full flex items-center justify-center gap-3 hover:scale-105 transition-transform shadow-xl"
                >
                  <MessageCircle size={24} />
                  BOOK ON WHATSAPP
                </a>
                <button className="w-full glass py-5 rounded-full font-black text-sm hover:bg-white/60 transition-colors uppercase tracking-widest">
                  VIEW MENU / BROCHURE
                </button>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-100">
                <div className="flex items-center gap-3 text-gray-400">
                  <Clock size={18} />
                  <div className="text-xs">
                    <p className="font-bold text-gray-600">Opening Hours</p>
                    <p>Mon - Sun: 09:00 AM - 11:00 PM</p>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default VenueDetail;