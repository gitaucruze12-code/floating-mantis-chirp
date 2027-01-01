import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Taken } from '@/services/bookings';
import { locale } from '@/i18n';

export const isoDay = (date: Date) => date.toLocaleDateString('en-CA');
export const isTaken = (day: string, taken: Taken[]) => taken.some((item) => day >= item.start_date && day < item.end_date);

interface CalendarProps {
  taken: Taken[];
  from: string;
  to: string;
  onPick: (from: string, to: string) => void;
}

// One month. The first tap chooses the arrival day, the second the leaving day.
const Calendar = ({ taken, from, to, onPick }: CalendarProps) => {
  const today = isoDay(new Date());
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const year = month.getFullYear();
  const index = month.getMonth();
  const blanks = (month.getDay() + 6) % 7; // weeks start on Monday
  const days = Array.from({ length: new Date(year, index + 1, 0).getDate() }, (_, at) => isoDay(new Date(year, index, at + 1)));
  const free = (start: string, end: string) => !taken.some((item) => start < item.end_date && item.start_date < end);

  const pick = (day: string) => {
    if (from && !to && day > from && free(from, day)) onPick(from, day);
    else if (!isTaken(day, taken)) onPick(day, '');
  };

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <button type="button" aria-label="Previous month" disabled={isoDay(month) <= today} onClick={() => setMonth(new Date(year, index - 1, 1))} className="grid h-11 w-11 place-items-center rounded-full disabled:opacity-30"><ChevronLeft size={20} /></button>
        <p className="font-bold capitalize">{month.toLocaleDateString(locale(), { month: 'long', year: 'numeric' })}</p>
        <button type="button" aria-label="Next month" onClick={() => setMonth(new Date(year, index + 1, 1))} className="grid h-11 w-11 place-items-center rounded-full"><ChevronRight size={20} /></button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-sm">
        {Array.from({ length: 7 }, (_, at) => <span key={at} className="font-semibold opacity-60">{new Date(2024, 0, at + 1).toLocaleDateString(locale(), { weekday: 'narrow' })}</span>)}
        {Array.from({ length: blanks }, (_, at) => <span key={`blank ${at}`} />)}
        {days.map((day) => {
          const booked = isTaken(day, taken);
          const chosen = day === from || day === to || (from && to && day > from && day < to);
          const canLeave = Boolean(from && !to && day > from && free(from, day));
          const end = day === from || day === to;
          const label = day === from ? 'Check in' : day === to ? 'Check out' : '';
          return (
            <button key={day} type="button" disabled={day < today || (booked && !canLeave)} aria-pressed={Boolean(chosen)} aria-label={`${day}${booked ? ', booked' : ''}${label ? `, ${label.toLowerCase()}` : ''}`} onClick={() => pick(day)}
              className={`flex min-h-[3.25rem] flex-col items-center rounded-lg disabled:cursor-default ${day < today ? 'opacity-30' : ''}`}>
              <span className={`grid h-9 w-9 place-items-center rounded-full ${end ? 'bg-navy font-bold text-white' : chosen ? 'bg-sand font-bold text-navy' : booked ? 'bg-[#E9B8AE] line-through' : 'bg-ivory text-navy'}`}>{Number(day.slice(8))}</span>
              {label && <span className="mt-0.5 whitespace-nowrap text-[10px] font-bold leading-tight text-navy">{label}</span>}
            </button>
          );
        })}
      </div>
      <p className="mt-2 flex items-center gap-2 text-sm"><span className="h-3 w-3 rounded-full bg-[#E9B8AE]" />Booked</p>
    </div>
  );
};

export default Calendar;
