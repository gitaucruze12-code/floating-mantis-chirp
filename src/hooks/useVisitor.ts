import { useSyncExternalStore } from 'react';

export interface Visitor { name: string; email: string; phone?: string; photo?: string }

const STORAGE_KEY = 'adventra-visitor';
const CHANGED = 'adventra-visitor-changed';

const readRaw = () => {
  try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
};

let lastRaw: string | null = null;
let lastVisitor: Visitor | null = null;

const read = (): Visitor | null => {
  const raw = readRaw();
  if (raw === lastRaw) return lastVisitor;
  lastRaw = raw;
  try {
    const value = JSON.parse(raw ?? 'null');
    lastVisitor = typeof value?.name === 'string' && typeof value?.email === 'string' ? value : null;
  } catch {
    lastVisitor = null;
  }
  return lastVisitor;
};

const subscribe = (update: () => void) => {
  window.addEventListener('storage', update);
  window.addEventListener(CHANGED, update);
  return () => {
    window.removeEventListener('storage', update);
    window.removeEventListener(CHANGED, update);
  };
};

// Returns false when the browser refuses to store it.
const write = (visitor: Visitor | null) => {
  try {
    if (visitor) localStorage.setItem(STORAGE_KEY, JSON.stringify(visitor));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    return false;
  }
  window.dispatchEvent(new Event(CHANGED));
  return true;
};

// The visitor's details live in this browser only, until a real account service is connected.
// There is no password, because nothing could check it yet.
export const useVisitor = () => ({
  visitor: useSyncExternalStore(subscribe, read),
  saveVisitor: (visitor: Visitor) => write(visitor),
  signOut: () => write(null),
});
