import React, { useState } from 'react';
import SafariBanner from '@/components/site/SafariBanner';
import RequestForm from '@/components/site/RequestForm';
import { currency, money } from '@/lib/money';
import { beachStays, excursions, safariExcludes, safariIncludes, safariPackages, transfers } from '@/data/safariPackages';

const field = 'mt-1 block min-h-12 w-full rounded-xl border border-navy/30 bg-ivory px-4 py-3 text-base font-normal text-navy';
const euro = (amount: number) => money(amount, 'EUR');
// What the admin receives stays in euros, whatever the visitor looks at.
const inEuros = (amount: number) => `€${amount.toLocaleString('en-GB')}`;
const count = (value: string, min: number, max: number) => Math.min(max, Math.max(min, Math.floor(Number(value)) || min));

interface Line { label: string; amount: number | null; each?: number } // null: quoted by hand

const TripPlanner = () => {
  const [packageId, setPackageId] = useState(safariPackages[0].id);
  const [stayIndex, setStayIndex] = useState(0);
  const [date, setDate] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [chosen, setChosen] = useState<string[]>([]);
  const [arrival, setArrival] = useState('none');
  const [departure, setDeparture] = useState('none');
  const [beachId, setBeachId] = useState('none');
  const [nights, setNights] = useState(4);

  const safari = safariPackages.find((item) => item.id === packageId);
  const stay = safari?.stays[stayIndex] ?? safari?.stays[0];
  const beach = beachStays.find((item) => item.id === beachId) ?? beachStays[0];
  const people = adults + children;
  const today = new Date().toLocaleDateString('en-CA');

  const lines: Line[] = [];
  if (safari && stay) {
    lines.push({ label: `${safari.name}: ${adults} × adult`, amount: stay.adult * adults });
    if (children) lines.push({ label: `Safari: ${children} × child`, amount: stay.child === null ? null : stay.child * children });
  }
  for (const item of excursions.filter((excursion) => chosen.includes(excursion.id))) {
    const units = item.per === 'quad' ? Math.ceil(people / 2) : people;
    lines.push({ label: `${item.name}: ${units}`, each: item.price, amount: item.price * units });
  }
  for (const [way, id] of [['Arrival', arrival], ['Departure', departure]]) {
    const ride = transfers.find((item) => item.id === id);
    if (!ride || ride.id === 'none') continue;
    lines.push({ label: `${way} transfer, ${ride.name}`, amount: people > 6 ? null : people > 3 ? ride.group : ride.small });
  }
  if (beach.night) lines.push({ label: `${beach.name}, nights: ${nights}`, each: beach.night, amount: beach.night * nights });

  const total = lines.reduce((sum, line) => sum + (line.amount ?? 0), 0);
  const unpriced = lines.some((line) => line.amount === null);
  const totalText = `${inEuros(total)}${unpriced ? ' plus items to be quoted' : ''}`;

  const summary: Record<string, string> = {
    Date: date || 'Not chosen yet',
    People: `${adults} adult${adults === 1 ? '' : 's'}${children ? `, ${children} child${children === 1 ? '' : 'ren'}` : ''}`,
    ...(safari && stay ? { Safari: `${safari.name}, ${safari.nights} night${safari.nights === 1 ? '' : 's'}`, Lodges: stay.lodges } : {}),
    'Price breakdown': lines.map((line) => `${line.label} = ${line.amount === null ? 'to be quoted' : inEuros(line.amount)}`).join('; '),
    Estimate: totalText,
    ...(currency !== 'EUR' ? { 'Visitor saw the total as': euro(total) } : {}),
  };

  return (
    <div id="planner" className="scroll-mt-6 space-y-8">
      <SafariBanner />

      <section id="safari-builder" className="scroll-mt-6 rounded-2xl bg-panel p-5 text-navy sm:p-10">

        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-8">
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="font-semibold">Start date<input type="date" min={today} value={date} onChange={(event) => setDate(event.target.value)} className={field} /></label>
              <label className="font-semibold">Adults<input type="number" min={1} max={30} value={adults} onChange={(event) => setAdults(count(event.target.value, 1, 30))} className={field} /></label>
              <label className="font-semibold">Children<input type="number" min={0} max={20} value={children} onChange={(event) => setChildren(count(event.target.value, 0, 20))} className={field} /></label>
              {children > 0 && <p className="text-sm sm:col-span-3">Child safari rates are for ages 7 to 10. We confirm other ages in your quote.</p>}
            </div>

            <fieldset className="space-y-3">
              <legend className="font-display mb-3 text-2xl">Safari</legend>
              {[...safariPackages, null].map((item) => (
                <label key={item?.id ?? 'none'} className={`flex cursor-pointer gap-3 rounded-xl border-2 bg-ivory p-4 ${(item?.id ?? '') === packageId ? 'border-navy' : 'border-transparent'}`}>
                  <input type="radio" name="safari-package" checked={(item?.id ?? '') === packageId} onChange={() => { setPackageId(item?.id ?? ''); setStayIndex(0); }} className="mt-1 h-5 w-5 shrink-0 accent-[#06222C]" />
                  {item ? (
                    <span className="flex-1">
                      <span className="block font-bold">{item.name}</span>
                      <span className="block text-sm">{item.nights + 1} days, {item.nights} night{item.nights === 1 ? '' : 's'}. {item.vehicle} from {item.from}. From {euro(Math.min(...item.stays.map((option) => option.adult)))} per adult.</span>
                    </span>
                  ) : <span className="font-bold">No safari, only extras</span>}
                </label>
              ))}
            </fieldset>

            {safari && stay && (
              <div className="space-y-4">
                <label className="block font-semibold">Lodge or camp
                  <select value={stayIndex} onChange={(event) => setStayIndex(Number(event.target.value))} className={field}>
                    {safari.stays.map((option, index) => <option key={option.lodges} value={index}>{option.lodges} ({euro(option.adult)} per adult)</option>)}
                  </select>
                </label>
                <ol className="list-decimal space-y-1 pl-5">{safari.days.map((day) => <li key={day}>{day}</li>)}</ol>
                <p><strong>Included:</strong> {safariIncludes.join(', ')}.</p>
                {safari.extra && <p>{safari.extra}</p>}
                <p className="text-sm">{safariExcludes} Lodges depend on availability, and we may offer a similar one.</p>
                {safari.groupPriced && people < 4 && <p className="font-semibold">Private rates are based on four travellers. For a smaller group the price per person is usually higher, and your quote will confirm it.</p>}
              </div>
            )}

            <fieldset>
              <legend className="font-display mb-3 text-2xl">Excursions</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {excursions.map((item) => (
                  <label key={item.id} className="flex cursor-pointer gap-3 rounded-xl bg-ivory p-4">
                    <input type="checkbox" checked={chosen.includes(item.id)} onChange={(event) => setChosen((list) => event.target.checked ? [...list, item.id] : list.filter((id) => id !== item.id))} className="mt-1 h-5 w-5 shrink-0 accent-[#06222C]" />
                    <span><span className="block font-bold">{item.name}</span><span className="block text-sm">{item.note}. {euro(item.price)} per {item.per}.</span></span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="font-semibold">Pick me up at
                <select value={arrival} onChange={(event) => setArrival(event.target.value)} className={field}>{transfers.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
              </label>
              <label className="font-semibold">Drop me off at
                <select value={departure} onChange={(event) => setDeparture(event.target.value)} className={field}>{transfers.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
              </label>
              <label className="font-semibold">Beach stay in Watamu
                <select value={beachId} onChange={(event) => setBeachId(event.target.value)} className={field}>{beachStays.map((item) => <option key={item.id} value={item.id}>{item.night ? `${item.name} (from ${euro(item.night)} a night)` : item.name}</option>)}</select>
              </label>
              {beach.night > 0 && <label className="font-semibold">Nights<input type="number" min={1} max={60} value={nights} onChange={(event) => setNights(count(event.target.value, 1, 60))} className={field} /></label>}
            </div>
          </div>

          <aside className="h-max rounded-2xl bg-navy p-6 text-white lg:sticky lg:top-6" aria-live="polite">
            <h3 className="font-display text-2xl">Your estimate</h3>
            {lines.length === 0 ? <p className="mt-3">Nothing chosen yet.</p> : (
              <ul className="mt-4 space-y-3">
                {lines.map((line) => <li key={line.label} className="flex justify-between gap-4"><span>{line.label}{line.each ? ` × ${euro(line.each)}` : ''}</span><strong className="whitespace-nowrap">{line.amount === null ? 'To quote' : euro(line.amount)}</strong></li>)}
              </ul>
            )}
            <p className="mt-5 flex items-baseline justify-between gap-4 border-t border-white/30 pt-4"><span>Total</span><strong className="text-3xl text-gold">{euro(total)}</strong></p>
            {unpriced && <p className="mt-1 text-sm">Plus the items marked “To quote”.</p>}
            {currency !== 'EUR' && <p className="mt-2 text-sm">Converted at an approximate rate. We quote in euros. {currency !== 'KES' && <a href="https://www.exchangerate-api.com" target="_blank" rel="noreferrer" className="underline">Rates by Exchange Rate API</a>}</p>}
            <p className="mt-3 text-sm text-white/90">An estimate, not a booking. Rates change with season, park fees and availability, and we confirm the price before you pay.</p>
            {lines.length > 0 && <a href="#enquire" className="mt-5 flex min-h-12 items-center justify-center rounded-full bg-gold font-bold text-ink">Request this quote</a>}
          </aside>
        </div>
      </section>

      <RequestForm title="Send me this quote" text="We’ll check lodges and dates, then reply with a confirmed price." types={['safari-quote']} extra={summary} />
    </div>
  );
};

export default TripPlanner;
