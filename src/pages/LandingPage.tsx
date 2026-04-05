import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Sparkles, UserPlus } from 'lucide-react';
import Footer from '@/components/Footer';

const LandingPage = () => {
  return (
    <div className="relative min-h-screen text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1511296265585-2df3d0d3e920?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-black/35 backdrop-blur-sm" />
      <div className="relative container mx-auto px-6 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.32em] text-[#A0F7FF] shadow-md shadow-[#00ffff33]">
              <Sparkles size={16} /> premium coastal discovery
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                Karibu Watamu
                <span className="block text-[#FF7F50] mt-2">Explore the best of the Kenyan coast.</span>
              </h1>
              <p className="max-w-xl text-sm sm:text-base text-slate-300 leading-7">
                A polished landing experience for your travelers, partners, and members. Browse curated venues, discover hidden gems, and sign in to manage listings or unlock special access.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Link
                to="/auth"
                className="inline-flex items-center justify-center rounded-full bg-[#FF7F50] px-8 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white shadow-[0_20px_60px_rgba(255,127,80,0.25)] hover:bg-[#ff8c5a] transition"
              >
                <UserPlus size={18} className="mr-2" /> Get Started
              </Link>
              <Link
                to="/explore"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white hover:bg-white/15 transition"
              >
                View the Site <ArrowRight size={18} className="ml-2" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs uppercase text-white/60 tracking-[0.3em] mb-3">Carefully designed</p>
                <p className="font-semibold text-white">Responsive pages that open at the top every time.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs uppercase text-white/60 tracking-[0.3em] mb-3">Built for mobile</p>
                <p className="font-semibold text-white">Compact widget sizes with clean typography and fitted imagery.</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2.5rem] border border-white/10 bg-white/5 p-6 shadow-xl shadow-[#00fbff20] backdrop-blur-xl">
              <div className="text-sm uppercase tracking-[0.35em] text-white/50 mb-3">Your new landing page</div>
              <h2 className="text-2xl sm:text-3xl font-black text-white">Beautiful first impression.</h2>
              <p className="mt-4 text-sm text-slate-300 leading-7">
                Simple entry flow, fast calls to action, and clear options for guests or returning partners.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#00fbff]/10 to-[#00647b]/10 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-[#A0F7FF] mb-2">Quick access</p>
                <p className="font-bold text-white">Get started fast and move into the partner portal with one click.</p>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#ff7f50]/10 to-[#7b2c00]/10 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-[#FFB37D] mb-2">View live</p>
                <p className="font-bold text-white">Explore the main site experience before signing in.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default LandingPage;
