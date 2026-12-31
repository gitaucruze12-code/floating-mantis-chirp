import React, { useState } from 'react';
import { inputClass, primaryButton, quietButton } from '@/components/admin/controls';
import DatabaseGate, { type Call, RowsStatus, useRows } from '@/components/admin/DatabaseGate';
import Calendar from '@/components/property/Calendar';
import { propertyListings } from '@/data/propertyData';
import type { Taken } from '@/services/bookings';

interface Booking extends Taken { id: string; property_id: string; note: string | null }

const nextDay = (value: string) => { const date = new Date(`${value}T12:00`); date.setDate(date.getDate() + 1); return date.toLocaleDateString('en-CA'); };
const rentals = propertyListings.filter((item) => item.purpose === 'Rent');

const Board = ({ call }: { call: Call }) => {
  const { rows, problem, setProblem, load, remove } = useRows<Booking>(call, 'bookings', 'select=*&order=start_date.asc&limit=1000');
  const [home, setHome] = useState(rentals[0]?.id ?? '');
  const [dates, setDates] = useState({ from: '', to: '' });
  const [note, setNote] = useState('');
  const mine = (rows ?? []).filter((item) => item.property_id === home);

  const add = async () => {
    setProblem('');
    try {
      await call('/rest/v1/bookings', { method: 'POST', body: { property_id: home, start_date: dates.from, end_date: dates.to || nextDay(dates.from), note: note.trim() || null }, prefer: 'return=representation' });
      setDates({ from: '', to: '' });
      setNote('');
      await load();
    } catch (error) { setProblem((error as Error).message); }
  };

  return (
    <div className="space-y-5">
      <RowsStatus problem={problem} loading={!rows} onRetry={load} />
      <label className="block max-w-sm font-semibold">Home
        <select value={home} onChange={(event) => { setHome(event.target.value); setDates({ from: '', to: '' }); }} className={`${inputClass} mt-1`}>
          {rentals.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
      </label>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl bg-panel p-5">
          <Calendar taken={mine} from={dates.from} to={dates.to} onPick={(from, to) => setDates({ from, to })} />
          <p className="mt-3">Tap one day to block it, or tap a second day to block the whole stay.</p>
          <label className="mt-3 block font-semibold">Note, only your team sees it<input value={note} maxLength={500} onChange={(event) => setNote(event.target.value)} className={`${inputClass} mt-1`} /></label>
          <button type="button" disabled={!dates.from} onClick={add} className={`${primaryButton} mt-3`}>{!dates.from ? 'Tap a day first' : dates.to ? `Block ${dates.from} to ${dates.to}` : `Block ${dates.from}`}</button>
        </div>
        <ul className="divide-y divide-navy/15 self-start border-y border-navy/15">
          {mine.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-3 py-3">
              <span><strong>{item.start_date} → {item.end_date}</strong>{item.note && <span className="block text-[#4F6670]">{item.note}</span>}</span>
              <button type="button" className={quietButton} onClick={() => { if (window.confirm(`Free the dates ${item.start_date} to ${item.end_date}?`)) remove(item.id); }}>Remove</button>
            </li>
          ))}
          {rows && mine.length === 0 && <li className="py-4">No dates are booked for this home.</li>}
        </ul>
      </div>
    </div>
  );
};

const CalendarView = () => (
  <div className="mx-auto max-w-5xl space-y-6 p-4 sm:p-8">
    <h1 className="font-display text-4xl">Calendar</h1>
    <DatabaseGate offline={<p className="rounded-lg bg-sand p-4 text-lg">Connect the database in the Database tab to use the calendar.</p>}>
      {(call) => <Board call={call} />}
    </DatabaseGate>
  </div>
);

export default CalendarView;
