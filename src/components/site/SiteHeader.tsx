import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';

const SiteHeader = ({ children }: { children?: React.ReactNode }) => (
  <header className="relative z-40 border-b border-[#E4DCCB] bg-page text-navy">
    <div className="mx-auto flex h-20 max-w-[1200px] items-center gap-6 px-4 sm:px-6">
      <Link to="/home" aria-label="Adventra home"><BrandLogo /></Link>
      <div className="ml-auto flex items-center gap-2">
        {children}
        <Link to="/dashboard" aria-label="Saved places" className="grid h-11 w-11 place-items-center rounded-full hover:bg-panel"><Heart size={21} /></Link>
        <Link to="/auth" className="inline-flex min-h-11 shrink-0 items-center rounded-full bg-navy px-5 text-sm font-semibold text-white hover:bg-[#0B5269]">
          Sign in
        </Link>
      </div>
    </div>
  </header>
);

export default SiteHeader;
