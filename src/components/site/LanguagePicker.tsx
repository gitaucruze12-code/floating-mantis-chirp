import React from 'react';
import { Globe } from 'lucide-react';
import { language, languages, setLanguage } from '@/i18n';

const LanguagePicker = ({ className = '' }: { className?: string }) => (
  <label className={`flex h-11 shrink-0 items-center gap-1 ${className}`}>
    <Globe size={18} aria-hidden="true" />
    <select aria-label="Language" value={language} onChange={(event) => setLanguage(event.target.value)} className="h-11 w-[6.5rem] bg-transparent text-sm font-bold">
      {languages.map(([code, name]) => <option key={code} value={code} className="bg-white text-black">{name}</option>)}
    </select>
  </label>
);

export default LanguagePicker;
