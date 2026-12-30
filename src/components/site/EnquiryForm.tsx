import React, { useState } from 'react';

const field = 'mt-1 block min-h-12 w-full rounded-xl border border-navy/30 bg-white px-4 py-3 text-base text-navy';

export const Field = ({ label, wide, ...input }: { label: string; wide?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) => (
  <label className={`font-semibold ${wide ? 'sm:col-span-2' : ''}`}>{label}<input className={field} {...input} /></label>
);

export const SelectField = ({ label, options }: { label: string; options: string[] }) => (
  <label className="font-semibold">{label}<select name="request" className={field}>{options.map((option) => <option key={option}>{option}</option>)}</select></label>
);

interface EnquiryFormProps {
  title: string;
  text: string;
  action: string;
  detailsLabel: string;
  children: React.ReactNode;
}

// No message service is connected yet, so the form says so instead of pretending.
const EnquiryForm = ({ title, text, action, detailsLabel, children }: EnquiryFormProps) => {
  const [message, setMessage] = useState('');
  return (
    <section id="enquire" className="grid scroll-mt-6 gap-8 rounded-2xl bg-sand p-5 sm:p-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
      <div>
        <h2 className="font-display text-4xl leading-tight">{title}</h2>
        <p className="mt-2 text-lg leading-snug text-[#33505B]">{text}</p>
      </div>
      <form className="grid gap-4 sm:grid-cols-2" onSubmit={(event) => { event.preventDefault(); setMessage('This form isn’t connected yet, so nothing was sent. Please check back soon.'); }}>
        {children}
        <label className="font-semibold sm:col-span-2">{detailsLabel}<textarea name="details" rows={3} className={field} /></label>
        <button type="submit" className="min-h-12 rounded-full bg-navy px-8 font-bold text-white sm:col-span-2 sm:w-max">{action}</button>
        {message && <p role="status" className="font-semibold sm:col-span-2">{message}</p>}
      </form>
    </section>
  );
};

export default EnquiryForm;
