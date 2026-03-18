"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Sparkles, Send, X, User, Bot } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'rafiki';
  timestamp: Date;
}

const RafikiAI = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Jambo! I'm Rafiki, your Karibu Watamu concierge. Looking for the best sunset spot, a kite lesson, or maybe the freshest gelato in town?",
      sender: 'rafiki',
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate Rafiki's response
    setTimeout(() => {
      let responseText = "That's a great question! For that, I'd highly recommend checking out our 'Blue' section for water activities or 'Vibe' for the best evening spots.";
      
      const lowerInput = input.toLowerCase();
      if (lowerInput.includes('sunset')) {
        responseText = "For the ultimate sunset, Lichthaus is unbeatable. Make sure to book a hammock in advance—it's the best seat in Watamu!";
      } else if (lowerInput.includes('food') || lowerInput.includes('eat')) {
        responseText = "You must try Non Solo Gelato for dessert, and for a unique dinner, The Crab Shack in the mangroves is a magical experience.";
      } else if (lowerInput.includes('kite') || lowerInput.includes('surf')) {
        responseText = "JC Kite School and Tribe Watersports are the pros here. The Kaskazi wind is perfect right now!";
      }

      const rafikiMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: 'rafiki',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, rafikiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="fixed bottom-28 right-6 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="glass w-[320px] md:w-[380px] mb-4 rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl border-white/30"
          >
            {/* Header */}
            <div className="p-6 bg-gradient-to-r from-[#00FBFF]/20 to-[#FF7F50]/20 border-b border-white/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center">
                  <Sparkles size={20} className="text-[#00FBFF]" />
                </div>
                <div>
                  <h3 className="font-black text-sm tracking-tight">Rafiki Concierge</h3>
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-[10px] font-bold text-gray-500 uppercase">Online Now</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/20 rounded-full transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="h-[350px] overflow-y-auto p-6 space-y-4 scroll-smooth"
            >
              {messages.map((msg) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] p-4 rounded-[1.5rem] text-sm leading-relaxed ${
                    msg.sender === 'user' 
                      ? 'bg-black text-white rounded-tr-none' 
                      : 'bg-white/60 text-gray-800 rounded-tl-none border border-white/40'
                  }`}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/40 p-4 rounded-[1.5rem] rounded-tl-none flex gap-1">
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-6 pt-0">
              <div className="relative">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask Rafiki anything..."
                  className="w-full bg-white/50 border border-white/40 rounded-full py-4 px-6 pr-14 text-sm focus:outline-none focus:border-[#00FBFF] transition-all placeholder:text-gray-400"
                />
                <button 
                  onClick={handleSend}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="glass p-5 rounded-full shadow-2xl border-white/40 relative group"
      >
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF7F50] rounded-full border-2 border-[#EAE7E2] z-10" />
        <MessageCircle size={28} className="text-gray-800 group-hover:text-[#00FBFF] transition-colors" />
      </motion.button>
    </div>
  );
};

export default RafikiAI;