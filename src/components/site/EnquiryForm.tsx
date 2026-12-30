import React, { useState } from 'react';
import { sendEnquiry } from '@/services/enquiries';

const field = 'mt-1 block min-h-12 w-full rounded-xl border border-navy/30 bg-ivory px-4 py-3 text-base text-navy';

export const Field = ({ label, wide, ...input }: { label: string; wide?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) => (
  <label className={`font-semibold ${wide ? 'sm:col-span-2' : ''}`}>{label}<input className={field} {...input} /></label>
);

export const SelectField = ({ label, options, ...select }: { label: string; options: string[] } & React.SelectHTMLAttributes<HTMLSelectElement>) => (
  <label className="font-semibold">{label}<select name="request" className={field} {...select}>{options.map((option) => <option key={option}>{option}</option>)}</select></label>
);

interface EnquiryFormProps {
  title: string;
  text: string;
  action: string;
  detailsLabel: string;
  children: React.ReactNode;
}

const EnquiryForm = ({ title, text, action, detailsLabel, children }: EnquiryFormProps) => {
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    const result = await sendEnquiry(title, new FormData(form));
    setBusy(false);
    setMessage(result.message);
    if (result.sent) form.reset();
  };

  return (
    <section id="enquire" className="grid scroll-mt-6 gap-8 rounded-2xl bg-sand p-5 sm:p-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
      <div>
        <h2 className="font-display text-4xl leading-tight">{title}</h2>
        <p className="mt-2 text-lg leading-snug text-[#33505B]">{text}</p>
      </div>
      <form className="grid gap-4 sm:grid-cols-2" onSubmit={submit}>
        {children}
        <label className="font-semibold sm:col-span-2">{detailsLabel}<textarea name="details" rows={3} className={field} /></label>
        <button type="submit" disabled={busy} className="disabled:opacity-60 min-h-12 rounded-full bg-gold px-8 font-bold text-ink sm:col-span-2 sm:w-max">{action}</button>
        {message && <p role="status" className="font-semibold sm:col-span-2">{message}</p>}
      </form>
    </section>
  );
};

export default EnquiryForm;
