"use client";

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, User, ArrowRight } from 'lucide-react';
import { blogPosts } from '@/data/watamuData';
import GlassCard from '@/components/GlassCard';
import BottomNav from '@/components/BottomNav';

const BlogPage = () => {
  const navigate = useNavigate();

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
            Trending
          </h1>
          <p className="text-gray-500 mt-2">The latest stories from the coast.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogPosts.map((post) => (
            <GlassCard key={post.id} className="p-0 overflow-hidden flex flex-col border-white">
              <div className="h-64 relative">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                  {post.author}
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-4 text-[10px] text-gray-400 uppercase font-bold mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar size={12} />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <User size={12} />
                    By {post.author}
                  </div>
                </div>
                <h2 className="text-2xl font-bold mb-4">{post.title}</h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-8">{post.excerpt}</p>
                <button className="text-[#00FBFF] font-black text-xs uppercase tracking-widest flex items-center gap-2">
                  READ FULL STORY <ArrowRight size={14} />
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default BlogPage;