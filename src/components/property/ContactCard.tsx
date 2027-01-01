import React, { useEffect, useState } from 'react';
import { CalendarCheck, Check, MessageCircle, Phone } from 'lucide-react';
import { toast } from 'sonner';
import Calendar from '@/components/property/Calendar';
import { getContent } from '@/cms/content';
import { siteConfig } from '@/config/site';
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
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');
  const [checked, setChecked] = useState('');
  const contact = getContent().contact;
  const whatsapp = (contact.whatsapp ?? '').replace(/\D/g, '');
  const call = contact.phone ?? '';

  useEffect(() => {
    if (rent) takenDates(property.id).then(setTaken).catch(() => setTaken([]));
  }, [property.id, rent]);

  // Tells the visitor what the calendar shows, and asks the owner to confirm.
  const checkAvailability = async () => {
    if (rent && !dates.from) { setError('Tap your arrival day, and your leaving day, on the calendar first.'); return; }
    if (!name.trim()) { setError('Add your name.'); return; }
    if (phone.replace(/\D/g, '').length < 9) { setError('Check the phone number. It looks too short.'); return; }
    setBusy(true);
    setError('');
    const end = dates.to || dates.from;
    const booked = property.status === 'Booked' || taken.some((item) => (dates.from < item.end_date && item.start_date < end) || (dates.from >= item.start_date && dates.from < item.end_date));
    const shows = booked ? 'Marked as booked' : rent ? 'No booking on those dates' : 'Listed as available';
    try {
      const ref = await sendRequest({
        type: 'availability', name: name.trim(), phone: phone.trim(), email: '', replyBy: 'WhatsApp',
        answers: { Home: property.name, ...(dates.from && { Arriving: dates.from }), ...(dates.to && { Leaving: dates.to }), 'Calendar showed': shows }, about: { path, name: property.name },
      });
      const message = `${shows}. We’ll confirm on WhatsApp. Reference ${ref}.`;
      setChecked(message);
      toast.success('Availability check sent', { description: message, duration: 10000 });
    } catch (problem) {
      setError((problem as Error).message);
      toast.error('Your availability check was not sent.');
    }
    setBusy(false);
  };

  const send = async (byWhatsApp: boolean) => {
    if (!name.trim()) { setError('Add your name.'); return; }
    if (phone.replace(/\D/g, '').length < 9) { setError('Check the phone number. It looks too short.'); return; }
    // Opened now, during the tap, so the browser doesn't block it.
    const chat = byWhatsApp && whatsapp ? window.open('', '_blank') : null;
    setBusy(true);
    setError('');
    const stay = dates.from ? `${dates.from}${dates.to ? ` to ${dates.to}` : ''}` : '';
    let ref = '';
    try {
      ref = await sendRequest({
        type: rent ? 'stay' : 'viewing', name: name.trim(), phone: phone.trim(), email: '', replyBy: byWhatsApp ? 'WhatsApp' : 'Phone call',
        answers: { Home: property.name, ...(stay && { Dates: stay }) }, about: { path, name: property.name },
      });
      setReference(ref);
      toast.success(`Request sent. Your reference is ${ref}.`, { description: 'We will get back to you shortly.', duration: 8000 });
    } catch (problem) {
      // WhatsApp still works if the request could not be saved.
      if (!chat || !whatsapp) { setError((problem as Error).message); toast.error('Your request was not sent.'); }
    }
    if (chat && !whatsapp) chat.close();
    else if (chat) {
      const text = `Hello ${siteConfig.name}, I'm interested in ${property.name}${stay ? ` for ${stay}` : ''}. My name is ${name.trim()}.${ref ? ` Ref ${ref}.` : ''}`;
      chat.opener = null;
      chat.location.href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;
    }
    setBusy(false);
  };

  return (
    <div className="space-y-4">
      {rent && <Calendar taken={taken} from={dates.from} to={dates.to} onPick={(from, to) => { setDates({ from, to }); setChecked(''); }} />}
      {dates.from && <p className="font-semibold">{dates.from}{dates.to ? ` → ${dates.to}` : ''}</p>}
      {reference ? (
        <p role="status" className="flex items-start gap-2 rounded-xl bg-ivory p-4 font-semibold"><Check className="shrink-0 text-[#7A5410]" />We have your request. Reference {reference}.</p>
      ) : (
        <form onSubmit={(event) => { event.preventDefault(); send(false); }} className="space-y-3">
          <label className="block font-semibold">Your name<input value={name} onChange={(event) => setName(event.target.value)} maxLength={80} autoComplete="name" className={field} /></label>
          <label className="block font-semibold">Phone number<input value={phone} onChange={(event) => setPhone(event.target.value)} type="tel" maxLength={40} autoComplete="tel" placeholder="+254" className={field} /></label>
          {checked
            ? <p role="status" className="flex items-start gap-2 rounded-xl bg-ivory p-4 font-semibold"><Check className="shrink-0 text-[#7A5410]" />{checked}</p>
            : <button type="button" disabled={busy} onClick={checkAvailability} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-navy font-bold text-white disabled:opacity-60"><CalendarCheck size={18} />Check for availability</button>}
          <div className="grid grid-cols-2 gap-2">
            <button type="submit" disabled={busy} className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold font-bold text-ink disabled:opacity-60"><Phone size={18} />Contact me</button>
            {<button type="button" disabled={busy} onClick={() => send(true)} className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1F7A4D] font-bold text-white disabled:opacity-60"><MessageCircle size={18} />WhatsApp</button>}
          </div>
          {error && <p role="alert" className="font-semibold text-[#A33D2C]">{error}</p>}
        </form>
      )}
      {call && <a href={`tel:${call.replace(/[^\d+]/g, '')}`} className="flex min-h-11 items-center justify-center gap-2 font-bold underline underline-offset-4"><Phone size={18} />{call}</a>}
    </div>
  );
};

export default ContactCard;
