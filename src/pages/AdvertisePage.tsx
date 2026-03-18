"use client";

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Send, CheckCircle2, Sparkles } from 'lucide-react';
import GlassCard from '@/components/GlassCard';
import BottomNav from '@/components/BottomNav';
import { toast } from 'sonner';

const AdvertisePage = () => {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Application sent! Our team will contact you soon.");
    setTimeout(() => navigate('/'), 2000);
  };

  return (
    <div className="min-h-screen pb-32 relative bg-[#FFFDF5]">
      <div className="fixed inset-0 liquid-bg-summer opacity-30 pointer-events-none" />
      
      <main className="container mx-auto px-6 pt-12 relative z-10">
        <button 
          onClick={() => navigate(-1)}
          className="glass p-3 rounded-full mb-8"
        >
          <ArrowLeft size={20} />
        </button>

        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-black uppercase tracking-tighter summer-gradient">Join the Network</h1>
            <p className="text-gray-500 mt-2">Tell us about your business and let's grow together.</p>
          </div>

          <GlassCard className="p-8 border-white">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Business Name</label>
                  <input required type="text" className="w-full bg-white/50 border border-gray-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-[#FFD700]" placeholder="e.g. Ocean Breeze Cafe" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Category</label>
                  <select className="w-full bg-white/50 border border-gray-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-[#FFD700]">
                    <option>Restaurant</option>
                    <option>Accommodation</option>
                    <option>Sports & Activities</option>
                    <option>Shop / Boutique</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Contact Person</label>
                <input required type="text" className="w-full bg-white/50 border border-gray-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-[#FFD700]" placeholder="Your Name" />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">WhatsApp Number</label>
                <input required type="tel" className="w-full bg-white/50 border border-gray-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-[#FFD700]" placeholder="+254..." />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Why join Karibu Watamu?</label>
                <textarea className="w-full bg-white/50 border border-gray-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-[#FFD700] h-32" placeholder="Tell us what makes your spot special..."></textarea>
              </div>

              <button type="submit" className="w-full bg-black text-white font-black py-5 rounded-full flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform">
                SUBMIT APPLICATION <Send size={18} />
              </button>
            </form>
          </GlassCard>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Premium Reach', desc: 'Target high-end travelers.' },
              { title: 'Verified Badge', desc: 'Build trust with our seal.' },
              { title: 'Rafiki AI', desc: 'Get recommended by our AI.' }
            ].map((benefit, i) => (
              <div key={i} className="text-center p-4">
                <CheckCircle2 className="text-[#00FBFF] mx-auto mb-2" size={24} />
                <h4 className="font-bold text-sm">{benefit.title}</h4>
                <p className="text-[10px] text-gray-400">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default AdvertisePage;