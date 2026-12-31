import React, { useState } from 'react';
import { ChevronDown, Download, Mail, MessageCircle, Phone } from 'lucide-react';
import { inputClass, primaryButton, quietButton } from '@/components/admin/controls';
import DatabaseGate, { type Call, RowsStatus, useRows } from '@/components/admin/DatabaseGate';
import { byUrgency, heading, isDue, isOpen, localDay, type Note, reference, REQUEST_LIMIT, requestQuery, type Status, statusNames, toSpreadsheet, type VisitorRequest, whatsappNumber } from '@/components/admin/requestStats';
import { useAdmin } from '@/components/admin/useAdmin';
import { requestLabel } from '@/data/requestTypes';

const filters: Array<{ id: string; label: string; test: (item: VisitorRequest) => boolean }> = [
  { id: 'open', label: 'Open', test: isOpen },
  { id: 'new', label: 'New', test: (item) => item.status === 'new' },
  { id: 'due', label: 'Follow-up due', test: isDue },
  { id: 'won', label: 'Won', test: (item) => item.status === 'won' },
  { id: 'lost', label: 'Lost', test: (item) => item.status === 'lost' },
  { id: 'all', label: 'All', test: () => true },
];
const day = (value: string) => new Date(`${value}T12:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const moment = (value: string) => new Date(value).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' });

interface DetailProps {
  item: VisitorRequest;
  onChange: (body: object) => Promise<boolean>;
  onNote: (body: string) => Promise<boolean>;
  onDelete: () => void;
}

const Detail = ({ item, onChange, onNote, onDelete }: DetailProps) => {
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const whatsapp = whatsappNumber(item.phone);
  const hello = `Hello ${item.name}, this is Adventra about your request ${reference(item)}.`;
  const link = (preferred: boolean) => (preferred ? primaryButton : quietButton);
  const notes = [...item.request_notes].sort((a, b) => b.created_at.localeCompare(a.created_at));

  const addNote = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!note.trim()) return;
    setBusy(true);
    if (await onNote(note.trim())) setNote('');
    setBusy(false);
  };

  return (
    <div className="grid gap-8 pb-8 pt-2 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <div className="flex flex-wrap gap-2">
          {whatsapp && <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(hello)}`} target="_blank" rel="noreferrer" className={link(item.reply_by === 'WhatsApp' || item.reply_by === 'Any')}><MessageCircle size={18} aria-hidden="true" />WhatsApp</a>}
          {item.phone && <a href={`tel:${item.phone.replace(/[^\d+]/g, '')}`} className={link(item.reply_by === 'Phone call')}><Phone size={18} aria-hidden="true" />Call</a>}
          {item.email && <a href={`mailto:${encodeURIComponent(item.email)}?subject=${encodeURIComponent(`Your Adventra request ${reference(item)}`)}&body=${encodeURIComponent(hello)}`} className={link(item.reply_by === 'Email')}><Mail size={18} aria-hidden="true" />Email</a>}
        </div>
        <p className="mt-3">{item.reply_by !== 'Any' && `Prefers ${item.reply_by === 'Phone call' ? 'a phone call' : item.reply_by}. `}{[item.phone, item.email].filter(Boolean).join(', ')}</p>
        <dl className="mt-4 space-y-3">
          {Object.entries(item.answers).map(([label, answer]) => <div key={label}><dt className="text-[#4F6670]">{label}</dt><dd className="whitespace-pre-line break-words text-lg font-semibold leading-snug">{String(answer)}</dd></div>)}
        </dl>
        {item.about_path?.startsWith('/') && !item.about_path.startsWith('//') && <a href={item.about_path} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Open {item.about_name}</a>}
      </div>
      <div className="space-y-5 rounded-xl bg-panel p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="font-semibold">Status
            <select value={item.status} onChange={(event) => onChange({ status: event.target.value as Status })} className={`${inputClass} mt-1`}>{(Object.keys(statusNames) as Status[]).map((status) => <option key={status} value={status}>{statusNames[status]}</option>)}</select>
          </label>
          <label className="font-semibold">Follow up on
            <input type="date" defaultValue={item.follow_up_on ?? ''} onBlur={(event) => { const value = event.target.value || null; if (value !== item.follow_up_on) onChange({ follow_up_on: value }); }} className={`${inputClass} mt-1`} />
          </label>
        </div>
        <form onSubmit={addNote}>
          <label className="font-semibold">Notes, only you see these<textarea rows={2} maxLength={2000} value={note} onChange={(event) => setNote(event.target.value)} className={`${inputClass} mt-1`} /></label>
          <button type="submit" disabled={busy || !note.trim()} className={`${quietButton} mt-2`}>Add note</button>
        </form>
        {notes.length > 0 && <ul className="space-y-3">{notes.map((entry) => <li key={entry.id}><p className="whitespace-pre-line break-words leading-snug">{entry.body}</p><p className="text-sm text-[#4F6670]">{moment(entry.created_at)}</p></li>)}</ul>}
        <button type="button" onClick={onDelete} className="min-h-11 font-semibold text-[#A33D2C] underline underline-offset-4">Delete request</button>
      </div>
    </div>
  );
};

const Inbox = ({ call }: { call: Call }) => {
  const { focus } = useAdmin();
  const { rows, setRows, problem, setProblem, load, update, remove } = useRows<VisitorRequest>(call, 'requests', requestQuery);
  const asReference = focus.startsWith('ADV-');
  const [filter, setFilter] = useState(asReference ? 'all' : filters.some((item) => item.id === focus) ? focus : 'open');
  const [type, setType] = useState('');
  const [search, setSearch] = useState(asReference ? focus : '');
  const [open, setOpen] = useState<string | null>(null);

  if (!rows) return <RowsStatus problem={problem} loading onRetry={load} />;

  const needle = search.trim().toLowerCase();
  const matching = rows.filter((item) => (!type || item.type === type)
    && (!needle || [reference(item), item.name, item.phone, item.email, item.about_name, ...Object.values(item.answers)].join(' ').toLowerCase().includes(needle)));
  const shown = matching.filter(filters.find((item) => item.id === filter)!.test).sort(byUrgency);
  const expanded = open ?? (asReference && shown.length === 1 && search === focus ? shown[0].id : null);

  const addNote = async (id: string, body: string) => {
    setProblem('');
    try {
      const [note] = await call<Note[]>('/rest/v1/request_notes', { method: 'POST', body: { request_id: id, body }, prefer: 'return=representation' });
      setRows((now) => now && now.map((row) => (row.id === id ? { ...row, request_notes: [...row.request_notes, note] } : row)));
      return true;
    } catch (error) { setProblem((error as Error).message); return false; }
  };

  const download = () => {
    // The first character tells Excel the file is UTF-8.
    const address = URL.createObjectURL(new Blob([`\uFEFF${toSpreadsheet(shown)}`], { type: 'text/csv;charset=utf-8' }));
    const link = Object.assign(document.createElement('a'), { href: address, download: `adventra-requests-${localDay()}.csv` });
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(address), 1000);
  };

  return (
    <div className="space-y-5">
      <RowsStatus problem={problem} loading={false} onRetry={load} />
      <div role="group" aria-label="Show" className="flex flex-wrap gap-2">
        {filters.map(({ id, label, test }) => <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)} className={`min-h-11 rounded-full border px-5 font-semibold ${filter === id ? 'border-navy bg-navy text-white' : 'border-navy/30 hover:border-navy'}`}>{label} ({matching.filter(test).length})</button>)}
      </div>
      <div className="flex flex-wrap gap-3">
        <input type="search" aria-label="Search requests" placeholder="Name, phone or reference" value={search} onChange={(event) => setSearch(event.target.value)} className={`${inputClass} flex-1 basis-56`} />
        <select aria-label="Type of request" value={type} onChange={(event) => setType(event.target.value)} className={`${inputClass} !w-auto`}><option value="">Every type</option>{[...new Set(rows.map((item) => item.type))].map((item) => <option key={item} value={item}>{requestLabel(item)}</option>)}</select>
        <button type="button" onClick={download} disabled={!shown.length} className={quietButton}><Download size={18} aria-hidden="true" />Download for Excel</button>
      </div>
      <ul className="divide-y divide-navy/15 border-y border-navy/15">
        {shown.map((item) => {
          const isExpanded = expanded === item.id;
          return (
            <li key={item.id}>
              <button type="button" aria-expanded={isExpanded} onClick={() => { setOpen(isExpanded ? '' : item.id); }} className="flex w-full items-center gap-4 py-4 text-left">
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-bold leading-snug">{item.name}: {heading(item)}</span>
                  <span className="text-[#4F6670]">{reference(item)}, {moment(item.created_at)}</span>
                </span>
                <span className="flex shrink-0 flex-col items-end gap-1 text-sm font-bold sm:flex-row">
                  {isOpen(item) && item.follow_up_on && <span className={`rounded-full px-3 py-1 ${isDue(item) ? 'bg-[#A33D2C] text-white' : 'bg-sand'}`}>{isDue(item) ? 'Due' : 'Follow up'} {day(item.follow_up_on)}</span>}
                  <span className={`rounded-full px-3 py-1 ${item.status === 'new' ? 'bg-gold text-ink' : 'bg-sand'}`}>{statusNames[item.status]}</span>
                </span>
                <ChevronDown size={20} aria-hidden="true" className={`shrink-0 ${isExpanded ? 'rotate-180' : ''}`} />
              </button>
              {isExpanded && <Detail item={item} onChange={(body) => { setOpen(item.id); return update(item.id, body); }} onNote={(body) => addNote(item.id, body)} onDelete={() => { if (window.confirm(`Delete the request from ${item.name} and its notes for good?`)) remove(item.id); }} />}
            </li>
          );
        })}
        {shown.length === 0 && <li className="py-6 text-lg">{rows.length === 0 ? 'No requests yet. Send yourself a test from any page of the site.' : 'No requests match.'}</li>}
      </ul>
      {rows.length === REQUEST_LIMIT && <p className="text-[#4F6670]">Showing the newest {REQUEST_LIMIT.toLocaleString('en-GB')}. Older ones are still in the database.</p>}
    </div>
  );
};

const RequestsList = () => (
  <div className="mx-auto max-w-5xl space-y-6 p-4 sm:p-8">
    <h1 className="font-display text-4xl">Requests</h1>
    <DatabaseGate offline={<p className="max-w-2xl rounded-lg bg-sand p-4 text-lg">Set up the online database in the Database tab, then every form on the site sends its requests here.</p>}>
      {(call) => <Inbox call={call} />}
    </DatabaseGate>
  </div>
);

export default RequestsList;
