import React, { useCallback, useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { getBaseListings } from '@/cms/content';
import { sections } from '@/cms/listingFields';
import { primaryButton, quietButton } from '@/components/admin/controls';
import DatabaseGate, { type Call, RowsStatus, useRows } from '@/components/admin/DatabaseGate';
import { heading, inWords, reference, requestQuery, statusNames, summarise, type VisitorRequest } from '@/components/admin/requestStats';
import type { DatabaseError } from '@/services/database';
import { startDemo } from '@/services/demoState';
import { useAdmin } from '@/components/admin/useAdmin';
import type { Review } from '@/services/reviews';

const Bars = ({ title, empty, rows }: { title: string; empty: string; rows: Array<{ name: string; total: number }> }) => {
  const most = Math.max(...rows.map((row) => row.total), 1);
  return (
    <section>
      <h3 className="mb-3 text-lg font-bold">{title}</h3>
      {rows.length === 0 ? <p className="text-[#4F6670]">{empty}</p> : (
        <ul className="space-y-2">
          {rows.map(({ name, total }) => (
            <li key={name} title={`${name}: ${total}`} className="grid grid-cols-[minmax(0,9rem)_1fr] items-center gap-3 rounded hover:bg-panel">
              <span className="truncate">{name}</span>
              <span className="flex items-center gap-2"><span aria-hidden="true" className="h-4 rounded-r bg-navy" style={{ width: `calc((100% - 2.5rem) * ${total / most})` }} /><span className="font-semibold tabular-nums">{total}</span></span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

const Todo = ({ total, one, many, onOpen }: { total: number; one: string; many: string; onOpen: () => void }) => (
  <li>
    <button type="button" onClick={onOpen} className="group flex w-full items-center gap-5 py-4 text-left">
      <span className={`font-display w-16 text-5xl leading-none ${total ? '' : 'opacity-40'}`}>{total}</span>
      <span className="flex-1 text-lg font-semibold group-hover:underline">{total === 1 ? one : many}</span>
      <ArrowRight size={20} aria-hidden="true" />
    </button>
  </li>
);

const Figure = ({ value, label, note }: { value: string; label: string; note?: string }) => (
  <div className="border-t-2 border-gold pt-3">
    <p className="font-semibold">{label}</p>
    <p className="font-display mt-1 text-4xl leading-tight">{value}</p>
    {note && <p className="text-[#4F6670]">{note}</p>}
  </div>
);

const compare = (now: number, before: number) => {
  if (now === before) return 'Same as this point last month';
  return `${Math.abs(now - before)} ${now > before ? 'more' : 'fewer'} than this point last month`;
};

interface Count { visitors: number; views: number }
interface VisitStats { online: number; today: Count; week: Count; month: Count; pages: Array<Count & { path: string }> }

// Has its own loading, so the rest of the summary still shows if the database is not updated yet.
const Visitors = ({ call }: { call: Call }) => {
  const { goTo } = useAdmin();
  const [stats, setStats] = useState<VisitStats | null>(null);
  const [problem, setProblem] = useState<{ status?: number; message: string } | null>(null);
  const load = useCallback(async () => {
    try {
      setStats(await call<VisitStats>('/rest/v1/rpc/visit_stats', { method: 'POST', body: {} }));
      setProblem(null);
    } catch (error) { setProblem(error as DatabaseError); }
  }, [call]);
  useEffect(() => {
    load();
    const timer = window.setInterval(load, 60_000);
    return () => window.clearInterval(timer);
  }, [load]);

  return (
    <section>
      <h2 className="font-display mb-4 text-3xl">Visitors</h2>
      {problem?.status === 404 ? (
        <div className="rounded-xl bg-sand p-5">
          <p className="max-w-2xl text-lg leading-snug">Visitor counting needs one update to your database. In the Database tab, copy the setup code and run it again in Supabase.</p>
          <button type="button" onClick={() => goTo('database')} className={`${primaryButton} mt-4`}>Open the Database tab</button>
        </div>
      ) : !stats ? <RowsStatus problem={problem?.message ?? ''} loading onRetry={load} /> : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Figure label="On the site now" value={String(stats.online)} note="In the last 5 minutes" />
            {([['Today', stats.today], ['Last 7 days', stats.week], ['Last 30 days', stats.month]] as const).map(([label, count]) => (
              <Figure key={label} label={label} value={String(count.visitors)} note={`${count.visitors === 1 ? 'visitor' : 'visitors'}, ${count.views} ${count.views === 1 ? 'page view' : 'page views'}`} />
            ))}
          </div>
          <div className="mt-8"><Bars title="Most viewed pages, last 30 days" rows={stats.pages.map((page) => ({ name: page.path, total: page.views }))} empty="No visits counted yet." /></div>
        </>
      )}
    </section>
  );
};

const Online = ({ call }: { call: Call }) => {
  const { goTo } = useAdmin();
  const requests = useRows<VisitorRequest>(call, 'requests', requestQuery);
  const reviews = useRows<Review>(call, 'reviews', 'select=*&status=eq.pending&limit=500');
  const problem = requests.problem || reviews.problem;
  if (problem || !requests.rows || !reviews.rows) return <RowsStatus problem={problem} loading onRetry={() => { requests.load(); reviews.load(); }} />;

  const stats = summarise(requests.rows);
  return (
    <div className="space-y-12">
      <section>
        <h2 className="font-display text-3xl">Needs you today</h2>
        <ul className="mt-2 divide-y divide-navy/15 border-y border-navy/15">
          <Todo total={stats.fresh} one="new request to answer" many="new requests to answer" onOpen={() => goTo('requests', 'new')} />
          <Todo total={stats.due} one="follow-up due" many="follow-ups due" onOpen={() => goTo('requests', 'due')} />
          <Todo total={reviews.rows.length} one="review to approve" many="reviews to approve" onOpen={() => goTo('reviews')} />
        </ul>
      </section>
      <section>
        <h2 className="font-display mb-4 text-3xl">{new Date().toLocaleDateString('en-GB', { month: 'long' })} so far</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Figure label="Requests" value={String(stats.month)} note={compare(stats.month, stats.lastMonth)} />
          <Figure label="Won" value={String(stats.won)} note="Marked as won this month" />
          <Figure label="Usual time to reply" value={stats.replyHours === null ? 'None yet' : inWords(stats.replyHours)} note="To this month’s requests" />
          <Figure label="Still open" value={String(stats.open)} note="From any month" />
        </div>
      </section>
      <section>
        <h2 className="font-display text-3xl">What people want</h2>
        <p className="mb-5 text-[#4F6670]">Requests in the last 90 days</p>
        <div className="grid gap-10 lg:grid-cols-2">
          <Bars title="By type" rows={stats.byType} empty="Nothing yet." />
          <Bars title="Most asked about" rows={stats.byListing} empty="No listing has been asked about yet." />
        </div>
      </section>
      <section>
        <h2 className="font-display mb-3 text-3xl">Latest requests</h2>
        <ul className="divide-y divide-navy/15 border-y border-navy/15">
          {requests.rows.slice(0, 5).map((item) => (
            <li key={item.id}><button type="button" onClick={() => goTo('requests', reference(item))} className="group flex w-full flex-wrap items-baseline justify-between gap-x-6 py-3 text-left">
              <span className="font-bold group-hover:underline">{item.name}: {heading(item)}</span>
              <span className="text-[#4F6670]">{statusNames[item.status]}, {new Date(item.created_at).toLocaleDateString('en-GB', { dateStyle: 'medium' })}</span>
            </button></li>
          ))}
          {requests.rows.length === 0 && <li className="py-4">No requests yet. Send yourself a test from any page of the site.</li>}
        </ul>
      </section>
    </div>
  );
};

const SummaryView = () => {
  const { draft, goTo } = useAdmin();
  const live = sections.map((section) => {
    const { added = {}, hidden = {} } = draft.content.listings[section.id] ?? {};
    const ids = [...Object.keys(added), ...(getBaseListings(section.id)?.items ?? []).map((item) => String(item[section.idKey]))];
    return { id: section.id, label: section.label, total: ids.filter((id) => !hidden[id]).length };
  });

  return (
    <div className="mx-auto max-w-5xl space-y-12 p-4 sm:p-8">
      <h1 className="font-display text-4xl">Summary</h1>
      <DatabaseGate offline={(
        <div className="rounded-xl bg-sand p-6">
          <h2 className="font-display text-3xl">Set up your database first</h2>
          <p className="mb-5 mt-2 max-w-2xl text-lg leading-snug">Until then, the forms on your site tell visitors that requests aren’t open yet. It takes five steps, and your summary appears here.</p>
          <button type="button" onClick={() => goTo('database')} className={primaryButton}>Set up the database</button>
          <button type="button" onClick={startDemo} className={`${quietButton} ml-3 max-sm:ml-0 max-sm:mt-3`}>See it with example data</button>
        </div>
      )}>
        {(call) => <div className="space-y-12"><Visitors call={call} /><Online call={call} /></div>}
      </DatabaseGate>
      <section>
        <h2 className="font-display text-3xl">Your listings</h2>
        <p className="mb-4 text-[#4F6670]">Shown on the site</p>
        <dl className="grid grid-cols-2 gap-x-8 sm:grid-cols-3">
          {live.map(({ id, label, total }) => <div key={id} className="flex items-baseline justify-between border-t border-navy/15 py-3"><dt>{label}</dt><dd className="text-xl font-bold tabular-nums">{total}</dd></div>)}
        </dl>
      </section>
    </div>
  );
};

export default SummaryView;
