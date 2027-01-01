import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Youtube } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import { siteConfig } from '@/config/site';

const Footer = () => {
  return (
    <footer className="bg-[#020617] text-white/70 border-t-4 border-gold py-10">
      <div className="container mx-auto px-6 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4 lg:gap-10 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
        <div className="col-span-2 space-y-3 md:col-span-4 lg:col-span-1">
          <BrandLogo className="h-12 lg:h-14" />
          <p className="text-sm leading-7 text-white/80 max-w-md">
            The premium coastal directory with trusted listings, guest experiences, and partner access for Watamu hospitality and services.
          </p>
        </div>

        <div className="grid content-start lg:gap-3">
          <p className="text-sm font-semibold text-white">Explore</p>
          <Link to="/category/accommodation" className="flex min-h-11 items-center text-sm text-white/80 lg:min-h-0 hover:text-white">Property & Stay</Link>
          <Link to="/category/safari" className="flex min-h-11 items-center text-sm text-white/80 lg:min-h-0 hover:text-white">Safari & Blue</Link>
          <Link to="/category/bars" className="flex min-h-11 items-center text-sm text-white/80 lg:min-h-0 hover:text-white">Vibe</Link>
          <Link to="/category/restaurants" className="flex min-h-11 items-center text-sm text-white/80 lg:min-h-0 hover:text-white">Tasty</Link>
          <Link to="/category/shops" className="flex min-h-11 items-center text-sm text-white/80 lg:min-h-0 hover:text-white">Shop Local</Link>
          <Link to="/category/local" className="flex min-h-11 items-center text-sm text-white/80 lg:min-h-0 hover:text-white">Heart & Culture</Link>
        </div>

        <div className="grid content-start lg:gap-3">
          <p className="text-sm font-semibold text-white">About Adventra</p>
          <Link to="/about" className="flex min-h-11 items-center text-sm text-white/80 lg:min-h-0 hover:text-white">About us</Link>
          <Link to="/contact" className="flex min-h-11 items-center text-sm text-white/80 lg:min-h-0 hover:text-white">Contact us</Link>
          <Link to="/blog" className="flex min-h-11 items-center text-sm text-white/80 lg:min-h-0 hover:text-white">Blog</Link>
          <a href={`mailto:${siteConfig.email}`} className="flex min-h-11 items-center break-all text-sm text-white/80 lg:min-h-0 hover:text-white">{siteConfig.email}</a>
          <Link to="/directory" className="flex min-h-11 items-center text-sm text-white/80 lg:min-h-0 hover:text-white">Directory</Link>
          <Link to="/terms" className="flex min-h-11 items-center text-sm text-white/80 lg:min-h-0 hover:text-white">Terms & Conditions</Link>
          <Link to="/photo-credits" className="flex min-h-11 items-center text-sm text-white/80 lg:min-h-0 hover:text-white">Photo credits</Link>
          <Link to="/privacy" className="flex min-h-11 items-center text-sm text-white/80 lg:min-h-0 hover:text-white">Privacy Policy</Link>
          <Link to="/cookies" className="flex min-h-11 items-center text-sm text-white/80 lg:min-h-0 hover:text-white">Cookies</Link>
          <Link to="/security" className="flex min-h-11 items-center text-sm text-white/80 lg:min-h-0 hover:text-white">Security</Link>
        </div>

        <div className="grid content-start lg:gap-3">
          <p className="text-sm font-semibold text-white">For business</p>
          <Link to="/advertise" className="flex min-h-11 items-center text-sm text-white/80 lg:min-h-0 hover:text-white">List your business</Link>
          <Link to="/download" className="flex min-h-11 items-center text-sm text-white/80 lg:min-h-0 hover:text-white">Partner downloads</Link>
        </div>

        <div className="grid content-start lg:gap-3">
          <p className="text-sm font-semibold text-white">Follow</p>
          <div className="-ml-3 flex max-w-24 flex-wrap items-center md:max-w-none lg:ml-0 lg:gap-4">
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-11 w-11 place-items-center lg:h-auto lg:w-auto text-white/80 hover:text-white">
              <Instagram size={20} />
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-11 w-11 place-items-center lg:h-auto lg:w-auto text-white/80 hover:text-white">
              <Facebook size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter" className="grid h-11 w-11 place-items-center lg:h-auto lg:w-auto text-white/80 hover:text-white">
              <Twitter size={20} />
            </a>
            <a href="https://www.youtube.com" target="_blank" rel="noreferrer" aria-label="Youtube" className="grid h-11 w-11 place-items-center lg:h-auto lg:w-auto text-white/80 hover:text-white">
              <Youtube size={20} />
            </a>
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/70">
        © 2026 Adventra. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
