import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Pencil, Plus, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';
import { getBaseListings, type ListingRecord, type SectionId } from '@/cms/content';
import { type FieldSpec, sections, type SectionSpec } from '@/cms/listingFields';
import { amenityIcon, amenityNames } from '@/data/amenities';
import { slugify } from '@/cms/pictures';
import { inputClass, PictureButton, primaryButton, quietButton } from '@/components/admin/controls';
import { useAdmin } from '@/components/admin/useAdmin';

interface Row { id: string; record: ListingRecord; isNew: boolean; isChanged: boolean; isHidden: boolean }

const choice = (option: string | [string, string]) => (typeof option === 'string' ? [option, option] : option);
const photosOf = (section: SectionSpec, record: ListingRecord) => ([] as string[]).concat((record[section.photoField] as string | string[] | undefined) ?? []);

const PhotosField = ({ field, value, onChange }: { field: FieldSpec; value: unknown; onChange: (value: unknown) => void }) => {
  const { show } = useAdmin();
  const many = field.kind === 'photos';
  const photos = ([] as string[]).concat((value as string | string[]) || []);
  const save = (next: string[]) => onChange(many ? next : next[0] ?? '');
  return (
    <div className="sm:col-span-2">
      <p className="mb-2 font-semibold">{field.label}{field.help && <span className="block text-sm font-normal text-[#4F6670]">{field.help}</span>}</p>
      <div className={many ? 'grid grid-cols-2 gap-3 md:grid-cols-4' : 'grid gap-3 sm:grid-cols-2'}>
        {photos.map((photo, index) => (
          <div key={photo} className="relative">
            <img src={show(photo)} alt={`Photo ${index + 1}`} className="aspect-[4/3] w-full rounded-xl object-cover" />
            {many && (
              <div className="absolute inset-x-2 top-2 flex gap-1">
                {index > 0 && <button type="button" aria-label={`Move photo ${index + 1} earlier`} title="Move earlier" onClick={() => save(photos.map((item, at) => (at === index - 1 ? photo : at === index ? photos[index - 1] : item)))} className="grid h-11 w-11 place-items-center rounded-full bg-ivory text-navy shadow"><ArrowLeft size={18} /></button>}
                {index < photos.length - 1 && <button type="button" aria-label={`Move photo ${index + 1} later`} title="Move later" onClick={() => save(photos.map((item, at) => (at === index + 1 ? photo : at === index ? photos[index + 1] : item)))} className="grid h-11 w-11 place-items-center rounded-full bg-ivory text-navy shadow"><ArrowRight size={18} /></button>}
                <button type="button" aria-label={`Remove photo ${index + 1}`} title="Remove" onClick={() => save(photos.filter((_, at) => at !== index))} className="ml-auto grid h-11 w-11 place-items-center rounded-full bg-ivory text-navy shadow"><X size={18} /></button>
              </div>
            )}
          </div>
        ))}
        <PictureButton label={many ? 'Add photos or GIFs' : photos.length ? 'Replace with a photo or GIF' : 'Add a photo or GIF'} multiple={many} onAdd={(paths) => save(many ? [...photos, ...paths] : paths)} className="aspect-[4/3] max-h-full flex-col" />
      </div>
    </div>
  );
};

const FieldInput = ({ field, value, onChange }: { field: FieldSpec; value: unknown; onChange: (value: unknown) => void }) => {
  if (field.kind === 'photo' || field.kind === 'photos') return <PhotosField field={field} value={value} onChange={onChange} />;

  if (field.kind === 'switch') {
    return <label className="flex min-h-11 items-center gap-3 font-semibold"><input type="checkbox" checked={Boolean(value)} onChange={(event) => onChange(event.target.checked)} className="h-5 w-5 accent-[#073B4C]" />{field.label}</label>;
  }
  if (field.kind === 'amenities') {
    const picked = (value as string[] | undefined) ?? [];
    return (
      <fieldset className="sm:col-span-2">
        <legend className="mb-2 font-semibold">{field.label}<span className="block text-sm font-normal text-[#4F6670]">{field.help}</span></legend>
        <div className="flex flex-wrap gap-2">
          {[...new Set([...amenityNames, ...picked])].map((name) => {
            const on = picked.includes(name);
            const Icon = amenityIcon(name);
            return <button key={name} type="button" aria-pressed={on} onClick={() => onChange(on ? picked.filter((item) => item !== name) : [...picked, name])} className={`flex min-h-11 items-center gap-2 rounded-full border px-4 font-semibold ${on ? 'border-navy bg-navy text-white' : 'border-navy/30 bg-ivory hover:border-navy'}`}><Icon size={18} aria-hidden="true" />{name}</button>;
          })}
        </div>
      </fieldset>
    );
  }
  if (field.kind === 'choices') {
    const picked = (value as string[] | undefined) ?? [];
    return (
      <fieldset className="sm:col-span-2">
        <legend className="mb-2 font-semibold">{field.label}</legend>
        <div className="flex flex-wrap gap-2">
          {field.options!.map(choice).map(([option, label]) => {
            const on = picked.includes(option);
            return <button key={option} type="button" aria-pressed={on} onClick={() => onChange(on ? picked.filter((item) => item !== option) : [...picked, option])} className={`min-h-11 rounded-full border px-5 font-semibold ${on ? 'border-navy bg-navy text-white' : 'border-navy/30 bg-ivory hover:border-navy'}`}>{label}</button>;
          })}
        </div>
      </fieldset>
    );
  }

  const wide = field.kind === 'long' || field.kind === 'lines';
  const common = { className: `${inputClass} mt-1`, required: field.required };
  return (
    <label className={`font-semibold ${wide ? 'sm:col-span-2' : ''}`}>
      {field.label}
      {field.help && <span className="block text-sm font-normal text-[#4F6670]">{field.help}</span>}
      {field.kind === 'choice' && <select {...common} value={String(value ?? '')} onChange={(event) => onChange(event.target.value)}>{field.options!.map(choice).map(([option, label]) => <option key={option} value={option}>{label}</option>)}</select>}
      {field.kind === 'long' && <textarea {...common} rows={4} value={String(value ?? '')} onChange={(event) => onChange(event.target.value)} />}
      {field.kind === 'lines' && <textarea {...common} rows={4} value={((value as string[] | undefined) ?? []).join('\n')} onChange={(event) => onChange(event.target.value.split('\n'))} />}
      {field.kind === 'number' && <input {...common} type="number" min={0} value={value === undefined ? '' : Number(value)} onChange={(event) => onChange(event.target.value === '' ? undefined : Number(event.target.value))} />}
      {field.kind === 'text' && <input {...common} value={String(value ?? '')} onChange={(event) => onChange(event.target.value)} />}
    </label>
  );
};

const missingField = (section: SectionSpec, record: ListingRecord) => {
  const missing = section.fields.find((field) => {
    const value = record[field.name];
    return field.required && (Array.isArray(value) ? value.length === 0 : value === undefined || String(value).trim() === '');
  });
  if (missing) return `Add ${missing.label.toLowerCase()} before saving.`;
  if (section.id === 'shop' && record.kind === 'product' && !record.price) return 'Add a price in KES before saving a product.';
  if (section.id === 'shop' && record.kind === 'service' && !record.priceLabel) return 'Add the price wording before saving a service.';
  return '';
};

const ListingForm = ({ section, row, onSave, onClose }: { section: SectionSpec; row?: Row; onSave: (record: ListingRecord) => void; onClose: () => void }) => {
  const [record, setRecord] = useState<ListingRecord>(() => row?.record
    ?? Object.fromEntries(section.fields.map((field) => [field.name, field.start ?? (/photos|lines|choices|amenities/.test(field.kind) ? [] : undefined)])));
  const [error, setError] = useState('');

  const save = (event: React.FormEvent) => {
    event.preventDefault();
    const tidy = Object.fromEntries(Object.entries(record).map(([key, value]) => [
      key, typeof value === 'string' ? value.trim() : Array.isArray(value) ? value.map((item) => String(item).trim()).filter(Boolean) : value,
    ]));
    const problem = missingField(section, tidy);
    setError(problem);
    if (!problem) onSave(tidy);
  };

  return (
    <form noValidate onSubmit={save} className="mx-auto max-w-4xl">
      <button type="button" onClick={onClose} className="inline-flex min-h-11 items-center gap-2 font-semibold"><ArrowLeft size={18} aria-hidden="true" /> All {section.label} listings</button>
      <h1 className="font-display mb-6 mt-2 text-4xl">{row ? `Edit ${String(row.record.name)}` : `Add a ${section.one}`}</h1>
      <div className="grid gap-5 rounded-xl bg-panel p-5 sm:grid-cols-2 sm:p-8">
        {section.fields.map((field) => <FieldInput key={field.name} field={field} value={record[field.name]} onChange={(value) => { setError(''); setRecord((current) => ({ ...current, [field.name]: value })); }} />)}
      </div>
      <div className="sticky bottom-0 flex flex-wrap items-center gap-3 bg-page py-4">
        <button type="submit" className={primaryButton}>Save listing</button>
        <button type="button" onClick={onClose} className={quietButton}>Cancel</button>
        {error && <p role="alert" className="font-semibold text-[#A33D2C]">{error}</p>}
      </div>
    </form>
  );
};

const ListingsEditor = () => {
  const { draft, change, show } = useAdmin();
  const [sectionId, setSectionId] = useState<SectionId>('property');
  const [editing, setEditing] = useState<Row | 'new' | null>(null);
  const section = sections.find((item) => item.id === sectionId)!;
  const { added = {}, changed = {}, hidden = {} } = draft.content.listings[sectionId] ?? {};
  const builtIn = getBaseListings(sectionId)?.items ?? [];

  const rows: Row[] = [
    ...Object.entries(added).reverse().map(([id, record]) => ({ id, record, isNew: true, isChanged: false, isHidden: Boolean(hidden[id]) })),
    ...builtIn.map((record) => {
      const id = String(record[section.idKey]);
      return { id, record: { ...record, ...changed[id] }, isNew: false, isChanged: Boolean(changed[id]), isHidden: Boolean(hidden[id]) };
    }),
  ];

  const edit = (action: (part: { added: Record<string, ListingRecord>; changed: Record<string, ListingRecord>; hidden: Record<string, true> }) => void) =>
    change((content) => {
      const part = { added: {}, changed: {}, hidden: {}, ...content.listings[sectionId] };
      action(part);
      content.listings[sectionId] = part;
    });

  // Changes one thing from the list, without opening the whole home.
  const quickSet = (row: Row, name: string, value: unknown) => edit((part) => {
    if (row.isNew) { part.added[row.id] = { ...part.added[row.id], [name]: value }; return; }
    const original = builtIn.find((item) => String(item[section.idKey]) === row.id)!;
    const differences = { ...part.changed[row.id], [name]: value };
    if (value === (original[name] ?? (name === 'status' ? 'Open' : false))) delete differences[name];
    if (Object.keys(differences).length) part.changed[row.id] = differences; else delete part.changed[row.id];
  });

  const save = (record: ListingRecord) => {
    if (editing === 'new') {
      const wanted = slugify(String(record.name)) || section.one;
      const taken = new Set(rows.map((row) => row.id));
      let id = wanted;
      for (let count = 2; taken.has(id); count += 1) id = `${wanted}-${count}`;
      const full = { ...section.fixed, ...record, [section.idKey]: id, ...(sectionId === 'safari' && { cardImage: record.image }) };
      edit((part) => { part.added[id] = full; });
    } else if (editing) {
      const { id, isNew } = editing;
      if (isNew) edit((part) => { part.added[id] = { ...record, ...(sectionId === 'safari' && { cardImage: record.image }) }; });
      else {
        const original = builtIn.find((item) => String(item[section.idKey]) === id)!;
        const differences = Object.fromEntries(section.fields
          .filter(({ name }) => JSON.stringify(record[name]) !== JSON.stringify(original[name]))
          .map(({ name }) => [name, record[name] ?? '']));
        edit((part) => { if (Object.keys(differences).length) part.changed[id] = differences; else delete part.changed[id]; });
      }
    }
    setEditing(null);
    toast.success(`${String(record.name)} saved. Publish to put it on the site.`);
  };

  if (editing) return <div className="p-4 sm:p-8"><ListingForm key={editing === 'new' ? 'new' : editing.id} section={section} row={editing === 'new' ? undefined : editing} onSave={save} onClose={() => setEditing(null)} /></div>;

  return (
    <div className="mx-auto max-w-6xl p-4 sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-4xl">Listings</h1>
        <button type="button" onClick={() => setEditing('new')} className={primaryButton}><Plus size={20} aria-hidden="true" /> Add a {section.one}</button>
      </div>
      <div role="group" aria-label="Section" className="mb-6 flex flex-wrap gap-2">
        {sections.map((item) => <button key={item.id} type="button" aria-pressed={item.id === sectionId} onClick={() => setSectionId(item.id)} className={`min-h-11 rounded-full border px-5 font-semibold ${item.id === sectionId ? 'border-navy bg-navy text-white' : 'border-navy/30 hover:border-navy'}`}>{item.label}</button>)}
      </div>
      <ul className="divide-y divide-navy/15 border-y border-navy/15">
        {rows.map((row) => {
          const name = String(row.record.name);
          return (
            <li key={row.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3">
              <img src={show(photosOf(section, row.record)[0] ?? '').replace(/w=\d+/, 'w=240')} alt="" loading="lazy" className={`h-16 w-20 shrink-0 rounded-lg bg-sand object-cover ${row.isHidden ? 'opacity-40' : ''}`} />
              <div className="min-w-0 flex-1 basis-40">
                <p className="truncate text-lg font-bold">{name}</p>
                <p className="text-sm text-[#4F6670]">{row.isHidden ? 'Hidden from the site' : row.isNew ? 'Added by you' : row.isChanged ? 'Edited by you' : 'On the site'}</p>
              </div>
              {sectionId === 'property' && (
                <>
                  <select aria-label={`Availability of ${name}`} value={String(row.record.status ?? 'Open')} onChange={(event) => quickSet(row, 'status', event.target.value)} className="min-h-11 rounded-full border border-navy/30 bg-ivory px-3 font-semibold">
                    <option value="Open">{row.record.purpose === 'Sale' ? 'Available' : 'Open for booking'}</option><option value="Booked">Booked</option><option value="Sold">Sold</option>
                  </select>
                  <label className="flex min-h-11 items-center gap-2 font-semibold"><input type="checkbox" checked={Boolean(row.record.onOffer)} onChange={(event) => quickSet(row, 'onOffer', event.target.checked)} className="h-5 w-5 accent-[#073B4C]" />On offer</label>
                </>
              )}
              <button type="button" onClick={() => setEditing(row)} aria-label={`Edit ${name}`} className={quietButton}><Pencil size={17} aria-hidden="true" /> Edit</button>
              <button type="button" onClick={() => edit((part) => { if (row.isHidden) delete part.hidden[row.id]; else part.hidden[row.id] = true; })} aria-label={`${row.isHidden ? 'Show' : 'Hide'} ${name}`} className={`${quietButton} min-w-28`}>{row.isHidden ? <Eye size={17} aria-hidden="true" /> : <EyeOff size={17} aria-hidden="true" />}{row.isHidden ? 'Show' : 'Hide'}</button>
              {row.isNew && <button type="button" aria-label={`Delete ${name}`} title="Delete" onClick={() => { edit((part) => { delete part.added[row.id]; delete part.hidden[row.id]; }); toast(`${name} deleted. Use Undo to bring it back.`); }} className="grid h-11 w-11 place-items-center rounded-full hover:bg-sand"><Trash2 size={18} /></button>}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ListingsEditor;
