import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#020617] text-white/70 border-t border-white/10 py-10">
      <div className="container mx-auto px-6 grid gap-10 md:grid-cols-3">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.4em] text-white/40">Karibu Watamu</p>
          <p className="text-sm leading-7 text-white/80 max-w-md">
            The premium coastal directory with trusted listings, guest experiences, and partner access for Watamu hospitality and services.
          </p>
        </div>

        <div className="grid gap-3">
          <p className="text-sm uppercase tracking-[0.35em] text-white/40">Quick Links</p>
          <Link to="/terms" className="text-sm text-white/80 hover:text-white">Terms & Conditions</Link>
          <Link to="/privacy" className="text-sm text-white/80 hover:text-white">Privacy Policy</Link>
          <Link to="/auth" className="text-sm text-white/80 hover:text-white">Partner Sign In</Link>
        </div>

        <div className="grid gap-3">
          <p className="text-sm uppercase tracking-[0.35em] text-white/40">Follow</p>
          <div className="flex items-center gap-4">
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="text-white/80 hover:text-white">
              <Instagram size={20} />
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer" className="text-white/80 hover:text-white">
              <Facebook size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-white/80 hover:text-white">
              <Twitter size={20} />
            </a>
            <a href="https://www.youtube.com" target="_blank" rel="noreferrer" className="text-white/80 hover:text-white">
              <Youtube size={20} />
            </a>
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/40">
        © 2026 Karibu Watamu. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
