import React, { useState } from 'react';
import { inputClass, primaryButton, quietButton } from '@/components/admin/controls';
import DatabaseGate, { type Call, RowsStatus, useRows } from '@/components/admin/DatabaseGate';
import { useAdmin } from '@/components/admin/useAdmin';

export interface Enquiry { id: string; created_at: string; form: string; answers: Record<string, string>; done: boolean }

const WhatsappSetting = () => {
  const { draft, change } = useAdmin();
  const saved = draft.content.contact.whatsapp ?? '';
  const [number, setNumber] = useState(saved);
  const [note, setNote] = useState('');

  const save = (event: React.FormEvent) => {
    event.preventDefault();
    const digits = number.replace(/[+\s()-]/g, '');
    if (digits && !/^[1-9]\d{8,14}$/.test(digits)) { setNote('Start with the country code, for example 254712345678.'); return; }
    change((content) => { if (digits) content.contact.whatsapp = digits; else delete content.contact.whatsapp; });
    setNumber(digits);
    setNote(digits ? 'Saved. Publish to put it on the site.' : 'Removed. Publish to take it off the site.');
  };

  return (
    <form onSubmit={save} className="rounded-xl bg-panel p-5 sm:p-6">
      <label className="block font-semibold">Your WhatsApp number
        <span className="block font-normal text-[#4F6670]">Shown on the land box. Forms also open WhatsApp to you when there is no database.</span>
        <input type="tel" value={number} onChange={(event) => { setNumber(event.target.value); setNote(''); }} placeholder="254712345678" className={`${inputClass} mt-2 max-w-sm`} />
      </label>
      <div className="mt-4 flex flex-wrap items-center gap-4"><button type="submit" disabled={number === saved} className={primaryButton}>Save number</button>{note && <p role="status" className="font-semibold">{note}</p>}</div>
    </form>
  );
};

const List = ({ call }: { call: Call }) => {
  const { rows, problem, load, update, remove } = useRows<Enquiry>(call, 'enquiries');
  const sorted = [...(rows ?? [])].sort((a, b) => Number(a.done) - Number(b.done));
  return (
    <>
      <RowsStatus problem={problem} loading={!rows} onRetry={load} />
      {rows && (
        <ul className="divide-y divide-navy/15 border-y border-navy/15">
          {sorted.map((item) => (
            <li key={item.id} className={`flex flex-wrap items-start justify-between gap-4 py-5 ${item.done ? 'opacity-65' : ''}`}>
              <div className="min-w-0 flex-1 basis-72">
                <p className="text-lg font-bold">{item.form}</p>
                <p className="text-[#4F6670]">{new Date(item.created_at).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}{item.done && ', done'}</p>
                <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">{Object.entries(item.answers).map(([label, value]) => <React.Fragment key={label}><dt className="font-semibold">{label}</dt><dd className="break-words">{String(value)}</dd></React.Fragment>)}</dl>
              </div>
              <div className="flex gap-2">
                <button type="button" className={item.done ? quietButton : primaryButton} onClick={() => update(item.id, { done: !item.done })}>{item.done ? 'Not done' : 'Mark done'}</button>
                <button type="button" className={quietButton} onClick={() => { if (window.confirm('Delete this request for good?')) remove(item.id); }}>Delete</button>
              </div>
            </li>
          ))}
          {rows.length === 0 && <li className="py-6">No requests yet.</li>}
        </ul>
      )}
    </>
  );
};

const RequestsList = () => (
  <div className="mx-auto max-w-4xl space-y-6 p-4 sm:p-8">
    <h1 className="font-display text-4xl">Requests</h1>
    <WhatsappSetting />
    <DatabaseGate offline={<p className="max-w-2xl rounded-lg bg-sand p-4 text-lg">To collect requests here as well, set up the online database in the Database tab.</p>}>
      {(call) => <List call={call} />}
    </DatabaseGate>
  </div>
);

export default RequestsList;
