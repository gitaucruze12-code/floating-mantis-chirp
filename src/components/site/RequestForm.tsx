import React, { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { useVisitor } from '@/hooks/useVisitor';
import { type Question, replyWays, type ReplyWay, type RequestSpec, type RequestType, requestTypes } from '@/data/requestTypes';
import { type About, sendRequest } from '@/services/requests';

const field = 'mt-1 block min-h-12 w-full rounded-xl border border-navy/30 bg-ivory px-4 py-3 text-base font-normal text-navy';

export const Field = ({ label, wide, ...input }: { label: string; wide?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) => (
  <label className={`font-semibold ${wide ? 'sm:col-span-2' : ''}`}>{label}<input className={field} {...input} /></label>
);

const today = () => new Date().toLocaleDateString('en-CA'); // 2027-01-31, in the visitor's own time

const QuestionField = ({ question }: { question: Question }) => {
  const { label, kind = 'text', options, required, placeholder } = question;
  const common = { name: `answer:${label}`, required, className: field };
  const shown = <>{label}{!required && <span className="font-normal text-[#4F5A50]"> (optional)</span>}</>;
  if (options) return <label className="font-semibold">{shown}<select {...common} defaultValue=""><option value="" disabled={required}>Choose</option>{options.map((option) => <option key={option}>{option}</option>)}</select></label>;
  if (kind === 'long') return <label className="font-semibold sm:col-span-2">{shown}<textarea {...common} rows={3} maxLength={2000} /></label>;
  return <label className="font-semibold">{shown}<input {...common} type={kind} min={kind === 'date' ? today() : kind === 'number' ? 1 : undefined} max={kind === 'number' ? 999 : undefined} maxLength={300} placeholder={placeholder} /></label>;
};

interface RequestFormProps {
  title: string;
  text: string;
  types: RequestType[]; // more than one shows an "I want to" list
  type?: RequestType; // set together with onType when the page chooses
  onType?: (type: RequestType) => void;
  about?: About;
  extra?: Record<string, string>; // answers the page already knows, such as the items in a cart
  once?: boolean; // no second request from the same form
  onSent?: () => void;
}

// The one form behind every request on the site. Everything lands in the admin under Requests.
const RequestForm = ({ title, text, types, type, onType, about, extra, once = false, onSent }: RequestFormProps) => {
  const { visitor } = useVisitor();
  const [ownType, setOwnType] = useState<RequestType>(types[0]);
  const [replyBy, setReplyBy] = useState<ReplyWay>('WhatsApp');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');
  const done = useRef<HTMLDivElement>(null);
  const current = type ?? ownType;
  const spec: RequestSpec = requestTypes[current];
  const questions: Question[] = [...(spec.askPlace && !about ? [{ label: spec.askPlace, required: true }] : []), ...spec.questions];

  // The page gets shorter when the form goes, so bring the answer back into view.
  useEffect(() => {
    if (!reference) return;
    done.current?.focus({ preventScroll: true });
    done.current?.scrollIntoView({ block: 'center', behavior: 'instant' });
  }, [reference]);
  // A page that picks another kind of request wants the form back.
  useEffect(() => { setReference(''); setError(''); }, [current]);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (key: string) => String(form.get(key) ?? '').trim();
    // People never see this box, so only a robot fills it in.
    if (value('website')) return;
    if (value('answer:Arriving') && value('answer:Leaving') <= value('answer:Arriving')) { setError('Choose a leaving date after the arriving date.'); return; }
    if (replyBy !== 'Email' && value('phone').replace(/\D/g, '').length < 9) { setError('Check the phone number. It looks too short.'); return; }
    const answers = Object.fromEntries([...form.entries()]
      .filter(([key, answer]) => key.startsWith('answer:') && String(answer).trim())
      .map(([key, answer]) => [key.slice(7), String(answer).trim()]));
    setBusy(true);
    setError('');
    try {
      setReference(await sendRequest({ type: current, name: value('name'), phone: value('phone'), email: value('email'), replyBy, answers: { ...extra, ...answers }, about }));
      onSent?.();
    } catch (problem) {
      setError((problem as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="enquire" className="grid scroll-mt-6 gap-8 rounded-2xl bg-sand p-5 text-navy sm:p-10 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
      <div>
        <h2 className="font-display text-balance text-4xl leading-tight">{title}</h2>
        <p className="mt-2 text-lg leading-snug text-[#33505B]">{text}</p>
      </div>
      {reference ? (
        <div ref={done} tabIndex={-1} role="status" className="self-center outline-none">
          <Check size={36} strokeWidth={3} className="text-[#7A5410]" aria-hidden="true" />
          <h3 className="font-display mt-3 text-3xl">We have your request</h3>
          <p className="mt-2 text-lg leading-snug">Your reference is <strong className="whitespace-nowrap">{reference}</strong>. We’ll reply by {replyBy === 'WhatsApp' ? 'WhatsApp' : replyBy.toLowerCase()}. You can find this number later under Bookings.</p>
          {!once && <button type="button" onClick={() => setReference('')} className="mt-5 min-h-12 rounded-full border border-navy/40 px-7 font-bold hover:border-navy">Send another request</button>}
        </div>
      ) : (
        <form className="grid content-start gap-4 sm:grid-cols-2" onSubmit={submit}>
          {types.length > 1 && (
            <label className="font-semibold sm:col-span-2">I want to
              <select value={current} onChange={(event) => { const next = event.target.value as RequestType; setOwnType(next); onType?.(next); }} className={field}>
                {types.map((item) => <option key={item} value={item}>{requestTypes[item].choice}</option>)}
              </select>
            </label>
          )}
          {questions.map((question) => <QuestionField key={`${current} ${question.label}`} question={question} />)}
          <Field label="Your name" name="name" required maxLength={80} autoComplete="name" defaultValue={visitor?.name} />
          <label className="font-semibold">Reply to me by
            <select name="replyBy" value={replyBy} onChange={(event) => setReplyBy(event.target.value as ReplyWay)} className={field}>{replyWays.map((way) => <option key={way} value={way}>{way}</option>)}</select>
          </label>
          <Field label={replyBy === 'Email' ? 'Phone (optional)' : 'Phone, with country code'} name="phone" type="tel" required={replyBy !== 'Email'} maxLength={40} autoComplete="tel" placeholder="+254" defaultValue={visitor?.phone} />
          <Field label={replyBy === 'Email' ? 'Email' : 'Email (optional)'} name="email" type="email" required={replyBy === 'Email'} maxLength={160} autoComplete="email" defaultValue={visitor?.email} />
          <div aria-hidden="true" className="hidden"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
            <button type="submit" disabled={busy} className="min-h-12 rounded-full bg-gold px-8 font-bold text-ink hover:bg-gold-light disabled:opacity-60">{busy ? 'Sending' : spec.action}</button>
            {error && <p role="alert" className="font-semibold text-[#A33D2C]">{error}</p>}
          </div>
        </form>
      )}
    </section>
  );
};

export default RequestForm;
