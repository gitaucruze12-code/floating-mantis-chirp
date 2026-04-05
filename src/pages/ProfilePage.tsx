import React from 'react';
import GlassCard from '@/components/GlassCard';
import { User, Briefcase, Users, ShieldCheck } from 'lucide-react';
import Footer from '@/components/Footer';

const staff = [
  { name: 'Amina Hassan', role: 'Guest Relations', team: 'Guest Experience' },
  { name: 'Daniel Mwangi', role: 'Operations Lead', team: 'Logistics' },
  { name: 'Sofia Otieno', role: 'Events & Tours', team: 'Local Adventures' },
  { name: 'James Kariuki', role: 'Safety Supervisor', team: 'Beach Services' },
];

const ProfilePage = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <main className="container mx-auto px-4 py-16">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] items-start">
          <div className="space-y-6">
            <div className="glass rounded-[2.5rem] border-white/10 p-8 shadow-2xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-[#A0F7FF]">Profile Hub</p>
                  <h1 className="mt-3 text-4xl font-black tracking-tight">Your Staff & Partner Overview</h1>
                </div>
                <div className="rounded-full bg-[#00FBFF]/10 p-4 text-[#00FBFF] shadow-[0_0_25px_rgba(0,255,255,0.18)]">
                  <User size={28} />
                </div>
              </div>
              <p className="mt-6 text-sm text-white/70 leading-relaxed max-w-2xl">
                View active team members, their roles, and task priorities. This page is designed as your personal partner profile center for managing staff, schedules, and ongoing guest support.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <GlassCard className="p-8 bg-[#04131d]/90 border-white/10">
                <div className="flex items-center gap-4">
                  <div className="rounded-3xl bg-[#FF7F50]/10 p-4 text-[#FF7F50]">
                    <Briefcase size={24} />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-white/50">Active Teams</p>
                    <p className="mt-2 text-3xl font-black">4</p>
                  </div>
                </div>
              </GlassCard>
              <GlassCard className="p-8 bg-[#04131d]/90 border-white/10">
                <div className="flex items-center gap-4">
                  <div className="rounded-3xl bg-[#00FBFF]/10 p-4 text-[#00FBFF]">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-white/50">On Duty</p>
                    <p className="mt-2 text-3xl font-black">12</p>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>

          <GlassCard className="p-6 bg-[#021118]/95 border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-[#A0F7FF]">Team Roster</p>
                <h2 className="text-2xl font-black">Staff on your roster</h2>
              </div>
              <div className="rounded-3xl bg-white/10 px-4 py-2 text-[11px] uppercase tracking-[0.35em] text-white/80">
                {staff.length} members
              </div>
            </div>
            <div className="space-y-4">
              {staff.map((member) => (
                <div key={member.name} className="glass rounded-3xl border border-white/10 p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-white/60">{member.team}</p>
                    <p className="mt-2 text-lg font-bold">{member.name}</p>
                    <p className="text-sm text-white/70">{member.role}</p>
                  </div>
                  <div className="rounded-full bg-[#00FBFF]/10 p-3 text-[#00FBFF]">
                    <Users size={20} />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProfilePage;
