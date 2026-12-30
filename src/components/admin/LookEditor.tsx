import React, { useRef } from 'react';
import { imageKey, type Theme } from '@/cms/content';
import { colourSettings, contrast } from '@/cms/theme';
import logo from '@/assets/adventra-logo.png';
import { ColourInput, FontSelect, PictureButton, quietButton } from '@/components/admin/controls';
import SitePreview from '@/components/admin/SitePreview';
import { useAdmin } from '@/components/admin/useAdmin';

const logoKey = imageKey(logo);

const LookEditor = () => {
  const { draft, change, show } = useAdmin();
  const frame = useRef<HTMLIFrameElement>(null);
  const { theme, images } = draft.content;
  const set = (key: keyof Theme, value?: string) => change((content) => {
    if (value) content.theme[key] = value; else delete content.theme[key];
  });
  const colour = (key: typeof colourSettings[number]['key']) => theme[key] ?? colourSettings.find((item) => item.key === key)!.standard;
  const hardToRead = (['page', 'panel', 'sand'] as const).some((key) => contrast(colour(key), colour('navy')) < 4.5);

  return (
    <div className="grid gap-4 p-4 lg:h-full lg:min-h-0 lg:grid-cols-[360px_minmax(0,1fr)]">
      <div className="space-y-8 rounded-xl bg-panel p-5 lg:overflow-y-auto">
        <section className="space-y-3">
          <h1 className="font-display text-3xl">Logo</h1>
          <div className="grid grid-cols-2 overflow-hidden rounded-xl">
            {['bg-page', 'bg-[#020617]'].map((tone) => <div key={tone} className={`${tone} grid h-24 place-items-center p-4`}><img src={show(images[logoKey] ?? logo)} alt="" className="max-h-full" /></div>)}
          </div>
          <PictureButton label="Replace logo" onAdd={([path]) => change((content) => { content.images[logoKey] = path; })} />
          <p className="text-sm text-[#4F6670]">A PNG with a see-through background looks best.</p>
          {images[logoKey] && <button type="button" className={quietButton} onClick={() => change((content) => { delete content.images[logoKey]; })}>Back to the original logo</button>}
        </section>
        <section className="space-y-4">
          <h2 className="font-display text-3xl">Fonts</h2>
          <FontSelect label="Headings" value={theme.headingFont} standard="Marcellus (standard)" onChange={(value) => set('headingFont', value)} />
          <FontSelect label="Everything else" value={theme.bodyFont} standard="Source Sans 3 (standard)" onChange={(value) => set('bodyFont', value)} />
        </section>
        <section className="space-y-4">
          <h2 className="font-display text-3xl">Colours</h2>
          {colourSettings.map((item) => <ColourInput key={item.key} label={item.label} help={item.help} value={theme[item.key]} standard={item.standard} onChange={(value) => set(item.key, value)} />)}
          {hardToRead && <p role="status" className="rounded-lg bg-ivory p-3 font-semibold text-[#A33D2C]">The main colour is hard to read on one of these backgrounds. Make the backgrounds lighter or the main colour darker.</p>}
        </section>
      </div>
      <div className="h-[70vh] lg:h-auto lg:min-h-0"><SitePreview page="/home" device="computer" frameRef={frame} /></div>
    </div>
  );
};

export default LookEditor;
