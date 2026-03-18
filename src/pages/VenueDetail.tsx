"use client";

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, ShieldCheck, Clock, MapPin, 
  Share2, Heart, Info, Star, FileText, Bed, Bath, Maximize
} from 'lucide-react';
import { venues } from '@/data/watamuData';
import GlassCard from '@/components/GlassCard';
import BottomNav from '@/components/BottomNav';
import { toast } from 'sonner';

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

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
            <GlassCard className="p-8 border-white">
              <h2 className="text-2xl font-black mb-6 flex items-center gap-2 uppercase tracking-tight"><Info size={24} className="text-[#00FBFF]" />The Experience</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">{venue.description}</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="bg-white/60 p-5 rounded-[2rem] border border-white/40"><span className="text-[10px] text-gray-400 uppercase font-black tracking-widest block mb-1">Price Range</span><span className="font-black text-xl text-[#00FBFF]">{venue.priceRange}</span></div>
                <div className="bg-white/60 p-5 rounded-[2rem] border border-white/40"><span className="text-[10px] text-gray-400 uppercase font-black tracking-widest block mb-1">Vibe</span><span className="font-black text-xl text-[#FF7F50]">{venue.vibe || 'Chill'}</span></div>
                <div className="bg-white/60 p-5 rounded-[2rem] border border-white/40"><span className="text-[10px] text-gray-400 uppercase font-black tracking-widest block mb-1">Status</span><span className={`font-black text-xl ${venue.isOpen ? 'text-green-500' : 'text-red-400'}`}>{venue.isOpen ? 'Open Now' : 'Closed'}</span></div>
              </div>
            </GlassCard>

            {relatedVenues.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-black uppercase tracking-tight px-2">Similar Spots</h2>
                <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar">
                  {relatedVenues.map((v, index) => (
                    <Link key={v.id} to={`/venue/${v.id}`} className="min-w-[250px]">
                      <GlassCard className="p-4 border-white h-full">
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
            <GlassCard className="p-8 sticky top-8 border-white bg-white/40 backdrop-blur-3xl shadow-2xl overflow-hidden group">
              {/* Shiny Light Effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
              
              <div className="mb-8">
                <span className="text-[10px] text-gray-400 uppercase font-black tracking-widest block mb-2">Starting from</span>
                <div className="flex items-baseline gap-2"><span className="text-5xl font-black text-[#00FBFF]">KES 5,000</span><span className="text-gray-400 font-bold">/ night</span></div>
              </div>
              <div className="space-y-4">
                <motion.a 
                  whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(37, 211, 102, 0.6)" }}
                  whileTap={{ scale: 0.95 }}
                  href={`https://wa.me/${venue.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366]/90 backdrop-blur-md text-white font-black py-5 rounded-full flex items-center justify-center gap-3 shadow-xl relative overflow-hidden group/btn border border-white/30"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/40 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
                  <WhatsAppIcon className="w-6 h-6 group-hover/btn:scale-125 transition-transform" />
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