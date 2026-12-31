import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CalendarDays, Database, PanelLeftClose, PanelLeftOpen, Users, ExternalLink, Gauge, Inbox, LayoutList, Loader2, LogOut, Palette, PanelsTopLeft, Star, Undo2 } from 'lucide-react';
import { toast } from 'sonner';
import { type Draft, getContent, normaliseContent, type SiteContent } from '@/cms/content';
import { readDraft, saveDraft } from '@/cms/draftStore';
import { loadPublished, publish, signIn } from '@/cms/github';
import { countChanges, mergeContent } from '@/cms/merge';
import { preparePicture } from '@/cms/pictures';
import { colourSettings } from '@/cms/theme';
import BrandLogo from '@/components/BrandLogo';
import { inputClass, primaryButton, quietButton } from '@/components/admin/controls';
import { signIn as signInOwner, TOKEN } from '@/components/admin/DatabaseGate';
import CalendarView from '@/components/admin/CalendarView';
import TeamView from '@/components/admin/TeamView';
import DatabaseView from '@/components/admin/DatabaseView';
import ListingsEditor from '@/components/admin/ListingsEditor';
import LookEditor from '@/components/admin/LookEditor';
import PageEditor from '@/components/admin/PageEditor';
import RequestsList from '@/components/admin/RequestsList';
import ReviewsList from '@/components/admin/ReviewsList';
import SummaryView from '@/components/admin/SummaryView';
import { AdminContext } from '@/components/admin/useAdmin';
import { isDemo, isLocal, startDemo, stopDemo } from '@/services/demoState';
import { connection, type Connection, request } from '@/services/database';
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

// "needs" is the permission a staff member must have. The owner sees everything.
const tabs = [
  { id: 'summary', label: 'Summary', icon: Gauge, view: SummaryView, needs: 'requests' },
  { id: 'requests', label: 'Requests', icon: Inbox, view: RequestsList, needs: 'requests' },
  { id: 'calendar', label: 'Calendar', icon: CalendarDays, view: CalendarView, needs: 'calendar' },
  { id: 'reviews', label: 'Reviews', icon: Star, view: ReviewsList, needs: 'reviews' },
  { id: 'listings', label: 'Listings', icon: LayoutList, view: ListingsEditor, needs: 'content' },
  { id: 'pages', label: 'Pages', icon: PanelsTopLeft, view: PageEditor, needs: 'content' },
  { id: 'look', label: 'Look', icon: Palette, view: LookEditor, needs: 'content' },
  { id: 'team', label: 'Team', icon: Users, view: TeamView, needs: 'owner' },
  { id: 'database', label: 'Database', icon: Database, view: DatabaseView, needs: 'owner' },
];

interface Access { role: 'owner' | 'staff'; permissions: string[] }
const NAV_STORE = 'adventra-admin-menu';

const Frame = ({ text, children }: { text: string; children: React.ReactNode }) => (
  <main className="grid min-h-screen lg:grid-cols-2" style={standardLook}>
    <div className="relative hidden bg-navy lg:block"><img src="/photos/dhow-sunset.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" /></div>
    <div className="grid place-items-center bg-page px-5 py-10 text-navy">
      <div className="w-full max-w-md">
        <BrandLogo className="h-14" />
        <h1 className="font-display mt-10 text-5xl leading-none">Run your site</h1>
        <p className="mt-3 text-lg leading-snug">{text}</p>
        {children}
      </div>
    </div>
  </main>
);

// The owner's everyday sign-in. The database checks the email and password.
const PasswordSignIn = ({ to, onToken, onUseKey }: { to: Connection; onToken: (token: string) => void; onUseKey: () => void }) => {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError('');
    try {
      onToken(await signInOwner(to, String(form.get('email')).trim(), String(form.get('password'))));
    } catch (problem) {
      setError(errorText(problem));
      setBusy(false);
    }
  };

  return (
    <Frame text="Sign in with your email and password.">
      <form onSubmit={submit} className="mt-7 space-y-4">
        {isLocal && <p>Test database: <strong>owner@local.test</strong>, password <strong>local-test</strong>.</p>}
        <label className="block font-semibold">Email<input name="email" type="email" required autoComplete="username" className={`${inputClass} mt-1`} /></label>
        <label className="block font-semibold">Password<input name="password" type="password" required autoComplete="current-password" className={`${inputClass} mt-1`} /></label>
        {error && <p role="alert" className="font-semibold text-[#A33D2C]">{error}</p>}
        <button type="submit" disabled={busy} className={`${primaryButton} w-full`}>{busy && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}Sign in</button>
      </form>
      <button type="button" onClick={onUseKey} className="mt-4 min-h-11 font-semibold underline underline-offset-4">Use your access key instead</button>
    </Frame>
  );
};

const KeySignIn = ({ text, onSignedIn, onSkip, keep = false }: { text: string; onSignedIn: (key: string) => void; onSkip?: () => void; keep?: boolean }) => {
  const [key, setKey] = useState('');
  const [remember, setRemember] = useState(keep);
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
    <Frame text={text}>
          <form onSubmit={submit} className="mt-7 space-y-4">
            <label className="block font-semibold">Access key
              <input type="password" autoComplete="current-password" value={key} onChange={(event) => setKey(event.target.value)} aria-describedby={error ? 'key-error' : undefined} className={`${inputClass} mt-1`} />
            </label>
            <label className="flex min-h-11 items-center gap-3"><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} className="h-5 w-5 accent-[#073B4C]" />Keep me signed in on this device</label>
            {error && <p id="key-error" role="alert" className="font-semibold text-[#A33D2C]">{error}</p>}
            <button type="submit" disabled={busy} className={`${primaryButton} w-full`}>{busy && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}{onSkip ? 'Save key' : 'Sign in'}</button>
          </form>
          {onSkip && <button type="button" onClick={onSkip} className={`${quietButton} mt-3 w-full`}>Skip for now</button>}
          <button type="button" onClick={startDemo} className={`${quietButton} mt-3 w-full`}>Look around with example data</button>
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
    </Frame>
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

const Workspace = ({ accessKey, access, onSignOut, onForgetKey }: { accessKey: string | null; access: Access; onSignOut: () => void; onForgetKey: () => void }) => {
  const allowed = tabs.filter((item) => access.role === 'owner' || access.permissions.includes(item.needs));
  const [menuOpen, setMenuOpen] = useState(() => localStorage.getItem(NAV_STORE) === 'open');
  const toggleMenu = () => { localStorage.setItem(NAV_STORE, menuOpen ? 'closed' : 'open'); setMenuOpen(!menuOpen); };
  const [work, setWork] = useState<Work | null>(null);
  const [problem, setProblem] = useState('');
  const [{ tab, focus }, setPlace] = useState({ tab: 'summary', focus: '' });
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
      // Looking around without a key: show the site as it is, and keep nothing.
      if (!accessKey) {
        const published = getContent();
        apply({ base: published, draft: { content: structuredClone(published), assets: {} } });
        return;
      }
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
    if (!work || !accessKey) return undefined;
    const timer = window.setTimeout(() => {
      saveDraft(work).catch(() => {
        if (storageWarned.current) return;
        storageWarned.current = true;
        toast.error('This browser can’t keep your draft. Publish before you close this tab.');
      });
    }, 400);
    return () => window.clearTimeout(timer);
  }, [work, accessKey]);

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
    if (!accessKey) return;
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

  const goTo = useCallback((next: string, nextFocus = '') => setPlace({ tab: next, focus: nextFocus }), []);
  const admin = useMemo(() => work && ({ draft: work.draft, base: work.base, change, addPicture, show: (src: string) => work.draft.assets[src] ?? src, goTo, focus }), [work, change, addPicture, goTo, focus]);

  if (!work || !admin) {
    return (
      <main className="grid min-h-screen place-items-center bg-page p-6 text-navy" style={standardLook}>
        {problem ? (
          <div className="max-w-md text-center"><p role="alert" className="text-lg font-semibold">{problem}</p><div className="mt-5 flex justify-center gap-3"><button type="button" onClick={load} className={primaryButton}>Try again</button><button type="button" onClick={onForgetKey} className={quietButton}>Use another key</button></div></div>
        ) : <p className="flex items-center gap-3 text-lg"><Loader2 className="animate-spin" aria-hidden="true" /> Opening your site</p>}
      </main>
    );
  }

  const changes = countChanges(work.base, work.draft.content);
  const current = allowed.find((item) => item.id === tab) ?? allowed[0];
  const View = current?.view;

  return (
    <AdminContext.Provider value={admin}>
      <div className="flex min-h-screen flex-col bg-page text-navy lg:h-screen lg:flex-row" style={standardLook}>
        <nav aria-label="Admin" hidden={!menuOpen} className={`${menuOpen ? 'flex' : 'hidden'} shrink-0 items-center gap-1 overflow-x-auto bg-navy p-2 text-white lg:w-52 lg:flex-col lg:items-stretch lg:p-4`}>
          <BrandLogo className="mb-8 mt-2 hidden !h-10 self-start lg:block" />
          {allowed.map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" onClick={() => { goTo(id); if (menuOpen) toggleMenu(); }} aria-current={current?.id === id ? 'page' : undefined} className={`flex min-h-12 shrink-0 items-center gap-3 rounded-lg px-4 font-semibold ${current?.id === id ? 'bg-gold text-ink' : 'hover:bg-white/10'}`}><Icon size={20} aria-hidden="true" />{label}</button>
          ))}
          <a href="/" target="_blank" rel="noreferrer" className="flex min-h-12 shrink-0 items-center gap-3 rounded-lg px-4 font-semibold hover:bg-white/10 lg:mt-auto"><ExternalLink size={20} aria-hidden="true" />View site</a>
          <button type="button" onClick={onSignOut} className="flex min-h-12 shrink-0 items-center gap-3 rounded-lg px-4 font-semibold hover:bg-white/10"><LogOut size={20} aria-hidden="true" />Sign out</button>
        </nav>
        <div className="flex min-w-0 flex-1 flex-col lg:min-h-0">
          <header className="sticky top-0 z-20 flex flex-wrap items-center justify-end gap-3 border-b border-navy/15 bg-page px-4 py-2">
            <button type="button" onClick={toggleMenu} aria-expanded={menuOpen} aria-label={menuOpen ? 'Hide the menu' : 'Show the menu'} title={menuOpen ? 'Hide the menu' : 'Show the menu'} className="grid h-11 w-11 place-items-center rounded-full hover:bg-sand">{menuOpen ? <PanelLeftClose size={22} /> : <PanelLeftOpen size={22} />}</button>
            <p role="status" className="mr-auto font-semibold">{!accessKey ? 'Looking around. Nothing here can be published.' : changes === 0 ? 'Everything is published' : `${changes} unpublished ${changes === 1 ? 'change' : 'changes'}`}</p>
            <button type="button" onClick={undo} disabled={undoCount === 0} className={quietButton}><Undo2 size={18} aria-hidden="true" /> Undo</button>
            <button type="button" onClick={publishNow} disabled={changes === 0 || publishing || !accessKey} title={accessKey ? undefined : 'Sign in with your access key to publish'} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gold px-7 font-bold text-ink hover:bg-gold-light disabled:opacity-50">{publishing && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}{publishing ? 'Publishing' : 'Publish'}</button>
          </header>
          <main className="min-w-0 flex-1 lg:min-h-0 lg:overflow-y-auto">{View ? <View /> : <p className="p-8 text-lg">You don’t have access to anything yet. Ask the owner to add it under Team.</p>}</main>
        </div>
      </div>
    </AdminContext.Provider>
  );
};

const readKey = () => sessionStorage.getItem(KEY_STORE) ?? localStorage.getItem(KEY_STORE);

const AdminDashboard = () => {
  // Set once the database is connected and published. Until then only the access key can sign in.
  const [database] = useState(() => (isDemo ? null : connection()));
  const [accessKey, setAccessKey] = useState(readKey);
  const [token, setToken] = useState(() => sessionStorage.getItem(TOKEN));
  const [keyInstead, setKeyInstead] = useState(false);
  const [signedInByKey, setSignedInByKey] = useState(false);
  const [skipped, setSkipped] = useState(false);

  const forgetKey = () => {
    sessionStorage.removeItem(KEY_STORE);
    localStorage.removeItem(KEY_STORE);
    setAccessKey(null);
    setSkipped(false);
  };
  const signOut = () => {
    // With a password to get back in, the publishing key can stay on this device.
    if (!database) forgetKey();
    sessionStorage.removeItem(TOKEN);
    setToken(null);
    setKeyInstead(false);
    setSignedInByKey(false);
    setSkipped(false);
    if (isDemo) stopDemo();
  };
  const keepToken = (value: string) => { sessionStorage.setItem(TOKEN, value); setToken(value); };
  const signedInWithKey = (value: string) => { setAccessKey(value); setSignedInByKey(true); };
  // What a password sign-in may open. A key or example data opens everything.
  const [granted, setGranted] = useState<Access | null>(null);
  useEffect(() => {
    if (!database || !token) { setGranted(null); return; }
    request<Access | null>(database, '/rest/v1/rpc/my_access', { method: 'POST', body: {}, token })
      .then((value) => { if (value) setGranted(value); else throw new Error('No access'); })
      .catch(() => { sessionStorage.removeItem(TOKEN); setToken(null); });
  }, [database, token]);
  const full: Access = { role: 'owner', permissions: [] };
  const access = database && token && !signedInByKey ? granted : full;
  const workspace = access
    ? <Workspace accessKey={accessKey} access={access} onSignOut={signOut} onForgetKey={forgetKey} />
    : <main className="grid min-h-screen place-items-center bg-page text-navy" style={standardLook}><Loader2 className="animate-spin" aria-label="Loading" /></main>;
  const keyText = 'Only someone with your access key can get in.';

  if (isDemo) return workspace;
  if (!database) {
    return accessKey ? workspace : <KeySignIn text={`${keyText} Email and password sign-in starts once your database is connected and published.`} onSignedIn={setAccessKey} />;
  }
  if (signedInByKey) return workspace;
  if (!token) {
    return keyInstead
      ? <KeySignIn text={keyText} onSignedIn={signedInWithKey} />
      : <PasswordSignIn to={database} onToken={keepToken} onUseKey={() => setKeyInstead(true)} />;
  }
  if (!accessKey && !skipped) {
    return <KeySignIn keep text="One more step, once on this device: paste your access key so you can publish changes." onSignedIn={setAccessKey} onSkip={() => setSkipped(true)} />;
  }
  return workspace;
};

export default AdminDashboard;
