import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Monitor, MousePointerClick, RotateCcw, Smartphone } from 'lucide-react';
import { pageKey, type SiteContent, type TextStyle } from '@/cms/content';
import type { PageItem, PreviewMessage } from '@/cms/preview';
import { ColourInput, FontSelect, inputClass, PictureButton, quietButton } from '@/components/admin/controls';
import SitePreview, { type Device } from '@/components/admin/SitePreview';
import { useAdmin } from '@/components/admin/useAdmin';
import { linkGroups, safeLink } from '@/data/linkTargets';

const pages = [
  ['/', 'Landing page'], ['/home', 'Home'], ['/category/accommodation', 'Property & Stay'],
  ['/category/safari', 'Safari & Blue'], ['/category/bars', 'Vibe'], ['/category/restaurants', 'Tasty'],
  ['/category/shops', 'Shop Local'], ['/category/local', 'Heart & Culture'], ['/blog', 'Blog'], ['/about', 'About us'],
  ['/directory', 'Directory'], ['/contact', 'Contact us'], ['/advertise', 'List your business'], ['/download', 'Partner downloads'],
  ['/dashboard', 'Saved places'], ['/profile', 'Profile'], ['/pulse', 'Pulse'], ['/terms', 'Terms'], ['/privacy', 'Privacy'],
];

type Table = 'text' | 'images' | 'styles' | 'links';
const own = (table: object, key: string) => Object.prototype.hasOwnProperty.call(table, key);

const ItemEditor = ({ item, page, onClose }: { item: PageItem; page: string; onClose: () => void }) => {
  const { draft, change, show } = useAdmin();
  const { content } = draft;
  const words = [...new Set([...(item.alt ? [item.alt] : []), ...item.texts])];
  const keys: Array<[Table, string]> = [
    ...words.flatMap((text): Array<[Table, string]> => [['text', text], ['styles', text]]),
    ...(item.image ? [['images', item.image] as [Table, string]] : []),
    ...(item.link ? [['links', item.link] as [Table, string]] : []),
  ];
  const [onlyHere, setOnlyHere] = useState(() => keys.some(([table, key]) => own(content[table] ?? {}, pageKey(page, key))));
  const at = (key: string) => (onlyHere ? pageKey(page, key) : key);

  const get = <T,>(table: Record<string, T>, key: string): T | undefined => table[pageKey(page, key)] ?? table[key];
  const set = (table: Table, key: string, value: unknown) => change((next) => {
    next.links ??= {};
    const target = next[table] as Record<string, unknown>;
    if (value === undefined) { delete target[at(key)]; delete target[pageKey(page, key)]; } else target[at(key)] = value;
  });

  const moveTo = (here: boolean) => {
    setOnlyHere(here);
    change((next: SiteContent) => {
      next.links ??= {};
      for (const [table, key] of keys) {
        const target = next[table] as Record<string, unknown>;
        const [from, to] = here ? [key, pageKey(page, key)] : [pageKey(page, key), key];
        if (own(target, from)) { target[to] = target[from]; delete target[from]; }
      }
    });
  };

  const styleKey = item.texts[0];
  const style: TextStyle = (styleKey && get(content.styles, styleKey)) || {};
  const setStyle = (part: TextStyle) => {
    const next = Object.fromEntries(Object.entries({ ...style, ...part }).filter(([, value]) => value !== undefined));
    set('styles', styleKey, Object.keys(next).length ? next : undefined);
  };
  const changed = keys.some(([table, key]) => own(content[table] ?? {}, key) || own(content[table] ?? {}, pageKey(page, key)));
  const link = item.link ? get(content.links ?? {}, item.link) : undefined;
  const groups = item.link ? linkGroups(content) : [];
  const listed = !link || groups.some((group) => group.options.some(([path]) => path === link));
  const replacement = item.image && get(content.images, item.image);

  return (
    <div className="space-y-6">
      <button type="button" onClick={onClose} className="inline-flex min-h-11 items-center gap-2 font-semibold"><ArrowLeft size={18} aria-hidden="true" /> Everything on this page</button>

      {item.image && (
        <section className="space-y-3">
          <h2 className="font-display text-2xl">Picture</h2>
          <img src={show(replacement ?? item.shown ?? '')} alt="" className="max-h-56 w-full rounded-xl bg-navy/80 object-contain" />
          <PictureButton label="Replace with a picture or GIF" onAdd={([path]) => set('images', item.image!, path)} />
          {item.alt && (
            <label className="block font-semibold">Description for blind visitors and Google
              <input className={`${inputClass} mt-1`} value={get(content.text, item.alt) ?? item.alt} onChange={(event) => set('text', item.alt!, event.target.value)} />
            </label>
          )}
        </section>
      )}

      {item.link && (
        <section className="space-y-3">
          <h2 className="font-display text-2xl">Button goes to</h2>
          <select aria-label="Button goes to" value={listed ? link ?? '' : 'other'} onChange={(event) => set('links', item.link!, event.target.value === 'other' ? 'https://' : event.target.value || undefined)} className={inputClass}>
            <option value="">Same as it came ({item.to})</option>
            {groups.map((group) => <optgroup key={group.label} label={group.label}>{group.options.map(([path, name]) => <option key={path} value={path}>{name}</option>)}</optgroup>)}
            <option value="other">Another address</option>
          </select>
          {!listed && (
            <label className="block font-semibold">Address
              <input className={`${inputClass} mt-1`} value={link} onChange={(event) => set('links', item.link!, event.target.value)} />
              {!safeLink(link) && <span className="text-sm text-[#A33D2C]">Start with / or https://, or the button keeps its usual page.</span>}
            </label>
          )}
        </section>
      )}

      {item.texts.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-2xl">Text</h2>
          {[...new Set(item.texts)].map((text) => (
            <textarea key={text} aria-label={`Text, originally: ${text}`} rows={Math.min(8, Math.ceil(text.length / 34) + 1)} className={inputClass} value={get(content.text, text) ?? text} onChange={(event) => set('text', text, event.target.value)} />
          ))}
          <FontSelect label="Font" value={style.font} standard="Same as now" onChange={(font) => setStyle({ font })} />
          <div>
            <div className="flex min-h-11 items-center justify-between">
              <label htmlFor="text-size" className="font-semibold">Size {style.size ?? item.size}</label>
              {style.size && <button type="button" aria-label="Reset size" onClick={() => setStyle({ size: undefined })} className="min-h-11 px-2 text-sm font-semibold underline underline-offset-4">Reset</button>}
            </div>
            <input id="text-size" type="range" min={12} max={140} value={style.size ?? item.size ?? 16} onChange={(event) => setStyle({ size: Number(event.target.value) })} className="w-full accent-[#073B4C]" />
          </div>
          <ColourInput label="Text colour" value={style.color} standard="#073B4C" onChange={(color) => setStyle({ color })} />
        </section>
      )}

      <fieldset className="space-y-1 border-t border-navy/15 pt-4">
        <legend className="sr-only">Where to change it</legend>
        {[[false, 'Change it everywhere it appears'], [true, 'Change it on this page only']].map(([value, label]) => (
          <label key={String(label)} className="flex min-h-11 items-center gap-3"><input type="radio" name="scope" checked={onlyHere === value} onChange={() => moveTo(value as boolean)} className="h-5 w-5 accent-[#073B4C]" />{label}</label>
        ))}
      </fieldset>

      {changed && (
        <button type="button" className={quietButton} onClick={() => change((next) => {
          for (const [table, key] of keys) { delete next[table]?.[key]; delete next[table]?.[pageKey(page, key)]; }
        })}><RotateCcw size={18} aria-hidden="true" /> Back to the original</button>
      )}
    </div>
  );
};

const PageEditor = () => {
  const { draft, show } = useAdmin();
  const frame = useRef<HTMLIFrameElement>(null);
  const [page, setPage] = useState('/');
  const [current, setCurrent] = useState('/');
  const [device, setDevice] = useState<Device>('computer');
  const [browsing, setBrowsing] = useState(false);
  const [items, setItems] = useState<PageItem[]>([]);
  const [selected, setSelected] = useState<PageItem | null>(null);
  const [search, setSearch] = useState('');
  const shownPage = useRef('/');

  useEffect(() => {
    const listen = (event: MessageEvent<PreviewMessage>) => {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return;
      if (event.data.type === 'adventra:selected') { setSelected(event.data.item); setCurrent(event.data.page); }
      if (event.data.type === 'adventra:page') {
        setItems(event.data.items);
        setCurrent(event.data.page);
        if (shownPage.current !== event.data.page) setSelected(null);
        shownPage.current = event.data.page;
      }
    };
    window.addEventListener('message', listen);
    return () => window.removeEventListener('message', listen);
  }, []);

  const browse = (on: boolean) => {
    setBrowsing(on);
    if (on) setSelected(null);
    frame.current?.contentWindow?.postMessage({ type: 'adventra:browse', on }, window.location.origin);
  };

  const openPage = (path: string) => {
    setSelected(null);
    setItems([]);
    setCurrent(path);
    if (path === page) frame.current?.contentWindow?.location.assign(path);
    else setPage(path);
  };

  const { text, images } = draft.content;
  const now = (table: Record<string, string>, key: string) => table[pageKey(current, key)] ?? table[key];
  const needle = search.trim().toLowerCase();
  const pictures = [...new Map(items.filter((item) => item.image).map((item) => [item.image, item])).values()];
  const wording = [...new Map(items.filter((item) => item.texts.length).map((item) => [item.texts.join('\n'), item])).values()]
    .map((item) => ({ item, words: item.texts.map((part) => now(text, part) ?? part).join(' ') }))
    .filter(({ words }) => words.toLowerCase().includes(needle));
  const known = pages.some(([path]) => path === current);
  const segment = (on: boolean) => `inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-semibold ${on ? 'bg-navy text-white' : 'hover:bg-sand'}`;

  return (
    <div className="grid gap-4 p-4 lg:h-full lg:min-h-0 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="flex min-h-[70vh] flex-col gap-3 lg:min-h-0">
        <div className="flex flex-wrap items-center gap-3">
          <select aria-label="Page to edit" value={current} onChange={(event) => openPage(event.target.value)} className={`${inputClass} !w-auto min-w-44 font-semibold`}>
            {!known && <option value={current}>{current}</option>}
            {pages.map(([path, label]) => <option key={path} value={path}>{label}</option>)}
          </select>
          <div role="group" aria-label="Clicking the page" className="flex rounded-full border border-navy/25">
            <button type="button" aria-pressed={!browsing} onClick={() => browse(false)} className={segment(!browsing)}>Edit</button>
            <button type="button" aria-pressed={browsing} onClick={() => browse(true)} className={segment(browsing)}>Browse</button>
          </div>
          <div role="group" aria-label="Screen" className="ml-auto flex rounded-full border border-navy/25">
            <button type="button" aria-label="Computer" title="Computer" aria-pressed={device === 'computer'} onClick={() => setDevice('computer')} className={segment(device === 'computer')}><Monitor size={18} /></button>
            <button type="button" aria-label="Phone" title="Phone" aria-pressed={device === 'phone'} onClick={() => setDevice('phone')} className={segment(device === 'phone')}><Smartphone size={18} /></button>
          </div>
        </div>
        <div className="min-h-0 flex-1"><SitePreview page={page} device={device} frameRef={frame} onLoad={() => browse(browsing)} /></div>
      </div>

      <aside aria-label="Edit" className="rounded-xl bg-panel p-5 lg:overflow-y-auto">
        {selected ? <ItemEditor key={`${current} ${selected.image} ${selected.link} ${selected.texts.join()}`} item={selected} page={current} onClose={() => setSelected(null)} /> : (
          <div className="space-y-6">
            <p className="flex gap-3 text-lg leading-snug"><MousePointerClick size={24} className="mt-0.5 shrink-0 text-[#7A5410]" aria-hidden="true" />{browsing ? 'Click links to move around the site. Switch to Edit to change things.' : 'Click any picture or words on the page to change them.'}</p>
            {pictures.length > 0 && (
              <section>
                <h2 className="font-display mb-3 text-2xl">Pictures on this page</h2>
                <div className="grid grid-cols-3 gap-2">
                  {pictures.map((item) => (
                    <button key={item.image} type="button" onClick={() => setSelected({ ...item, texts: [] })} aria-label={`Change picture${item.alt ? `: ${item.alt}` : ''}`} className="aspect-square overflow-hidden rounded-lg bg-navy/80 ring-navy hover:ring-2">
                      <img src={show(now(images, item.image!) ?? item.shown!)} alt="" loading="lazy" className={`h-full w-full ${item.image!.includes('logo') ? 'object-contain p-2' : 'object-cover'}`} />
                    </button>
                  ))}
                </div>
              </section>
            )}
            <section>
              <h2 className="font-display mb-3 text-2xl">Words on this page</h2>
              <input type="search" aria-label="Find words on this page" placeholder="Find words" value={search} onChange={(event) => setSearch(event.target.value)} className={inputClass} />
              <ul className="mt-2 divide-y divide-navy/15">
                {wording.map(({ item, words }) => <li key={item.texts.join('\n')}><button type="button" onClick={() => setSelected({ texts: item.texts, size: item.size, link: item.link, to: item.to })} className="line-clamp-2 min-h-11 w-full py-2 text-left leading-snug hover:underline">{words}</button></li>)}
                {items.length > 0 && wording.length === 0 && <li className="py-3">No words match “{search}”.</li>}
              </ul>
            </section>
          </div>
        )}
      </aside>
    </div>
  );
};

export default PageEditor;
