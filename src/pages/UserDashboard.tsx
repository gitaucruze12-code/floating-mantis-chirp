"use client";

import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Sparkles, UserCircle2, ArrowRight, Clock4, MapPin } from 'lucide-react';
import GlassCard from '@/components/GlassCard';
import { venues } from '@/data/watamuData';

const UserDashboard = () => {
  const profile = {
    name: 'Amina Mwangi',
    role: 'Traveler',
    location: 'Watamu, Kenya',
    savedCount: 8,
    recentTrips: 3,
    activeAlerts: 2,
  };

  const favorites = venues.slice(0, 4);
  const recentViews = venues.slice(4, 8);

  return (
    <div className="min-h-screen bg-[#f3f1ee] text-slate-900 pb-24">
      <div className="container mx-auto px-6 pt-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-10">
          <div>
            <p className="uppercase tracking-[0.45em] text-[#FF7F50] text-xs font-black mb-3">User Dashboard</p>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight text-slate-900">Welcome back, {profile.name.split(' ')[0]}</h1>
            <p className="mt-4 text-sm text-slate-600 max-w-2xl">Your personal profile hub for saved experiences, current activity, and coastal recommendations.</p>
          </div>
          <Link
            to="/"
            className="glass inline-flex items-center gap-2 rounded-full border border-white/40 bg-[#ffffffcc] px-5 py-3 text-sm font-black uppercase tracking-[0.35em] text-slate-900 transition hover:bg-white"
          >
            Explore Watamu
          </Link>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[1.2fr_0.8fr] gap-6 mb-10">
          <GlassCard className="p-6 bg-gradient-to-br from-[#00FBFF]/15 via-white to-[#FF7F50]/15 border-slate-200">
            <div className="flex flex-col xl:flex-row gap-6 items-start">
              <div className="rounded-[2.5rem] bg-[#111827] p-6 text-white shadow-lg w-full xl:w-auto">
                <div className="flex items-center gap-4">
                  <div className="grid place-items-center rounded-3xl bg-[#FF7F50]/20 p-4 text-[#FF7F50]">
                    <UserCircle2 size={28} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-[#C2410C] font-black">Profile</p>
                    <h2 className="text-3xl font-black">{profile.name}</h2>
                    <p className="text-sm text-slate-300 mt-1">{profile.role} · {profile.location}</p>
                  </div>
                </div>
                <div className="mt-6 grid gap-3">
                  {[
                    { label: 'Saved Experiences', value: profile.savedCount },
                    { label: 'Recent Trips', value: profile.recentTrips },
                    { label: 'Active Alerts', value: profile.activeAlerts },
                  ].map((item) => (
                    <div key={item.label} className="rounded-3xl bg-white/10 p-4">
                      <p className="text-4xl font-black">{item.value}</p>
                      <p className="text-xs uppercase tracking-[0.35em] text-slate-300">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex-1 grid gap-4">
                <GlassCard className="p-6 bg-white/90 border-slate-200">
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.35em] text-slate-500 font-bold">Activity Summary</p>
                      <h3 className="text-2xl font-black">Current pulse</h3>
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#00FBFF]/10 px-3 py-2 text-xs font-bold text-[#0284c7] uppercase tracking-[0.35em]">
                      <Sparkles size={14} /> Trending
                    </span>
                  </div>
                  <div className="grid gap-3">
                    <div className="rounded-3xl bg-slate-50 p-4 border border-slate-200">
                      <p className="text-sm font-bold text-slate-900">13 new venue notifications</p>
                      <p className="text-xs text-slate-500">Personalized alerts from your favorite categories.</p>
                    </div>
                    <div className="rounded-3xl bg-slate-50 p-4 border border-slate-200">
                      <p className="text-sm font-bold text-slate-900">2 unread messages</p>
                      <p className="text-xs text-slate-500">From your preferred partners and local guides.</p>
                    </div>
                  </div>
                </GlassCard>

                <GlassCard className="p-6 bg-white/90 border-slate-200">
                  <div className="flex items-center gap-3 mb-4">
                    <MapPin className="text-[#FF7F50]" size={18} />
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-500 font-bold">My Preferences</p>
                  </div>
                  <div className="grid gap-3 text-sm text-slate-600">
                    <p><span className="font-black text-slate-900">Preferred stay:</span> beachfront luxury</p>
                    <p><span className="font-black text-slate-900">Favorite vibe:</span> sunset parties</p>
                    <p><span className="font-black text-slate-900">Top interest:</span> water sports & wellness</p>
                  </div>
                </GlassCard>
              </div>
            </div>
          </GlassCard>

          <div className="grid gap-6">
            <GlassCard className="p-6 bg-white/90 border-slate-200">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-500 font-bold">Saved Spots</p>
                  <h3 className="text-2xl font-black">Favorites</h3>
                </div>
                <span className="rounded-full bg-[#FF7F50]/10 px-3 py-2 text-xs font-bold uppercase tracking-[0.35em] text-[#C2410C]">Matching your taste</span>
              </div>

              <div className="grid gap-4">
                {favorites.map((venue) => (
                  <div key={venue.id} className="grid gap-3 rounded-[2rem] overflow-hidden border border-slate-200 bg-slate-50 md:grid-cols-[0.95fr_1.3fr]">
                    <div className="relative h-28 w-full overflow-hidden">
                      <img src={venue.image} alt={venue.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-4">
                      <p className="text-xs uppercase tracking-[0.35em] text-slate-500 font-bold mb-1">{venue.subCategory || venue.category}</p>
                      <h4 className="font-black text-lg text-slate-900 leading-tight">{venue.name}</h4>
                      <p className="mt-2 text-xs text-slate-600 line-clamp-2">{venue.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="p-6 bg-[#111827] text-white border-white/10">
              <div className="flex items-center gap-4 mb-4">
                <Clock4 size={22} className="text-[#00FBFF]" />
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-300 font-black">Quick Actions</p>
                  <h3 className="text-2xl font-black">Plan your day</h3>
                </div>
              </div>
              <div className="grid gap-3">
                {['Book a table', 'Reserve a beach spot', 'Request a guide'].map((label) => (
                  <button key={label} className="w-full rounded-3xl bg-white/10 px-4 py-4 text-left text-sm font-bold uppercase tracking-[0.35em] transition hover:bg-white/20">
                    {label}
                  </button>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>

        <div className="mt-8 grid gap-6">
          <GlassCard className="p-6 bg-white/90 border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500 font-bold">Recent views</p>
                <h3 className="text-2xl font-black">What you explored last</h3>
              </div>
              <button className="rounded-full bg-[#FF7F50] px-4 py-2 text-xs font-black uppercase tracking-[0.35em] text-white">View all</button>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {recentViews.map((venue) => (
                <div key={venue.id} className="flex items-center gap-4 rounded-[2rem] bg-slate-50 p-4 border border-slate-200">
                  <div className="relative h-20 w-20 overflow-hidden rounded-3xl">
                    <img src={venue.image} alt={venue.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-500 font-bold">{venue.subCategory || venue.category}</p>
                    <h4 className="font-black text-lg text-slate-900 leading-tight">{venue.name}</h4>
                    <p className="mt-1 text-xs text-slate-600 line-clamp-2">{venue.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
