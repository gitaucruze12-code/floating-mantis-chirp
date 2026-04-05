import React from 'react';
import GlassCard from '@/components/GlassCard';
import { Download, FileText, ArrowDownCircle } from 'lucide-react';
import Footer from '@/components/Footer';

const downloads = [
  { title: 'Partner Welcome Pack', description: 'Brand assets, onboarding guide, and support links.', label: 'PDF' },
  { title: 'Watamu Venue Toolkit', description: 'Checklist for listing setup, photography, and promotions.', label: 'Download' },
  { title: 'Guest Experience Playbook', description: 'Standard operating procedures for memorable stays.', label: 'PDF' },
];

const DownloadPage = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <main className="container mx-auto px-4 py-16">
        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr] items-start">
          <div className="glass rounded-[2.5rem] border-white/10 p-10 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-[#A0F7FF]">Downloads</p>
                <h1 className="mt-3 text-4xl font-black tracking-tight">Get the latest partner assets</h1>
              </div>
              <div className="rounded-3xl bg-[#00FBFF]/10 p-4 text-[#00FBFF] shadow-[0_0_20px_rgba(0,255,255,0.2)]">
                <Download size={28} />
              </div>
            </div>
            <p className="mt-6 text-sm text-white/70 leading-relaxed max-w-2xl">
              Download essential resources for your team, property listing, and guest experience planning. Click any item to open the file preview and save it for offline use.
            </p>
          </div>

          <GlassCard className="p-6 bg-[#021118]/95 border-white/10">
            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-3xl bg-[#FF7F50]/10 p-3 text-[#FF7F50]">
                <ArrowDownCircle size={20} />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-white/60">Instant access</p>
                <p className="text-lg font-black">Downloads ready</p>
              </div>
            </div>
            <div className="space-y-4">
              {downloads.map((item) => (
                <GlassCard key={item.title} className="p-4 bg-slate-950/80 border-white/10">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-base font-black">{item.title}</p>
                      <p className="mt-2 text-sm text-white/60">{item.description}</p>
                    </div>
                    <span className="rounded-full bg-white/10 px-3 py-2 text-[10px] uppercase tracking-[0.35em] text-white/80">{item.label}</span>
                  </div>
                </GlassCard>
              ))}
            </div>
          </GlassCard>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DownloadPage;
