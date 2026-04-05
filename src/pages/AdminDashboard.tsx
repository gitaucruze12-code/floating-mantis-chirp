"use client";

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, ShieldCheck, Activity, ListChecks, Eye, Instagram, Facebook, Twitter } from 'lucide-react';
import GlassCard from '@/components/GlassCard';
import Footer from '@/components/Footer';
import { venues, blogPosts, pulseEvents } from '@/data/watamuData';

type Client = {
  id: string;
  businessName: string;
  category: string;
  manager: string;
  contact: string;
  email: string;
  social: string;
  services: string;
  products: string;
  imageUrl: string;
};

const emptyClient: Client = {
  id: '',
  businessName: '',
  category: '',
  manager: '',
  contact: '',
  email: '',
  social: '',
  services: '',
  products: '',
  imageUrl: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=800',
};

const AdminDashboard = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [newClient, setNewClient] = useState<Client>({ ...emptyClient });
  const [formMessage, setFormMessage] = useState('');

  const totalVenues = venues.length;
  const verifiedVenues = venues.filter((venue) => venue.status === 'Verified').length;
  const openVenues = venues.filter((venue) => venue.isOpen).length;
  const hiddenGems = venues.filter((venue) => venue.isHiddenGem).length;
  const categories = Array.from(new Set(venues.map((venue) => venue.category))).length;
  const recentListings = venues.slice(0, 4);

  const handleClientChange = (field: keyof Client, value: string) => {
    setNewClient((current) => ({ ...current, [field]: value }));
  };

  const addClient = () => {
    if (!newClient.businessName || !newClient.manager || !newClient.contact) {
      setFormMessage('Business name, manager, and contact are required.');
      return;
    }

    setClients((current) => [
      { ...newClient, id: `${Date.now()}` },
      ...current,
    ]);
    setNewClient({ ...emptyClient });
    setFormMessage('New client added successfully.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fdf2f8] via-[#fef3c7] to-[#ecfdf5] text-slate-900 pb-24">
      <div className="container mx-auto px-6 pt-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-10">
          <div>
            <Link to="/auth" className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.35em] text-slate-600 hover:text-slate-900 transition">
              <ArrowLeft size={16} /> Back to Partner Sign In
            </Link>
            <h1 className="text-5xl md:text-6xl font-black tracking-tighter mt-6">Admin Dashboard</h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-600">Manage featured listings, review site activity, and track key performance indicators for Karibu Watamu.</p>
          </div>

          <Link
            to="/"
            className="glass inline-flex items-center justify-center rounded-full px-5 py-4 text-sm font-black uppercase tracking-[0.35em] text-[#FF7F50] hover:bg-[#FF7F50]/10 transition"
          >
            View Public Site
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[
            { label: 'Total Listings', value: totalVenues, icon: ListChecks, accent: 'from-[#00FBFF] to-[#3b82f6]' },
            { label: 'Verified', value: verifiedVenues, icon: ShieldCheck, accent: 'from-[#34d399] to-[#10b981]' },
            { label: 'Open Now', value: openVenues, icon: Activity, accent: 'from-[#fb7185] to-[#f97316]' },
          ].map((stat) => (
            <GlassCard key={stat.label} className="p-6 h-full bg-white/70 border-slate-200">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-500 font-bold mb-2">{stat.label}</p>
                  <p className="text-4xl font-black tracking-tight text-slate-900">{stat.value}</p>
                </div>
                <div className={`w-16 h-16 rounded-3xl bg-gradient-to-br ${stat.accent} flex items-center justify-center text-white shadow-lg`}>
                  <stat.icon size={24} />
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          <GlassCard className="p-6 bg-gradient-to-br from-[#00fbff]/10 via-[#dbeafe]/40 to-[#7c3aed]/10 border-white/10">
            <div className="mb-6">
              <p className="text-xs uppercase tracking-[0.35em] text-slate-500 font-bold mb-2">Add New Business</p>
              <h2 className="text-3xl font-black text-slate-900">Register a New Client</h2>
            </div>
            <div className="grid gap-4">
              <input
                value={newClient.businessName}
                onChange={(event) => handleClientChange('businessName', event.target.value)}
                placeholder="Business name"
                className="w-full rounded-2xl border border-white/10 bg-white/90 px-4 py-3 text-slate-900 outline-none focus:border-[#FF7F50]"
              />
              <input
                value={newClient.category}
                onChange={(event) => handleClientChange('category', event.target.value)}
                placeholder="Category"
                className="w-full rounded-2xl border border-white/10 bg-white/90 px-4 py-3 text-slate-900 outline-none focus:border-[#00FBFF]"
              />
              <input
                value={newClient.manager}
                onChange={(event) => handleClientChange('manager', event.target.value)}
                placeholder="Manager name"
                className="w-full rounded-2xl border border-white/10 bg-white/90 px-4 py-3 text-slate-900 outline-none focus:border-[#34d399]"
              />
              <input
                value={newClient.contact}
                onChange={(event) => handleClientChange('contact', event.target.value)}
                placeholder="Phone / WhatsApp"
                className="w-full rounded-2xl border border-white/10 bg-white/90 px-4 py-3 text-slate-900 outline-none focus:border-[#fb7185]"
              />
              <input
                value={newClient.email}
                onChange={(event) => handleClientChange('email', event.target.value)}
                placeholder="Email address"
                className="w-full rounded-2xl border border-white/10 bg-white/90 px-4 py-3 text-slate-900 outline-none focus:border-[#7c3aed]"
              />
              <input
                value={newClient.social}
                onChange={(event) => handleClientChange('social', event.target.value)}
                placeholder="Social media handle"
                className="w-full rounded-2xl border border-white/10 bg-white/90 px-4 py-3 text-slate-900 outline-none focus:border-[#22c55e]"
              />
              <textarea
                value={newClient.services}
                onChange={(event) => handleClientChange('services', event.target.value)}
                placeholder="Services offered"
                rows={3}
                className="w-full rounded-2xl border border-white/10 bg-white/90 px-4 py-3 text-slate-900 outline-none focus:border-[#f97316] resize-none"
              />
              <textarea
                value={newClient.products}
                onChange={(event) => handleClientChange('products', event.target.value)}
                placeholder="Products exchanged"
                rows={3}
                className="w-full rounded-2xl border border-white/10 bg-white/90 px-4 py-3 text-slate-900 outline-none focus:border-[#ec4899] resize-none"
              />
              <input
                value={newClient.imageUrl}
                onChange={(event) => handleClientChange('imageUrl', event.target.value)}
                placeholder="Image URL"
                className="w-full rounded-2xl border border-white/10 bg-white/90 px-4 py-3 text-slate-900 outline-none focus:border-[#0ea5e9]"
              />
              <button
                onClick={addClient}
                className="w-full rounded-3xl bg-[#FF7F50] px-5 py-4 text-sm font-black uppercase tracking-[0.35em] text-white hover:bg-[#ff8f66] transition"
              >
                Add Client
              </button>
              {formMessage && <p className="text-sm text-slate-700">{formMessage}</p>}
            </div>
          </GlassCard>

          <GlassCard className="p-6 bg-white/90 border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500 font-bold">New Clients</p>
                <h2 className="text-3xl font-black tracking-tight text-slate-900">{clients.length}</h2>
              </div>
              <div className="rounded-full bg-[#FF7F50]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.35em] text-[#FF7F50]">Recent</div>
            </div>
            <div className="space-y-4">
              {clients.length === 0 ? (
                <p className="text-sm text-slate-600">No clients added yet. Add a client to see them here.</p>
              ) : (
                clients.slice(0, 4).map((client) => (
                  <div key={client.id} className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-4">
                    <p className="text-sm uppercase tracking-[0.35em] text-slate-500 font-bold">{client.category || 'Partner'}</p>
                    <h3 className="mt-1 text-lg font-black text-slate-900">{client.businessName}</h3>
                    <p className="mt-2 text-sm text-slate-600">Manager: {client.manager}</p>
                    <p className="mt-1 text-sm text-slate-600">Contact: {client.contact}</p>
                  </div>
                ))
              )}
            </div>
          </GlassCard>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          <GlassCard className="p-6 bg-[#FF7F50]/10 border-[#FF7F50]/20">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-3xl bg-white/90 flex items-center justify-center text-[#FF7F50] shadow-sm">
                <Sparkles size={24} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500 font-bold mb-2">Hidden Gems</p>
                <p className="text-3xl font-black">{hiddenGems}</p>
                <p className="mt-3 text-sm text-slate-600">Listings marked as premium hidden treasures.</p>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6 bg-white/80 border-slate-200">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-500 font-bold mb-4">Active Categories</p>
            <p className="text-3xl font-black">{categories}</p>
            <p className="mt-3 text-sm text-slate-600">Unique category types currently published on the site.</p>
          </GlassCard>

          <GlassCard className="p-6 bg-white/80 border-slate-200">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-500 font-bold mb-4">Live Posts</p>
            <p className="text-3xl font-black">{blogPosts.length + pulseEvents.length}</p>
            <p className="mt-3 text-sm text-slate-600">Blog and pulse event assets ready for visitors.</p>
          </GlassCard>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-6">
          <GlassCard className="p-6 bg-white/90 border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500 font-bold">Recent Listings</p>
                <h2 className="text-3xl font-black tracking-tight text-slate-900">Top Listings</h2>
              </div>
              <span className="text-[10px] uppercase tracking-[0.45em] font-bold text-slate-500">Updated Today</span>
            </div>

            <div className="grid gap-4">
              {recentListings.map((venue) => (
                <div key={venue.id} className="grid grid-cols-3 gap-4 items-center bg-slate-50 rounded-[2rem] overflow-hidden border border-slate-200">
                  <div className="relative h-28 w-full overflow-hidden">
                    <img
                      src={venue.image}
                      alt={venue.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="col-span-2 p-4">
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-500 font-semibold mb-1">{venue.subCategory || venue.category}</p>
                    <h3 className="font-black text-lg text-slate-900 leading-tight">{venue.name}</h3>
                    <p className="mt-2 text-xs text-slate-600 line-clamp-2">{venue.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-6 bg-white/90 border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500 font-bold">Live Activity</p>
                <h2 className="text-3xl font-black tracking-tight text-slate-900">What’s Trending</h2>
              </div>
              <div className="rounded-full bg-slate-100 px-3 py-2 text-xs font-bold uppercase tracking-[0.35em] text-slate-600">Real-time</div>
            </div>

            <div className="space-y-4">
              <div className="rounded-[2rem] bg-slate-50 p-4 border border-slate-200">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500 font-bold mb-2">Pulse Event</p>
                <p className="font-black text-xl">{pulseEvents[0]?.title || 'No events yet'}</p>
                <p className="mt-2 text-sm text-slate-600">{pulseEvents[0]?.description}</p>
              </div>
              <div className="rounded-[2rem] bg-slate-50 p-4 border border-slate-200">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500 font-bold mb-2">Verified Listings</p>
                <p className="font-black text-xl">{verifiedVenues}</p>
                <p className="mt-2 text-sm text-slate-600">Verified and curated for high-end travelers.</p>
              </div>
              <div className="rounded-[2rem] bg-slate-50 p-4 border border-slate-200">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500 font-bold mb-2">Feature Preview</p>
                <p className="font-black text-xl">Hidden Gems</p>
                <p className="mt-2 text-sm text-slate-600">{hiddenGems} listings currently tagged as hidden gems.</p>
              </div>
            </div>
          </GlassCard>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <GlassCard className="p-6 bg-gradient-to-br from-[#00FBFF]/10 via-white to-[#FF7F50]/10 border-slate-200">
            <div className="flex items-center gap-4 mb-4">
              <Eye size={28} className="text-[#FF7F50]" />
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500 font-bold">Visitor Insights</p>
                <h3 className="text-2xl font-black text-slate-900">Performance Snapshot</h3>
              </div>
            </div>
            <p className="text-sm text-slate-600">Monitor the latest listing impressions, bookings, and platform highlights.</p>
          </GlassCard>

          <GlassCard className="p-6 bg-white/90 border-slate-200">
            <div className="mb-4">
              <p className="text-xs uppercase tracking-[0.35em] text-slate-500 font-bold">Publishing Actions</p>
              <h3 className="text-2xl font-black text-slate-900">Fast Management</h3>
            </div>
            <div className="grid gap-3">
              <button className="w-full rounded-3xl bg-[#FF7F50] px-5 py-4 text-sm font-black uppercase tracking-[0.35em] text-white transition hover:bg-[#ff8f66]">Approve New Listing</button>
              <button className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-5 py-4 text-sm font-black uppercase tracking-[0.35em] text-slate-900">Publish Event</button>
              <button className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-5 py-4 text-sm font-black uppercase tracking-[0.35em] text-slate-900">Refresh Feed</button>
            </div>
          </GlassCard>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AdminDashboard;
