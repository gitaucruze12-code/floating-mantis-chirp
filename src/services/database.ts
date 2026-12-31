import { getContent } from '@/cms/content';
import { DEMO, isDemo, isLocal, LOCAL } from '@/services/demoState';

// Talks to the Supabase database set up with supabase/schema.sql.
// The rules inside the database decide what each person may read or change.

export class DatabaseError extends Error {
  constructor(message: string, readonly status: number) { super(message); }
}

export interface Connection { url: string; key: string }

export const connection = (): Connection | null => {
  if (isDemo) return DEMO;
  if (isLocal) return LOCAL;
  const { url, key } = getContent().database;
  return url && key ? { url, key } : null;
};

const TIME_LIMIT = 12000;

export const request = async <T>(to: Connection, path: string, { method = 'GET', body, token, prefer }: {
  method?: string; body?: unknown; token?: string; prefer?: string;
} = {}): Promise<T> => {
  if (isDemo) return await (await import('@/services/demo')).answerDemo(path, method, body) as T;
  let response: Response;
  try {
    response = await fetch(`${to.url}${path}`, {
      method,
      cache: 'no-store',
      signal: AbortSignal.timeout?.(TIME_LIMIT),
      headers: {
        apikey: to.key,
        ...(token && { Authorization: `Bearer ${token}` }),
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
        ...(prefer && { Prefer: prefer }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new DatabaseError('Can’t reach the database. Check your internet connection and try again.', 0);
  }
  if (!response.ok) {
    throw new DatabaseError(response.status === 401 || response.status === 403
      ? 'The database didn’t allow that. Sign in again.'
      : `The database couldn’t finish that (code ${response.status}). Try again in a minute.`, response.status);
  }
  const text = await response.text();
  return (text ? JSON.parse(text) : null) as T;
};

// Visitors can't read back what they send, so nothing is returned.
export const insert = (to: Connection, table: 'reviews', row: object) =>
  request<null>(to, `/rest/v1/${table}`, { method: 'POST', body: row, prefer: 'return=minimal' });

// Checks what the owner pasted. Returns the problem, or an empty string.
export const connectionProblem = ({ url, key }: Connection) => {
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)) return 'The address should look like https://yourproject.supabase.co';
  if (key.startsWith('sb_secret_')) return 'That is the secret key. Never put it here. Use the publishable key.';
  if (key.startsWith('sb_publishable_')) return '';
  try {
    const { role } = JSON.parse(atob(key.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return role === 'anon' ? '' : 'That is a secret key. Never put it here. Use the publishable or anon key.';
  } catch {
    return 'The key should start with sb_publishable_ (or be the older “anon public” key).';
  }
};
