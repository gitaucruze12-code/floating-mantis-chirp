"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Waves, Utensils, ShoppingBag, Heart, Hotel, Beer, 
  Info, Activity, Star, ArrowRight, Sparkles, Megaphone, Users, Sun
} from 'lucide-react';
import GlassCard from '@/components/GlassCard';
import BottomNav from '@/components/BottomNav';
import JournalSidebar from '@/components/JournalSidebar';
import RafikiAI from '@/components/RafikiAI';
import { Link } from 'react-router-dom';
import { blogPosts } from '@/data/watamuData';

const categories = [
  { id: 'accommodation', icon: Hotel, label: 'Stay', color: '#FF7F50', img: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=800' },
  { id: 'sports', icon: Waves, label: 'Blue', color: '#00FBFF', img: 'https://images.unsplash.com/photo-1500930287596-c1ecaa373bb2?auto=format&fit=crop&q=80&w=800' },
  { id: 'bars', icon: Beer, label: 'Vibe', color: '#FFD700', img: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80&w=800' },
  { id: 'restaurants', icon: Utensils, label: 'Eat', color: '#FF7F50', img: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=800' },
];

const Index = () => {
  return (
    <div className="min-h-screen pb-40 relative overflow-hidden bg-[#FFFDF5]">
      {/* Summer Background Elements */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#FFD700] rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#00FBFF] rounded-full blur-[120px]" />
      </div>
      
      <JournalSidebar />
      <RafikiAI />

      <main className="container mx-auto px-6 pt-16 relative z-10">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <div className="flex flex-col items-center mb-8">
            <div className="w-24 h-24 bg-gradient-to-br from-[#FFD700] to-[#FF7F50] rounded-[2rem] flex items-center justify-center shadow-2xl mb-4 rotate-12">
              <Sun size={48} className="text-white" />
            </div>
            <span className="text-[10px] font-black tracking-[0.3em] uppercase text-gray-400">Premium Coastal Xperience</span>
          </div>
          
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-[0.8] mb-6">
            KARIBU <br />
            <span className="summer-gradient">WATAMU</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-md mx-auto font-medium">
            Your sun-drenched guide to the most exclusive spots on the Kenyan coast.
          </p>
        </motion.div>

        {/* Category Grid */}
        <section className="mb-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((cat, index) => (
              <Link key={cat.id} to={`/category/${cat.id}`}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <GlassCard className="aspect-[4/5] flex flex-col items-center justify-end p-6 group relative overflow-hidden border-white/60">
                    <img 
                      src={cat.img} 
                      alt={cat.label} 
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="relative z-10 text-center">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mx-auto mb-3 border border-white/30">
                        <cat.icon size={24} className="text-white" />
                      </div>
                      <span className="font-black tracking-widest uppercase text-xs text-white">{cat.label}</span>
                    </div>
                  </GlassCard>
                </motion.div>
              </Link>
            ))}
          </div>
        </section>

        {/* Blog Section: What's Trending */}
        <section className="mb-24">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-black uppercase tracking-tighter">What's Trending</h2>
              <p className="text-gray-500 text-sm">Latest updates from our partners</p>
            </div>
            <Link to="/blog" className="text-[#FF7F50] font-bold text-sm flex items-center gap-1">
              VIEW ALL <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {blogPosts.map((post) => (
              <GlassCard key={post.id} className="p-0 overflow-hidden flex flex-col md:flex-row h-full">
                <div className="md:w-2/5 h-48 md:h-auto">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-[#FF7F50] uppercase tracking-widest">{post.author}</span>
                    <h3 className="text-xl font-bold mt-1 mb-2">{post.title}</h3>
                    <p className="text-gray-500 text-sm line-clamp-2">{post.excerpt}</p>
                  </div>
                  <button className="mt-4 text-xs font-black uppercase tracking-widest flex items-center gap-2 text-[#00FBFF]">
                    Read More <ArrowRight size={14} />
                  </button>
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section className="mb-24">
          <GlassCard className="p-12 bg-gradient-to-br from-white/80 to-[#E0F7FA]/50 border-white">
            <div className="max-w-3xl mx-auto text-center">
              <div className="w-16 h-16 bg-[#FFD700]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="text-[#FFD700]" size={32} />
              </div>
              <h2 className="text-4xl font-black uppercase tracking-tighter mb-6">About Tembea Watamu</h2>
              <p className="text-gray-600 leading-relaxed text-lg mb-8">
                We are more than just a directory; we are your local connection to the soul of Watamu. 
                Our mission is to showcase the premium, the authentic, and the hidden gems of the Kenyan coast, 
                ensuring every visitor experiences the true magic of our sun-drenched paradise.
              </p>
              <div className="flex flex-wrap justify-center gap-8">
                <div className="text-center">
                  <p className="text-3xl font-black text-[#FF7F50]">50+</p>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Verified Partners</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-black text-[#00FBFF]">10k+</p>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Monthly Visitors</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-black text-[#FFD700]">100%</p>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Local Love</p>
                </div>
              </div>
            </div>
          </GlassCard>
        </section>

        {/* Advertise Section */}
        <section className="mb-24">
          <div className="relative rounded-[3rem] overflow-hidden p-12 text-center">
            <img 
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1200" 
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