import React, { useEffect, useState } from 'react';
import { CalendarCheck, Check, Phone } from 'lucide-react';
import { toast } from 'sonner';
import Calendar from '@/components/property/Calendar';
import { getContent } from '@/cms/content';
import type { PropertyListing } from '@/data/propertyData';
import { useVisitor } from '@/hooks/useVisitor';
import { type Taken, takenDates } from '@/services/bookings';
import { sendRequest } from '@/services/requests';

const field = 'mt-1 block min-h-11 w-full rounded-xl border border-navy/30 bg-ivory px-3 text-base font-normal text-navy';

// The one place to reach us about a home. Both buttons save a request the admin sees.
const ContactCard = ({ property, path }: { property: PropertyListing; path: string }) => {
  const { visitor } = useVisitor();
  const rent = property.purpose === 'Rent';
  const [taken, setTaken] = useState<Taken[]>([]);
  const [dates, setDates] = useState({ from: '', to: '' });
  const [name, setName] = useState(visitor?.name ?? '');
  const [phone, setPhone] = useState(visitor?.phone ?? '');
  const [guests, setGuests] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');
  const [checked, setChecked] = useState('');
  const contact = getContent().contact;
  const call = contact.phone ?? '';

  useEffect(() => {
    if (rent) takenDates(property.id).then(setTaken).catch(() => setTaken([]));
  }, [property.id, rent]);

  const guestProblem = () => {
    const count = Number(guests);
    if (!Number.isInteger(count) || count < 1) return 'Add the number of guests.';
    return property.guests && count > property.guests ? `This home takes up to ${property.guests} guests.` : '';
  };

  // Tells the visitor what the calendar shows, and asks the owner to confirm.
  const checkAvailability = async () => {
    if (rent && !dates.from) { setError('Tap your arrival day, and your leaving day, on the calendar first.'); return; }
    if (guestProblem()) { setError(guestProblem()); return; }
    if (!name.trim()) { setError('Add your name.'); return; }
    if (phone.replace(/\D/g, '').length < 9) { setError('Check the phone number. It looks too short.'); return; }
    setBusy(true);
    setError('');
    const end = dates.to || dates.from;
    const booked = property.status === 'Booked' || taken.some((item) => (dates.from < item.end_date && item.start_date < end) || (dates.from >= item.start_date && dates.from < item.end_date));
    const shows = booked ? 'Marked as booked' : rent ? 'No booking on those dates' : 'Listed as available';
    try {
      const ref = await sendRequest({
        type: 'availability', name: name.trim(), phone: phone.trim(), email: '', replyBy: 'Phone call',
        answers: { Home: property.name, Guests: guests, ...(dates.from && { Arriving: dates.from }), ...(dates.to && { Leaving: dates.to }), 'Calendar showed': shows }, about: { path, name: property.name },
      });
      const message = `${shows}. We’ll confirm by phone. Reference ${ref}.`;
      setChecked(message);
      toast.success('Availability check sent', { description: message, duration: 10000 });
    } catch (problem) {
      setError((problem as Error).message);
      toast.error('Your availability check was not sent.');
    }
    setBusy(false);
  };

  const send = async () => {
    if (guestProblem()) { setError(guestProblem()); return; }
    if (!name.trim()) { setError('Add your name.'); return; }
    if (phone.replace(/\D/g, '').length < 9) { setError('Check the phone number. It looks too short.'); return; }
    setBusy(true);
    setError('');
    const stay = dates.from ? `${dates.from}${dates.to ? ` to ${dates.to}` : ''}` : '';
    try {
      const ref = await sendRequest({
        type: rent ? 'stay' : 'viewing', name: name.trim(), phone: phone.trim(), email: '', replyBy: 'Phone call',
        answers: { Home: property.name, Guests: guests, ...(stay && { Dates: stay }) }, about: { path, name: property.name },
      });
      setReference(ref);
      toast.success(`Request sent. Your reference is ${ref}.`, { description: 'We will get back to you shortly.', duration: 8000 });
    } catch (problem) {
      setError((problem as Error).message);
      toast.error('Your request was not sent.');
    }
    setBusy(false);
  };

  return (
    <div className="space-y-4">
      <div className="booking-float rounded-3xl border border-gold/50 bg-white p-4 shadow-[0_18px_40px_-12px_rgba(7,59,76,.35)]">
        <div className="mb-3 border-b border-navy/10 pb-3 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-[#7A5410]">Price on request</p>
          <h2 className="font-display mt-1 text-3xl">{rent ? 'Book this house' : 'View this house'}</h2>
          <p className="mt-1 font-semibold">{rent ? 'Check dates & availability' : 'Ask about availability'}</p>
          {rent && <p className="text-sm text-[#4F6670]">Held 24 hrs, no payment</p>}
        </div>
        {rent && <Calendar taken={taken} from={dates.from} to={dates.to} onPick={(from, to) => { setDates({ from, to }); setChecked(''); }} />}
        {dates.from && <p className="mt-2 text-center font-semibold">{dates.from}{dates.to ? ` → ${dates.to}` : ''}</p>}
      </div>
      {reference ? (
        <p role="status" className="flex items-start gap-2 rounded-xl bg-ivory p-4 font-semibold"><Check className="shrink-0 text-[#7A5410]" />We have your request. Reference {reference}.</p>
      ) : (
        <form onSubmit={(event) => { event.preventDefault(); send(); }} className="space-y-3">
          <label className="block font-semibold">Number of guests<input value={guests} onChange={(event) => { setGuests(event.target.value); setChecked(''); setError(''); }} type="number" inputMode="numeric" min={1} max={property.guests || 99} className={field} /></label>
          <label className="block font-semibold">Your name<input value={name} onChange={(event) => setName(event.target.value)} maxLength={80} autoComplete="name" className={field} /></label>
          <label className="block font-semibold">Phone number<input value={phone} onChange={(event) => setPhone(event.target.value)} type="tel" maxLength={40} autoComplete="tel" placeholder="+254" className={field} /></label>
          {checked
            ? <p role="status" className="flex items-start gap-2 rounded-xl bg-ivory p-4 font-semibold"><Check className="shrink-0 text-[#7A5410]" />{checked}</p>
            : <button type="button" disabled={busy} onClick={checkAvailability} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-navy font-bold text-white disabled:opacity-60"><CalendarCheck size={18} />Check for availability</button>}
          <button type="submit" disabled={busy} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gold font-bold text-ink disabled:opacity-60"><Phone size={18} />Contact me</button>
          {rent && <p className="text-center text-sm text-[#4F6670]">Dates are held for 24 hrs pending confirmation.</p>}
          {error && <p role="alert" className="font-semibold text-[#A33D2C]">{error}</p>}
        </form>
      )}
      {call && <a href={`tel:${call.replace(/[^\d+]/g, '')}`} className="flex min-h-11 items-center justify-center gap-2 font-bold underline underline-offset-4"><Phone size={18} />{call}</a>}
    </div>
  );
};

export default ContactCard;
