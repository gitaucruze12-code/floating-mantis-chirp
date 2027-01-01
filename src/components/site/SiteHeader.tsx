import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import CurrencyPicker from '@/components/site/CurrencyPicker';
import LanguagePicker from '@/components/site/LanguagePicker';
import AccountMenu from '@/components/site/AccountMenu';
import BrandLogo from '@/components/BrandLogo';

const SiteHeader = ({ children }: { children?: React.ReactNode }) => (
  <header className="relative z-40 border-b-2 border-gold bg-page text-navy">
    <div className="mx-auto flex min-h-20 max-w-[1200px] flex-wrap items-center gap-x-6 px-4 py-2 sm:flex-nowrap sm:px-6 lg:min-h-32 lg:pb-12">
      <Link to="/home" aria-label="Adventra home"><BrandLogo /></Link>
      {/* A second row on phones, where everything will not fit on one. */}
      <div className="order-last flex w-full items-center justify-end gap-3 sm:order-none sm:ml-auto sm:w-auto">
        <CurrencyPicker />
        <LanguagePicker />
      </div>
      <div className="ml-auto flex items-center gap-2 sm:ml-0">
        {children}
        <Link to="/dashboard" aria-label="Saved places" className="grid h-11 w-11 place-items-center rounded-full hover:bg-panel"><Heart size={21} /></Link>
        <AccountMenu>{null}</AccountMenu>
      </div>
    </div>
  </header>
);

export default SiteHeader;
