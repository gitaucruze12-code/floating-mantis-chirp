import React, { useCallback, useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { inputClass, primaryButton, quietButton } from '@/components/admin/controls';
import { getContent } from '@/cms/content';
import { useAdmin } from '@/components/admin/useAdmin';
import { DEMO, isDemo, isLocal, LOCAL } from '@/services/demoState';
import { type Connection, DatabaseError, request } from '@/services/database';

export const TOKEN = 'adventra-database-token';

export type Call = <T>(path: string, options?: { method?: string; body?: unknown; prefer?: string }) => Promise<T>;

export const signIn = async (to: Connection, email: string, password: string) => {
  let token: string;
  try {
    ({ access_token: token } = await request<{ access_token: string }>(to, '/auth/v1/token?grant_type=password', { method: 'POST', body: { email, password } }));
  } catch (error) {
    if (error instanceof DatabaseError && error.status === 400) throw new Error('That email and password don’t match a user in your database.');
    throw error;
  }
  if (!await request<boolean>(to, '/rest/v1/rpc/is_admin', { method: 'POST', body: {}, token })) throw new Error('This user isn’t the owner. Run the setup code again with this email.');
  return token;
};

const SignIn = ({ to, onToken }: { to: Connection; onToken: (token: string) => void }) => {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError('');
    try {
      onToken(await signIn(to, String(form.get('email')).trim(), String(form.get('password'))));
    } catch (problem) {
      setError((problem as Error).message);
      setBusy(false);
    }
  };
  return (
    <form onSubmit={submit} className="max-w-md space-y-4 rounded-xl bg-panel p-6">
      <h2 className="font-display text-2xl">Open your database</h2>
      {isLocal && <p>Test database. Email <strong>owner@local.test</strong>, password <strong>local-test</strong>.</p>}
      <label className="block font-semibold">Email<input name="email" type="email" required autoComplete="username" className={`${inputClass} mt-1`} /></label>
      <label className="block font-semibold">Database password<input name="password" type="password" required autoComplete="current-password" className={`${inputClass} mt-1`} /></label>
      {error && <p role="alert" className="font-semibold text-[#A33D2C]">{error}</p>}
      <button type="submit" disabled={busy} className={primaryButton}>{busy && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}Sign in</button>
    </form>
  );
};

// Asks the owner to sign in to the database before showing what is private in it.
const DatabaseGate = ({ offline, children }: { offline: React.ReactNode; children: (call: Call) => React.ReactNode }) => {
  const drafted = useAdmin().draft.content.database;
  // The copy on GitHub may not have the database yet, so fall back to the one this site runs with.
  const saved = drafted.url ? drafted : getContent().database;
  const { url, key } = isDemo ? DEMO : isLocal ? LOCAL : saved;
  const [token, setToken] = useState(() => (isDemo ? DEMO.key : sessionStorage.getItem(TOKEN)));

  const keep = (value: string | null) => {
    if (value) sessionStorage.setItem(TOKEN, value); else sessionStorage.removeItem(TOKEN);
    setToken(value);
  };
  const call: Call = useCallback(async (path, options) => {
    try {
      return await request({ url: url!, key: key! }, path, { ...options, token: token! });
    } catch (error) {
      // The sign-in lasts about an hour.
      if (error instanceof DatabaseError && (error.status === 401 || error.status === 403)) keep(null);
      throw error;
    }
  }, [url, key, token]);

  if (!url || !key) return <>{offline}</>;
  if (!token) return <SignIn to={{ url, key }} onToken={keep} />;
  return <>{children(call)}</>;
};

// Loads rows, and lets a list change or remove one.
export const useRows = <T extends { id: string }>(call: Call, table: 'reviews' | 'requests' | 'bookings', query = 'select=*&order=created_at.desc&limit=500') => {
  const [rows, setRows] = useState<T[] | null>(null);
  const [problem, setProblem] = useState('');

  const load = useCallback(async () => {
    setProblem('');
    try { setRows(await call<T[]>(`/rest/v1/${table}?${query}`)); } catch (error) { setProblem((error as Error).message); }
  }, [call, table, query]);
  useEffect(() => { load(); }, [load]);

  const run = async (method: string, id: string, body?: object) => {
    setProblem('');
    try {
      // The answer includes what the database filled in itself, such as when a request was closed.
      const saved = await call<T[]>(`/rest/v1/${table}?id=eq.${id}`, { method, body, prefer: 'return=representation' });
      if (!saved?.length) throw new Error('That wasn’t saved, because it is no longer in the database. Refresh the page.');
      setRows((now) => now && (body ? now.map((row) => (row.id === id ? { ...row, ...saved[0] } : row)) : now.filter((row) => row.id !== id)));
      return true;
    } catch (error) { setProblem((error as Error).message); return false; }
  };
  return { rows, setRows, problem, setProblem, load, update: (id: string, body: object) => run('PATCH', id, body), remove: (id: string) => run('DELETE', id) };
};

export const RowsStatus = ({ problem, loading, onRetry }: { problem: string; loading: boolean; onRetry: () => void }) => {
  if (problem) return <div className="mb-4 flex flex-wrap items-center gap-4"><p role="alert" className="font-semibold text-[#A33D2C]">{problem}</p><button type="button" onClick={onRetry} className={quietButton}>Try again</button></div>;
  return loading ? <p className="flex items-center gap-3"><Loader2 className="animate-spin" aria-hidden="true" /> Loading</p> : null;
};

export default DatabaseGate;
