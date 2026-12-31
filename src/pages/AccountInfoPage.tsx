import React, { useRef, useState } from 'react';
import { Avatar } from '@/components/site/AccountMenu';
import AccountPage, { goldButton } from '@/components/site/AccountPage';
import { Field } from '@/components/site/RequestForm';
import { useVisitor, type Visitor } from '@/hooks/useVisitor';

const PHOTO_SIZE = 256;

// Crops a photo to a small square, so it fits in the browser's storage.
const squarePhoto = async (file: File) => {
  const bitmap = await createImageBitmap(file);
  const side = Math.min(bitmap.width, bitmap.height);
  const canvas = document.createElement('canvas');
  canvas.width = PHOTO_SIZE;
  canvas.height = PHOTO_SIZE;
  canvas.getContext('2d')!.drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, PHOTO_SIZE, PHOTO_SIZE);
  bitmap.close();
  return canvas.toDataURL('image/jpeg', 0.85);
};

const AccountForm = ({ visitor }: { visitor: Visitor }) => {
  const { saveVisitor } = useVisitor();
  const [details, setDetails] = useState(visitor);
  const [message, setMessage] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const set = (part: Partial<Visitor>) => { setMessage(''); setDetails((current) => ({ ...current, ...part })); };

  const addPhoto = async (file?: File) => {
    if (!file) return;
    try {
      set({ photo: await squarePhoto(file) });
    } catch {
      setMessage('That file can’t be opened as a picture. Use a JPG or PNG.');
    }
  };

  const save = (event: React.FormEvent) => {
    event.preventDefault();
    const tidy = { ...details, name: details.name.trim(), email: details.email.trim(), phone: details.phone?.trim() };
    if (!tidy.name) { setMessage('Add your name before saving.'); return; }
    setMessage(saveVisitor(tidy) ? 'Details saved.' : 'This browser is blocking storage, so your details weren’t saved.');
  };

  return (
    <form onSubmit={save} className="grid gap-5 rounded-2xl bg-panel p-6 sm:grid-cols-2 sm:p-10">
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <Avatar visitor={{ ...details, name: details.name.trim() || visitor.name }} className="h-20 w-20 text-3xl" />
        <button type="button" onClick={() => input.current?.click()} className="min-h-11 rounded-full border border-navy/40 px-5 font-semibold hover:border-navy">{details.photo ? 'Change photo' : 'Add a photo'}</button>
        {details.photo && <button type="button" onClick={() => set({ photo: undefined })} className="min-h-11 px-2 font-semibold underline underline-offset-4">Remove photo</button>}
        <input ref={input} type="file" accept="image/*" hidden onChange={(event) => { addPhoto(event.target.files?.[0]); event.target.value = ''; }} />
      </div>
      <Field label="Name" required autoComplete="name" value={details.name} onChange={(event) => set({ name: event.target.value })} />
      <Field label="Email" type="email" required autoComplete="email" value={details.email} onChange={(event) => set({ email: event.target.value })} />
      <Field label="Phone or WhatsApp" type="tel" autoComplete="tel" value={details.phone ?? ''} onChange={(event) => set({ phone: event.target.value })} />
      <p className="text-[#33505B] sm:col-span-2">Your details stay on this device. Signing out removes them.</p>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className={goldButton}>Save details</button>
        {message && <p role="status" className="font-semibold">{message}</p>}
      </div>
    </form>
  );
};

const AccountInfoPage = () => <AccountPage title="Account info">{(visitor) => <AccountForm visitor={visitor} />}</AccountPage>;

export default AccountInfoPage;
