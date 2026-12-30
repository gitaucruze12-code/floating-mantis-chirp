import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Database, ExternalLink, Inbox, LayoutList, Loader2, LogOut, Palette, PanelsTopLeft, Star, Undo2 } from 'lucide-react';
import { toast } from 'sonner';
import { type Draft, normaliseContent, type SiteContent } from '@/cms/content';
import { readDraft, saveDraft } from '@/cms/draftStore';
import { loadPublished, publish, signIn } from '@/cms/github';
import { countChanges, mergeContent } from '@/cms/merge';
import { preparePicture } from '@/cms/pictures';
import { colourSettings } from '@/cms/theme';
import BrandLogo from '@/components/BrandLogo';
import { inputClass, primaryButton, quietButton } from '@/components/admin/controls';
import DatabaseView from '@/components/admin/DatabaseView';
import ListingsEditor from '@/components/admin/ListingsEditor';
import LookEditor from '@/components/admin/LookEditor';
import PageEditor from '@/components/admin/PageEditor';
import RequestsList from '@/components/admin/RequestsList';
import ReviewsList from '@/components/admin/ReviewsList';
import { AdminContext } from '@/components/admin/useAdmin';
import { siteConfig } from '@/config/site';

const KEY_STORE = 'adventra-admin-key';
const NEW_KEY_PAGE = 'https://github.com/settings/personal-access-tokens/new';
const errorText = (error: unknown) => (error instanceof Error ? error.message : 'Something went wrong. Try again.');

// The admin keeps the standard look, so an unlucky colour choice can never make it unreadable.
const standardLook = {
  ...Object.fromEntries(colourSettings.map(({ key, standard }) => [`--c-${key}`, [1, 3, 5].map((at) => parseInt(standard.slice(at, at + 2), 16)).join(' ')])),
  '--font-heading': 'Marcellus, Georgia, serif',
  '--font-body': '"Source Sans 3", sans-serif',
  fontFamily: '"Source Sans 3", sans-serif',
} as React.CSSProperties;

const tabs = [
  { id: 'pages', label: 'Pages', icon: PanelsTopLeft, view: PageEditor },
  { id: 'listings', label: 'Listings', icon: LayoutList, view: ListingsEditor },
  { id: 'look', label: 'Look', icon: Palette, view: LookEditor },
  { id: 'reviews', label: 'Reviews', icon: Star, view: ReviewsList },
  { id: 'requests', label: 'Requests', icon: Inbox, view: RequestsList },
  { id: 'database', label: 'Database', icon: Database, view: DatabaseView },
];

const SignIn = ({ onSignedIn }: { onSignedIn: (key: string) => void }) => {
  const [key, setKey] = useState('');
  const [remember, setRemember] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const value = key.trim();
    if (!value) { setError('Paste your access key first.'); return; }
    setBusy(true);
    setError('');
    try {
      await signIn(value);
      (remember ? localStorage : sessionStorage).setItem(KEY_STORE, value);
      onSignedIn(value);
    } catch (problem) {
      setError(errorText(problem));
      setBusy(false);
    }
  };

  return (
    <main className="grid min-h-screen lg:grid-cols-2" style={standardLook}>
      <div className="relative hidden bg-navy lg:block"><img src="/photos/dhow-sunset.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" /></div>
      <div className="grid place-items-center bg-page px-5 py-10 text-navy">
        <div className="w-full max-w-md">
          <BrandLogo className="h-14" />
          <h1 className="font-display mt-10 text-5xl leading-none">Run your site</h1>
          <p className="mt-3 text-lg leading-snug">Change every picture, word, font and listing. Only someone with your access key can get in.</p>
          <form onSubmit={submit} className="mt-7 space-y-4">
            <label className="block font-semibold">Access key
              <input type="password" autoComplete="current-password" value={key} onChange={(event) => setKey(event.target.value)} aria-describedby={error ? 'key-error' : undefined} className={`${inputClass} mt-1`} />
            </label>
            <label className="flex min-h-11 items-center gap-3"><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} className="h-5 w-5 accent-[#073B4C]" />Keep me signed in on this device</label>
            {error && <p id="key-error" role="alert" className="font-semibold text-[#A33D2C]">{error}</p>}
            <button type="submit" disabled={busy} className={`${primaryButton} w-full`}>{busy && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}Sign in</button>
          </form>
          <details className="mt-8 border-t border-navy/20 pt-3">
            <summary className="min-h-11 cursor-pointer py-2 font-semibold">How to get a key (first time only)</summary>
            <ol className="list-decimal space-y-2 pl-5 pt-1 leading-snug">
              <li>Open <a href={NEW_KEY_PAGE} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4">GitHub’s new key page</a> and sign in.</li>
              <li>Name it “Adventra admin” and choose when it expires.</li>
              <li>Under Repository access, choose “Only select repositories”, then {siteConfig.repository.split('/')[1]}.</li>
              <li>Under Permissions, add Contents and set it to “Read and write”.</li>
              <li>Generate the key, copy it and paste it above. Keep it private, like a password.</li>
            </ol>
          </details>
        </div>
      </div>
    </main>
  );
};

interface Work { base: SiteContent; draft: Draft }

// Forgets local copies of pictures once the live site has them.
const dropPublishedPictures = async ({ base, draft }: Work): Promise<Work> => {
  const saved = JSON.stringify(base);
  const assets = { ...draft.assets };
  await Promise.all(Object.keys(assets).filter((path) => saved.includes(path)).map(async (path) => {
    const response = await fetch(path, { method: 'HEAD' }).catch(() => null);
    if (response?.ok && response.headers.get('content-type')?.startsWith('image/')) delete assets[path];
  }));
  return { base, draft: { ...draft, assets } };
};

const Workspace = ({ accessKey, onSignOut }: { accessKey: string; onSignOut: () => void }) => {
  const [work, setWork] = useState<Work | null>(null);
  const [problem, setProblem] = useState('');
  const [tab, setTab] = useState('pages');
  const [publishing, setPublishing] = useState(false);
  const [undoCount, setUndoCount] = useState(0);
  const latest = useRef<Work | null>(null);
  const history = useRef<Array<{ content: SiteContent; at: number }>>([]);
  const storageWarned = useRef(false);

  const apply = useCallback((next: Work) => {
    latest.current = next;
    // The preview reads this, then draws itself again.
    window.__adventraDraft = next.draft;
    document.querySelectorAll('iframe').forEach((frame) => frame.contentWindow?.__adventraRefresh?.());
    setWork(next);
  }, []);

  const load = useCallback(async () => {
    setProblem('');
    try {
      const [published, saved] = await Promise.all([loadPublished(accessKey), readDraft()]);
      apply(await dropPublishedPictures(saved
        ? { base: published, draft: { assets: saved.draft.assets, content: normaliseContent(mergeContent(saved.base, saved.draft.content, published)) } }
        : { base: published, draft: { content: structuredClone(published), assets: {} } }));
    } catch (error) {
      setProblem(errorText(error));
    }
  }, [accessKey, apply]);

  useEffect(() => {
    load();
    return () => { delete window.__adventraDraft; };
  }, [load]);

  useEffect(() => {
    if (!work) return undefined;
    const timer = window.setTimeout(() => {
      saveDraft(work).catch(() => {
        if (storageWarned.current) return;
        storageWarned.current = true;
        toast.error('This browser can’t keep your draft. Publish before you close this tab.');
      });
    }, 400);
    return () => window.clearTimeout(timer);
  }, [work]);

  const change = useCallback((edit: (content: SiteContent) => void) => {
    const current = latest.current;
    if (!current) return;
    const content = structuredClone(current.draft.content);
    edit(content);
    if (JSON.stringify(content) === JSON.stringify(current.draft.content)) return;
    // Quick typing counts as one step.
    const last = history.current[history.current.length - 1];
    if (last && Date.now() - last.at < 700) last.at = Date.now();
    else history.current = [...history.current.slice(-49), { content: current.draft.content, at: Date.now() }];
    setUndoCount(history.current.length);
    apply({ base: current.base, draft: { ...current.draft, content } });
  }, [apply]);

  const undo = () => {
    const step = history.current.pop();
    setUndoCount(history.current.length);
    if (step && latest.current) {
      apply({ base: latest.current.base, draft: { ...latest.current.draft, content: step.content } });
      // Listings are read when a page opens, so the preview has to open again.
      document.querySelectorAll('iframe').forEach((frame) => frame.contentWindow?.location.reload());
    }
  };

  const addPicture = useCallback(async (file: File) => {
    try {
      const { path, dataUrl } = await preparePicture(file);
      const current = latest.current!;
      apply({ base: current.base, draft: { ...current.draft, assets: { ...current.draft.assets, [path]: dataUrl } } });
      return path;
    } catch (error) {
      toast.error(errorText(error));
      return undefined;
    }
  }, [apply]);

  const publishNow = async () => {
    const sent = latest.current!;
    setPublishing(true);
    try {
      const content = await publish(accessKey, sent.base, sent.draft);
      // Keep anything changed while the upload was running.
      const now = latest.current!;
      apply({ base: content, draft: { assets: now.draft.assets, content: mergeContent(sent.draft.content, now.draft.content, content) } });
      history.current = [];
      setUndoCount(0);
      toast.success('Published to GitHub. Visitors see it once your hosting has rebuilt the site.');
    } catch (error) {
      toast.error(errorText(error), { duration: 10000 });
    } finally {
      setPublishing(false);
    }
  };

  const admin = useMemo(() => work && ({ draft: work.draft, base: work.base, change, addPicture, show: (src: string) => work.draft.assets[src] ?? src }), [work, change, addPicture]);

  if (!work || !admin) {
    return (
      <main className="grid min-h-screen place-items-center bg-page p-6 text-navy" style={standardLook}>
        {problem ? (
          <div className="max-w-md text-center"><p role="alert" className="text-lg font-semibold">{problem}</p><div className="mt-5 flex justify-center gap-3"><button type="button" onClick={load} className={primaryButton}>Try again</button><button type="button" onClick={onSignOut} className={quietButton}>Use another key</button></div></div>
        ) : <p className="flex items-center gap-3 text-lg"><Loader2 className="animate-spin" aria-hidden="true" /> Opening your site</p>}
      </main>
    );
  }

  const changes = countChanges(work.base, work.draft.content);
  const View = tabs.find((item) => item.id === tab)!.view;

  return (
    <AdminContext.Provider value={admin}>
      <div className="flex min-h-screen flex-col bg-page text-navy lg:h-screen lg:flex-row" style={standardLook}>
        <nav aria-label="Admin" className="flex shrink-0 items-center gap-1 overflow-x-auto bg-navy p-2 text-white lg:w-52 lg:flex-col lg:items-stretch lg:p-4">
          <BrandLogo className="mb-8 mt-2 hidden !h-10 self-start lg:block" />
          {tabs.map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" onClick={() => setTab(id)} aria-current={tab === id ? 'page' : undefined} className={`flex min-h-12 shrink-0 items-center gap-3 rounded-lg px-4 font-semibold ${tab === id ? 'bg-gold text-ink' : 'hover:bg-white/10'}`}><Icon size={20} aria-hidden="true" />{label}</button>
          ))}
          <a href="/" target="_blank" rel="noreferrer" className="flex min-h-12 shrink-0 items-center gap-3 rounded-lg px-4 font-semibold hover:bg-white/10 lg:mt-auto"><ExternalLink size={20} aria-hidden="true" />View site</a>
          <button type="button" onClick={onSignOut} className="flex min-h-12 shrink-0 items-center gap-3 rounded-lg px-4 font-semibold hover:bg-white/10"><LogOut size={20} aria-hidden="true" />Sign out</button>
        </nav>
        <div className="flex min-w-0 flex-1 flex-col lg:min-h-0">
          <header className="sticky top-0 z-20 flex flex-wrap items-center justify-end gap-3 border-b border-navy/15 bg-page px-4 py-2">
            <p role="status" className="mr-auto font-semibold">{changes === 0 ? 'Everything is published' : `${changes} unpublished ${changes === 1 ? 'change' : 'changes'}`}</p>
            <button type="button" onClick={undo} disabled={undoCount === 0} className={quietButton}><Undo2 size={18} aria-hidden="true" /> Undo</button>
            <button type="button" onClick={publishNow} disabled={changes === 0 || publishing} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gold px-7 font-bold text-ink hover:bg-gold-light disabled:opacity-50">{publishing && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}{publishing ? 'Publishing' : 'Publish'}</button>
          </header>
          <main className="min-w-0 flex-1 lg:min-h-0 lg:overflow-y-auto"><View /></main>
        </div>
      </div>
    </AdminContext.Provider>
  );
};

const AdminDashboard = () => {
  const [accessKey, setAccessKey] = useState(() => sessionStorage.getItem(KEY_STORE) ?? localStorage.getItem(KEY_STORE));
  const signOut = () => {
    sessionStorage.removeItem(KEY_STORE);
    localStorage.removeItem(KEY_STORE);
    setAccessKey(null);
  };
  return accessKey ? <Workspace accessKey={accessKey} onSignOut={signOut} /> : <SignIn onSignedIn={setAccessKey} />;
};

export default AdminDashboard;
