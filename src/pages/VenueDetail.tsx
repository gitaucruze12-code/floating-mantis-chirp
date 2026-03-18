"use client";

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, MessageCircle, ShieldCheck, Clock, MapPin, 
  Share2, Heart, Info, Star, FileText, Bed, Bath, Maximize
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
      const saved = localStorage.getItem('watamu_journal');
      const history = saved ? JSON.parse(saved) : [];
      if (!history.includes(venue.name)) {
        const newHistory = [venue.name, ...history].slice(0, 10);
        localStorage.setItem('watamu_journal', JSON.stringify(newHistory));
      }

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

  const isStay = venue.category === 'accommodation';
  const relatedVenues = venues
    .filter(v => v.category === venue.category && v.id !== venue.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen pb-32 relative bg-[#FFFDF5]">
      <div className="fixed inset-0 liquid-bg-summer opacity-10 pointer-events-none" />
      
      {/* Header / Gallery */}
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
          <button onClick={() => navigate(-1)} className="glass p-3 rounded-full"><ArrowLeft size={20} /></button>
          <div className="flex gap-3">
            <button className="glass p-3 rounded-full"><Share2 size={20} /></button>
            <button onClick={toggleFavorite} className={`glass p-3 rounded-full transition-colors ${isFavorite ? 'bg-[#FF7F50]/20' : ''}`}>
              <Heart size={20} className={isFavorite ? "text-[#FF7F50] fill-[#FF7F50]" : "text-white"} />
            </button>
          </div>
        </div>

        <div className="absolute bottom-12 left-6 right-6 z-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-[#00FBFF] text-black text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">{venue.category}</span>
              {venue.status === 'Verified' && <div className="flex items-center gap-1 text-[#FF7F50] text-[10px] font-black bg-white/90 px-3 py-1 rounded-full"><ShieldCheck size={12} />VERIFIED</div>}
            </div>
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-3 text-black drop-shadow-sm">{venue.name}</h1>
            <div className="flex items-center gap-4 text-gray-800 text-sm font-medium">
              <div className="flex items-center gap-1"><MapPin size={14} className="text-[#FF7F50]" /><span>Watamu, Kenya</span></div>
              <div className="flex items-center gap-1"><Star size={14} className="text-yellow-500 fill-yellow-500" /><span>4.9 (120+ reviews)</span></div>
            </div>
          </motion.div>
        </div>
      </div>

      <main className="container mx-auto px-6 -mt-8 relative z-30">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {isStay ? (
              /* Airbnb Style Details */
              <GlassCard className="p-8 border-white bg-white">
                <div className="flex justify-between items-center mb-8 pb-8 border-b border-gray-100">
                  <div>
                    <h2 className="text-2xl font-bold mb-1">{venue.subCategory} hosted by Tembea</h2>
                    <p className="text-gray-500">4 guests · 2 bedrooms · 2 beds · 2 baths</p>
                  </div>
                  <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center">
                    <Star size={24} className="text-[#FF7F50]" />
                  </div>
                </div>
                
                <div className="space-y-6 mb-8">
                  <div className="flex gap-4">
                    <Bed className="text-gray-400" />
                    <div>
                      <h4 className="font-bold">Dedicated workspace</h4>
                      <p className="text-sm text-gray-500">A common area with wifi that’s well-suited for working.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Maximize className="text-gray-400" />
                    <div>
                      <h4 className="font-bold">Self check-in</h4>
                      <p className="text-sm text-gray-500">Check yourself in with the lockbox.</p>
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 text-lg leading-relaxed">{venue.description}</p>
              </GlassCard>
            ) : (
              <GlassCard className="p-8 border-white">
                <h2 className="text-2xl font-black mb-6 flex items-center gap-2 uppercase tracking-tight"><Info size={24} className="text-[#00FBFF]" />The Experience</h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">{venue.description}</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="bg-white/60 p-5 rounded-[2rem] border border-white/40"><span className="text-[10px] text-gray-400 uppercase font-black tracking-widest block mb-1">Price Range</span><span className="font-black text-xl text-[#00FBFF]">{venue.priceRange}</span></div>
                  <div className="bg-white/60 p-5 rounded-[2rem] border border-white/40"><span className="text-[10px] text-gray-400 uppercase font-black tracking-widest block mb-1">Vibe</span><span className="font-black text-xl text-[#FF7F50]">{venue.vibe || 'Chill'}</span></div>
                  <div className="bg-white/60 p-5 rounded-[2rem] border border-white/40"><span className="text-[10px] text-gray-400 uppercase font-black tracking-widest block mb-1">Status</span><span className={`font-black text-xl ${venue.isOpen ? 'text-green-500' : 'text-red-400'}`}>{venue.isOpen ? 'Open Now' : 'Closed'}</span></div>
                </div>
              </GlassCard>
            )}

            {/* Similar Spots - Slow Sliding Animation */}
            {relatedVenues.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-black uppercase tracking-tight px-2">Similar Spots</h2>
                <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar">
                  {relatedVenues.map((v, index) => (
                    <Link key={v.id} to={`/venue/${v.id}`} className="min-w-[250px]">
                      <GlassCard 
                        animate={{ x: 0, opacity: 1 }}
                        initial={{ x: index % 2 === 0 ? -100 : 100, opacity: 0 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        className="p-4 border-white h-full"
                      >
                        <img src={v.image} className="w-full h-32 object-cover rounded-2xl mb-3" alt="" />
                        <h4 className="font-bold text-sm mb-1">{v.name}</h4>
                        <p className="text-[10px] text-gray-400 uppercase tracking-widest">{v.vibe || v.subCategory}</p>
                      </GlassCard>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <GlassCard className="p-8 sticky top-8 border-white bg-white shadow-2xl">
              <div className="mb-8">
                <span className="text-[10px] text-gray-400 uppercase font-black tracking-widest block mb-2">Starting from</span>
                <div className="flex items-baseline gap-2"><span className="text-5xl font-black text-[#00FBFF]">KES 5,000</span><span className="text-gray-400 font-bold">/ night</span></div>
              </div>
              <div className="space-y-4">
                <motion.a 
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(37, 211, 102, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  href={`https://wa.me/${venue.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] text-white font-black py-5 rounded-full flex items-center justify-center gap-3 shadow-xl relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  <MessageCircle size={24} className="group-hover:scale-125 transition-transform" />
                  BOOK ON WHATSAPP
                </motion.a>
                <Link to={`/brochure/${venue.id}`} className="w-full glass py-5 rounded-full font-black text-sm hover:bg-white/60 transition-colors uppercase tracking-widest flex items-center justify-center gap-2"><FileText size={18} />VIEW MENU / BROCHURE</Link>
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