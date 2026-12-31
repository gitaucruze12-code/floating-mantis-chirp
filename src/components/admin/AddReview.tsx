import React, { useState } from 'react';
import { inputClass, primaryButton } from '@/components/admin/controls';
import type { Call } from '@/components/admin/DatabaseGate';
import PhotoInput from '@/components/site/PhotoInput';
import { propertyListings } from '@/data/propertyData';
import { tastyVenues } from '@/data/tastyData';

const places = [
  { subject: '/home', place: 'Watamu' },
  ...propertyListings.map((item) => ({ subject: `/category/accommodation/${item.id}`, place: item.name })),
  ...tastyVenues.map((item) => ({ subject: `/category/restaurants/${item.slug}`, place: item.name })),
];

// For a review a guest gave you by message or in person.
const AddReview = ({ call, onAdded }: { call: Call; onAdded: () => void }) => {
  const [message, setMessage] = useState('');
  const [photo, setPhoto] = useState('');
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const element = event.currentTarget;
    const form = new FormData(element);
    const value = (key: string) => String(form.get(key) ?? '').trim();
    const target = places.find((item) => item.subject === value('subject'))!;
    setMessage('');
    try {
      await call('/rest/v1/reviews', { method: 'POST', body: { ...target, name: value('name'), rating: Number(value('rating')), body: value('body'), status: 'approved', ...(photo && { photo }) }, prefer: 'return=representation' });
      element.reset();
      setPhoto('');
      setMessage('Added. It is on the site now.');
      onAdded();
    } catch (error) { setMessage((error as Error).message); }
  };
  return (
    <details className="rounded-xl bg-panel p-5">
      <summary className="min-h-11 cursor-pointer py-2 text-lg font-bold">Add a review</summary>
      <form onSubmit={submit} className="mt-3 grid gap-3 sm:grid-cols-3">
        <label className="font-semibold">About<select name="subject" className={`${inputClass} mt-1`}>{places.map((item) => <option key={item.subject} value={item.subject}>{item.place}</option>)}</select></label>
        <label className="font-semibold">Guest name<input name="name" required maxLength={60} className={`${inputClass} mt-1`} /></label>
        <label className="font-semibold">Stars<select name="rating" defaultValue="5" className={`${inputClass} mt-1`}>{[5, 4, 3, 2, 1].map((item) => <option key={item}>{item}</option>)}</select></label>
        <label className="font-semibold sm:col-span-3">Their words<textarea name="body" required minLength={10} maxLength={1500} rows={3} className={`${inputClass} mt-1`} /></label>
        <PhotoInput value={photo} onChange={setPhoto} />
        <p className="sm:col-span-3">Only add words a real guest gave you.</p>
        <button type="submit" className={`${primaryButton} justify-self-start`}>Add review</button>
        {message && <p role="status" className="font-semibold sm:col-span-2">{message}</p>}
      </form>
    </details>
  );
};

export default AddReview;
