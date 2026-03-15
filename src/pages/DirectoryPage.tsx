"use client";

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Phone, 
  Shield, 
  HeartPulse, 
  Info, 
  Map, 
  ExternalLink,
  Navigation
} from 'lucide-react';
import GlassCard from '@/components/GlassCard';
import BottomNav from '@/components/BottomNav';
import TideTracker from '@/components/TideTracker';

const DirectoryPage = () => {
  const navigate = useNavigate();

  const emergencyContacts = [
    { name: 'Watamu Police', phone: '+254 722 000 000', icon: Shield, color: '#00FBFF' },
    { name: 'Watamu Hospital', phone: '+254 733 000 000', icon: HeartPulse, color: '#FF7F50' },
    { name: 'Marine Rescue', phone: '+254 711 000 000', icon: Navigation, color: '#00FBFF' },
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

        <div className="mb-12">
          <h1 className="text-5xl font-black uppercase tracking-tighter summer-gradient">
            Directory
          </h1>
          <p className="text-gray-500 mt-2">Essential info for your Watamu stay.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-8">
            <TideTracker />
            
            <GlassCard className="p-8 border-white">
              <div className="flex items-center gap-3 mb-6">
                <Map className="text-[#FF7F50]" size={24} />
                <h2 className="text-xl font-bold">Local Map</h2>
              </div>
              <div className="aspect-video bg-white/50 rounded-2xl border border-gray-100 flex items-center justify-center relative overflow-hidden">
                <button className="relative z-10 glass px-6 py-3 rounded-full flex items-center gap-2 font-bold text-sm">
                  <ExternalLink size={16} />
                  OPEN GOOGLE MAPS
                </button>
              </div>
            </GlassCard>
          </div>

          <div className="space-y-8">
            <GlassCard className="p-8 border-white">
              <div className="flex items-center gap-3 mb-6">
                <Phone className="text-[#00FBFF]" size={24} />
                <h2 className="text-xl font-bold">Emergency Contacts</h2>
              </div>
              <div className="space-y-4">
                {emergencyContacts.map((contact, i) => (
                  <a 
                    key={i}
                    href={`tel:${contact.phone}`}
                    className="flex items-center justify-between p-4 rounded-2xl bg-white/50 border border-gray-100 hover:bg-white/80 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <contact.icon size={20} style={{ color: contact.color }} />
                      <span className="font-bold">{contact.name}</span>
                    </div>
                    <span className="text-xs text-gray-400">{contact.phone}</span>
                  </a>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default DirectoryPage;