import React, { useId, useRef, useState } from 'react';
import { ImagePlus, Loader2 } from 'lucide-react';
import { fontFamily, fonts } from '@/cms/fonts';
import { useAdmin } from '@/components/admin/useAdmin';

export const inputClass = 'block min-h-11 w-full rounded-lg border border-navy/30 bg-ivory px-3 py-2 text-base text-navy';
export const primaryButton = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-navy px-6 font-semibold text-white hover:bg-[#0B5269] disabled:opacity-50';
export const quietButton = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-navy/30 px-5 font-semibold hover:border-navy disabled:opacity-40';

// Opens the file picker, and accepts pictures dropped on it.
export const PictureButton = ({ label, onAdd, multiple = false, className = '' }: {
  label: string; onAdd: (paths: string[]) => void; multiple?: boolean; className?: string;
}) => {
  const { addPicture } = useAdmin();
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);

  const add = async (files: FileList | null) => {
    const chosen = [...(files ?? [])].slice(0, multiple ? undefined : 1);
    if (!chosen.length) return;
    setBusy(true);
    const paths: string[] = [];
    for (const file of chosen) {
      const path = await addPicture(file);
      if (path) paths.push(path);
    }
    setBusy(false);
    if (paths.length) onAdd(paths);
  };

  return (
    <button
      type="button"
      disabled={busy}
      onClick={() => input.current?.click()}
      onDragOver={(event) => { event.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={(event) => { event.preventDefault(); setOver(false); add(event.dataTransfer.files); }}
      className={`flex min-h-14 w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-3 font-semibold ${over ? 'border-navy bg-sand' : 'border-navy/35 bg-ivory hover:border-navy'} ${className}`}
    >
      {busy ? <Loader2 size={20} className="animate-spin" aria-hidden="true" /> : <ImagePlus size={20} aria-hidden="true" />}
      {busy ? 'Preparing picture' : label}
      <input ref={input} type="file" accept="image/*" multiple={multiple} hidden onClick={(event) => event.stopPropagation()} onChange={(event) => { add(event.target.files); event.target.value = ''; }} />
    </button>
  );
};

export const FontSelect = ({ label, value, standard, onChange }: { label: string; value?: string; standard: string; onChange: (value?: string) => void }) => {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-semibold">{label}</label>
      <select id={id} value={value ?? ''} onChange={(event) => onChange(event.target.value || undefined)} className={inputClass} style={{ fontFamily: fontFamily(value) }}>
        <option value="">{standard}</option>
        {(['Elegant', 'Clean', 'Bold', 'Handwritten'] as const).map((kind) => (
          <optgroup key={kind} label={kind}>
            {fonts.filter((font) => font.kind === kind).map((font) => <option key={font.name}>{font.name}</option>)}
          </optgroup>
        ))}
      </select>
    </div>
  );
};

export const ColourInput = ({ label, help, value, standard, onChange }: { label: string; help?: string; value?: string; standard: string; onChange: (value?: string) => void }) => {
  const id = useId();
  return (
    <div className="flex items-center gap-3">
      <input id={id} type="color" value={value ?? standard} onChange={(event) => onChange(event.target.value)} className="h-11 w-14 shrink-0 cursor-pointer rounded-lg border border-navy/30 bg-ivory p-1" />
      <label htmlFor={id} className="min-w-0 flex-1 leading-snug"><span className="block font-semibold">{label}</span>{help && <span className="block text-sm text-[#4F6670]">{help}</span>}</label>
      {value && <button type="button" onClick={() => onChange(undefined)} aria-label={`Reset ${label.toLowerCase()}`} className="min-h-11 px-2 text-sm font-semibold underline underline-offset-4">Reset</button>}
    </div>
  );
};
