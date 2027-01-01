import React from 'react';
import { currencies, currency, setCurrency } from '@/lib/money';

const CurrencyPicker = () => (
  <select aria-label="Currency" value={currency} onChange={(event) => setCurrency(event.target.value)} className="h-11 w-[5.75rem] shrink-0 bg-transparent text-sm font-bold">
    {currencies.map(([code, name]) => <option key={code} value={code} className="bg-white text-black">{name}</option>)}
  </select>
);

export default CurrencyPicker;
