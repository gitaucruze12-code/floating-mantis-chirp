import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { getBaseListings, type ListingRecord } from '@/cms/content';
import { sections } from '@/cms/listingFields';
import { inputClass, primaryButton, quietButton } from '@/components/admin/controls';
import DatabaseGate, { type Call, RowsStatus, useRows } from '@/components/admin/DatabaseGate';
import { requestQuery, type VisitorRequest } from '@/components/admin/requestStats';
import { useAdmin } from '@/components/admin/useAdmin';
import { isLocal } from '@/services/demoState';
import { connectionProblem } from '@/services/database';
import type { Review } from '@/services/reviews';
import schema from '../../../supabase/schema.sql?raw';

type Cells = Record<string, unknown>;
const show = (value: unknown): string => {
  if (value === undefined || value === null || value === '') return '';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (Array.isArray(value)) return value.map(show).join(', ');
  return typeof value === 'object' ? Object.entries(value).map(([key, item]) => `${key}: ${show(item)}`).join(', ') : String(value);
};

const Table = ({ name, rows }: { name: string; rows: Cells[] }) => {
  const columns = [...new Set(rows.flatMap(Object.keys))];
  if (!rows.length) return <p className="py-6 text-lg">Nothing is stored here yet.</p>;
  return (
    <div tabIndex={0} role="region" aria-label={`${name} table`} className="max-h-[65vh] overflow-auto rounded-xl border border-navy/20 bg-ivory">
      <table className="w-full border-collapse text-left text-[15px]">
        <thead className="sticky top-0 bg-navy text-white"><tr>{columns.map((column) => <th key={column} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">{column}</th>)}</tr></thead>
        <tbody className="divide-y divide-navy/10">
          {rows.map((row, index) => <tr key={index} className="align-top hover:bg-panel">{columns.map((column) => <td key={column} title={show(row[column])} className="max-w-[260px] truncate px-4 py-2.5">{show(row[column])}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
};

const OnlineTable = ({ call, table }: { call: Call; table: 'reviews' | 'requests' }) => {
  const { rows, problem, load } = useRows<Review | VisitorRequest>(call, table, table === 'requests' ? requestQuery : undefined);
  return <><RowsStatus problem={problem} loading={!rows} onRetry={load} />{rows && <Table name={table} rows={rows as unknown as Cells[]} />}</>;
};

// Turns the test data into one file that Supabase can run.
const Export = ({ call }: { call: Call }) => {
  const [problem, setProblem] = useState('');
  const download = async () => {
    setProblem('');
    try {
      const address = URL.createObjectURL(new Blob([await call<string>('/rest/v1/export')], { type: 'application/sql' }));
      Object.assign(document.createElement('a'), { href: address, download: 'adventra-test-data.sql' }).click();
      window.setTimeout(() => URL.revokeObjectURL(address), 1000);
    } catch (error) { setProblem((error as Error).message); }
  };
  return (
    <div>
      <button type="button" onClick={download} className={primaryButton}>Export for Supabase</button>
      {problem && <p role="alert" className="mt-2 font-semibold text-[#A33D2C]">{problem}</p>}
    </div>
  );
};

const Setup = () => {
  const { draft, change } = useAdmin();
  const saved = draft.content.database;
  const [email, setEmail] = useState('');
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState(saved.url ?? '');
  const [key, setKey] = useState(saved.key ?? '');
  const [note, setNote] = useState('');
  const validEmail = /^[^\s@'"\\%]+@[^\s@'"\\%]+\.[^\s@'"\\%]+$/.test(email.trim());

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(schema.split('OWNER_EMAIL').join(email.trim()));
      setCopied(true);
    } catch { setNote('This browser blocked copying. Allow it for this site, then try again.'); }
  };
  const save = (event: React.FormEvent) => {
    event.preventDefault();
    const next = { url: url.trim().replace(/\/+$/, ''), key: key.trim() };
    const problem = connectionProblem(next);
    if (problem) { setNote(problem); return; }
    change((content) => { content.database = next; });
    setNote('Connected here. Publish to switch it on for visitors.');
  };

  return (
    <div className="rounded-xl bg-panel p-5 sm:p-6">
    <details open={!saved.url}>
      <summary className="min-h-11 cursor-pointer py-2 text-lg font-bold">{saved.url ? 'Database connection' : 'Set up the online database'}</summary>
      <ol className="mt-3 list-decimal space-y-5 pl-6 text-lg leading-snug">
        <li>Open <a href="https://supabase.com/dashboard" target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4">Supabase</a>, make an account and create a new project.</li>
        <li>In that project, open Authentication, then Users. Choose Add user, then Create new user, and enter your email and a strong password.</li>
        <li>
          <label className="block">Type the same email here, then copy the setup code.<input type="email" value={email} onChange={(event) => { setEmail(event.target.value); setCopied(false); }} className={`${inputClass} mt-2 max-w-sm`} /></label>
          <button type="button" onClick={copy} disabled={!validEmail} className={`${quietButton} mt-3`}>{copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}{copied ? 'Copied' : 'Copy setup code'}</button>
        </li>
        <li>In Supabase, open SQL Editor, paste the code and choose Run.</li>
        <li>
          In Supabase, find the Project URL and the publishable key under the project’s API settings. Paste both here.
          <form onSubmit={save} className="mt-3 grid gap-3 text-base">
            <label className="font-semibold">Project URL<input value={url} onChange={(event) => { setUrl(event.target.value); setNote(''); }} placeholder="https://yourproject.supabase.co" className={`${inputClass} mt-1`} /></label>
            <label className="font-semibold">Publishable key<input value={key} onChange={(event) => { setKey(event.target.value); setNote(''); }} placeholder="sb_publishable_…" className={`${inputClass} mt-1`} /></label>
            <div className="flex flex-wrap items-center gap-3">
              <button type="submit" className={primaryButton}>Connect</button>
              {saved.url && <button type="button" className={quietButton} onClick={() => { change((content) => { content.database = {}; }); setUrl(''); setKey(''); setNote('Disconnected. Publish to switch it off for visitors.'); }}>Disconnect</button>}
            </div>
          </form>
        </li>
      </ol>
    </details>
    {note && <p role="status" className="mt-4 font-semibold">{note}</p>}
    </div>
  );
};

// Shows everything the site stores, as tables.
const DatabaseView = () => {
  const { content } = useAdmin().draft;
  const listingTables = sections.map((section) => {
    const { added = {}, changed = {}, hidden = {} } = content.listings[section.id] ?? {};
    const state = (id: string, on: string) => (hidden[id] ? 'Hidden' : on);
    const rows: ListingRecord[] = [
      ...Object.entries(added).reverse().map(([id, record]) => ({ id, status: state(id, 'Added by you'), ...record })),
      ...(getBaseListings(section.id)?.items ?? []).map((record) => {
        const id = String(record[section.idKey]);
        return { id, ...record, ...changed[id], status: state(id, changed[id] ? 'Edited by you' : 'On the site') };
      }),
    ];
    return { id: section.id as string, label: section.label, rows };
  });
  const [open, setOpen] = useState<string>(listingTables[0].id);
  const tables = [...listingTables.map(({ id, label, rows }) => ({ id, label, count: rows.length })), { id: 'reviews', label: 'Reviews', count: null }, { id: 'requests', label: 'Requests', count: null }];
  const listing = listingTables.find((table) => table.id === open);

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-8">
      <div>
        <h1 className="font-display text-4xl">Database</h1>
        <p className="mt-2 max-w-3xl text-lg leading-snug">Listings are kept in your GitHub repository and change when you publish. Reviews and requests from visitors are kept in the online database{content.database.url ? '.' : ', which isn’t set up yet.'}</p>
      </div>
      {isLocal && (
        <div className="space-y-4 rounded-xl bg-sand p-5 sm:p-6">
          <p className="max-w-3xl text-lg leading-snug">You are using the test database on this computer. To move its reviews, requests and notes later, run the Supabase setup code first, then run the exported file in Supabase’s SQL Editor.</p>
          <DatabaseGate offline={null}>{(call) => <Export call={call} />}</DatabaseGate>
        </div>
      )}
      <Setup />
      <div role="group" aria-label="Table" className="flex flex-wrap gap-2">
        {tables.map(({ id, label, count }) => <button key={id} type="button" aria-pressed={open === id} onClick={() => setOpen(id)} className={`min-h-11 rounded-full border px-5 font-semibold ${open === id ? 'border-navy bg-navy text-white' : 'border-navy/30 hover:border-navy'}`}>{label}{count !== null && ` (${count})`}</button>)}
      </div>
      {listing
        ? <Table name={listing.label} rows={listing.rows} />
        : <DatabaseGate offline={<p className="text-lg">This table opens once the online database is set up.</p>}>{(call) => <OnlineTable key={open} call={call} table={open as 'reviews' | 'requests'} />}</DatabaseGate>}
    </div>
  );
};

export default DatabaseView;
