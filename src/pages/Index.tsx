"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Waves, Utensils, ShoppingBag, Heart, Hotel, Beer, 
  ArrowRight, Sparkles, Megaphone, Users, MapPin, Activity, Map as MapIcon, ExternalLink
} from 'lucide-react';
import GlassCard from '@/components/GlassCard';
import BottomNav from '@/components/BottomNav';
import JournalSidebar from '@/components/JournalSidebar';
import RafikiAI from '@/components/RafikiAI';
import Logo from '@/components/Logo';
import { Link } from 'react-router-dom';
import { blogPosts, pulseEvents } from '@/data/watamuData';

const categories = [
  { id: 'accommodation', icon: Hotel, label: 'Stay', img: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=800' },
  { id: 'sports', icon: Waves, label: 'Blue', img: 'https://images.unsplash.com/photo-1500930287596-c1ecaa373bb2?auto=format&fit=crop&q=80&w=800' },
  { id: 'bars', icon: Beer, label: 'Vibe', img: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800' },
  { id: 'restaurants', icon: Utensils, label: 'Eat', img: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=800' },
  { id: 'shops', icon: ShoppingBag, label: 'Souk', img: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=800' },
  { id: 'local', icon: Heart, label: 'Heart', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800' },
];

const Index = () => {
  return (
    <div className="min-h-screen pb-40 relative overflow-hidden bg-[#FDFBF7]">
      {/* Summer Background Elements */}
      <div className="fixed inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[70%] h-[70%] bg-[#FFD700] rounded-full blur-[150px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[70%] h-[70%] bg-[#00FBFF] rounded-full blur-[150px]" />
      </div>
      
      <header className="container mx-auto px-6 pt-8 flex justify-between items-center relative z-50">
        <Logo />
        <div className="flex items-center gap-2 glass px-4 py-2 rounded-full text-[10px] font-black tracking-widest">
          <MapPin size={12} className="text-[#FF7F50]" />
          WATAMU, KENYA
        </div>
      </header>

      <JournalSidebar />
      <RafikiAI />

      <main className="container mx-auto px-6 pt-16 relative z-10">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-[0.8] mb-6 text-gray-900">
            KARIBU <br />
            <span className="summer-gradient">WATAMU</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-md mx-auto font-medium">
            Your sun-drenched guide to the most exclusive spots on the Kenyan coast.
          </p>
        </motion.div>

        {/* Category Grid */}
        <section className="mb-24">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat, index) => (
              <Link key={cat.id} to={`/category/${cat.id}`}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <GlassCard className="aspect-[4/5] flex flex-col items-center justify-end p-4 group relative overflow-hidden border-white/60">
                    <img 
                      src={cat.img} 
                      alt={cat.label} 
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="relative z-10 text-center">
                      <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mx-auto mb-2 border border-white/30">
                        <cat.icon size={20} className="text-white" />
                      </div>
                      <span className="font-black tracking-widest uppercase text-[10px] text-white">{cat.label}</span>
                    </div>
                  </GlassCard>
                </motion.div>
              </Link>
            ))}
          </div>
        </section>

        {/* Pulse Section: Trending Events */}
        <section className="mb-24">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Activity className="text-[#FF7F50] animate-pulse" size={20} />
                <h2 className="text-3xl font-black uppercase tracking-tighter">The Pulse</h2>
              </div>
              <p className="text-gray-500 text-sm">What's happening right now</p>
            </div>
            <Link to="/pulse" className="text-[#FF7F50] font-bold text-sm flex items-center gap-1">
              VIEW ALL <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {pulseEvents.map((event) => (
              <GlassCard key={event.id} className="p-0 overflow-hidden flex flex-col md:flex-row h-full border-white">
                <div className="md:w-2/5 h-48 md:h-auto relative">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black border border-white/20">
                    {event.type}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                    <p className="text-gray-500 text-sm line-clamp-2">{event.description}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-[10px] font-black text-[#00FBFF] uppercase tracking-widest">{event.time}</span>
                    <button className="text-xs font-black uppercase tracking-widest flex items-center gap-2 text-gray-900">
                      Details <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* Blog Section: News */}
        <section className="mb-24">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-black uppercase tracking-tighter">Trending News</h2>
              <p className="text-gray-500 text-sm">Latest stories from the coast</p>
            </div>
            <Link to="/blog" className="text-[#FF7F50] font-bold text-sm flex items-center gap-1">
              READ MORE <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <GlassCard key={post.id} className="p-0 overflow-hidden flex flex-col border-white">
                <div className="h-48">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <span className="text-[10px] font-bold text-[#FF7F50] uppercase tracking-widest">{post.author}</span>
                  <h3 className="text-lg font-bold mt-1 mb-2 line-clamp-1">{post.title}</h3>
                  <p className="text-gray-500 text-xs line-clamp-2 mb-4">{post.excerpt}</p>
                  <button className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2 text-[#00FBFF]">
                    Read Story <ArrowRight size={12} />
                  </button>
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* Map Section */}
        <section className="mb-24">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <MapIcon className="text-[#00FBFF]" size={20} />
                <h2 className="text-3xl font-black uppercase tracking-tighter">Local Map</h2>
              </div>
              <p className="text-gray-500 text-sm">Find your way around paradise</p>
            </div>
          </div>
          <GlassCard className="p-0 overflow-hidden border-white h-[400px] relative">
            <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200" 
                className="w-full h-full object-cover opacity-50 grayscale"
                alt="Map Placeholder"
              />
              <div className="absolute inset-0 bg-black/20" />
              <div className="relative z-10 text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl">
                  <MapPin size={32} className="text-[#FF7F50]" />
                </div>
                <h3 className="text-white text-2xl font-black uppercase tracking-tighter mb-4">Interactive Map</h3>
                <button className="bg-white text-black font-black px-8 py-4 rounded-full flex items-center gap-2 hover:scale-105 transition-transform shadow-2xl">
                  OPEN GOOGLE MAPS <ExternalLink size={18} />
                </button>
              </div>
            </div>
          </GlassCard>
        </section>

        {/* Advertise Section */}
        <section className="mb-24">
          <div className="relative rounded-[3rem] overflow-hidden p-12 text-center">
            <img 
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200" 
              className="absolute inset-0 w-full h-full object-cover" 
              alt="Advertise"
            />
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
            <div className="relative z-10 max-w-2xl mx-auto">
              <Megaphone className="text-[#FFD700] mx-auto mb-6" size={48} />
              <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-4">Grow Your Business With Us</h2>
              <p className="text-white/80 mb-8 text-lg">
                Join the most exclusive network of businesses in Watamu. Reach premium travelers and locals alike.
              </p>
              <Link 
                to="/advertise" 
                className="inline-flex items-center gap-2 bg-[#FFD700] text-black font-black px-10 py-5 rounded-full hover:scale-105 transition-transform shadow-2xl"
              >
                APPLY TO JOIN <Sparkles size={20} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
};

export default Index;