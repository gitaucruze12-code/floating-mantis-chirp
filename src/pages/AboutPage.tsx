"use client";

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Target, Eye, Heart, ShieldCheck, CheckCircle2, ClipboardCheck } from 'lucide-react';
import GlassCard from '@/components/GlassCard';
import BottomNav from '@/components/BottomNav';

const AboutPage = () => {
  const navigate = useNavigate();

  const criteria = [
    { title: "Verified Business License", desc: "Must be a legally registered entity in Kenya." },
    { title: "Professional Photography", desc: "High-resolution images that showcase your premium offerings." },
    { title: "Active WhatsApp Business", desc: "A dedicated line for instant customer inquiries." },
    { title: "Sustainable Commitment", desc: "Evidence of eco-friendly practices or community support." },
    { title: "Positive Reputation", desc: "Minimum 4-star rating on major travel platforms." }
  ];

  return (
    <div className="min-h-screen pb-32 relative bg-[#FFFDF5]">
      <div className="fixed inset-0 liquid-bg-summer opacity-10 pointer-events-none" />
      
      <main className="container mx-auto px-6 pt-12 relative z-10">
        <button 
          onClick={() => navigate(-1)}
          className="glass p-3 rounded-full mb-8"
        >
          <ArrowLeft size={20} />
        </button>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h1 className="text-5xl font-black uppercase tracking-tighter summer-gradient mb-6">
                Our Story
              </h1>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Karibu Watamu is more than just a directory; it's a bridge between the hidden gems of the coast and the world. We are dedicated to showcasing the authentic spirit of Watamu.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#00FBFF]/20 flex items-center justify-center text-[#00FBFF]">
                    <Target size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold">Our Mission</h3>
                    <p className="text-sm text-gray-500">To empower local businesses through digital visibility.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#FF7F50]/20 flex items-center justify-center text-[#FF7F50]">
                    <Eye size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold">Our Vision</h3>
                    <p className="text-sm text-gray-500">To be the #1 digital companion for every Watamu visitor.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1549923746-c502d488b3ea?auto=format&fit=crop&q=80&w=800" 
                  alt="Karibu Watamu Support Representative" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 glass p-6 rounded-3xl border-white/40">
                <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-1">Support 24/7</p>
                <p className="text-xl font-black">Always Here For You</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {[
              { icon: Heart, title: 'Community First', desc: 'We prioritize local growth and sustainable tourism.' },
              { icon: ShieldCheck, title: 'Verified Spots', desc: 'Every business on our platform is hand-picked.' },
              { icon: Target, title: 'Precision', desc: 'Accurate data, real-time updates, and reliable info.' }
            ].map((virtue, i) => (
              <GlassCard key={i} className="p-8 text-center border-white">
                <virtue.icon className="mx-auto mb-4 text-[#00FBFF]" size={32} />
                <h3 className="font-bold mb-2">{virtue.title}</h3>
                <p className="text-sm text-gray-500">{virtue.desc}</p>
              </GlassCard>
            ))}
          </div>

          {/* Advertise Application Criteria */}
          <section className="mt-24">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-2">
                <ClipboardCheck className="text-[#FF7F50]" size={32} />
                <h2 className="text-4xl font-black uppercase tracking-tighter">Partner Criteria</h2>
              </div>
              <p className="text-gray-500">What it takes to join the Karibu Watamu network.</p>
            </div>

            <div className="grid gap-4">
              {criteria.map((item, i) => (
                <GlassCard key={i} className="p-6 border-white flex items-center gap-6">
                  <div className="w-10 h-10 rounded-full bg-[#00FBFF]/10 flex items-center justify-center text-[#00FBFF] shrink-0">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h4 className="font-black text-sm uppercase tracking-tight">{item.title}</h4>
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  </div>
                </GlassCard>
              ))}
            </div>
          </section>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default AboutPage;