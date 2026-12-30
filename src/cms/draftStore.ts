// Keeps unpublished work on this device, so closing the tab loses nothing.
// IndexedDB is used because pictures are too large for localStorage.
import { type Draft, type SiteContent } from '@/cms/content';

export interface SavedDraft { base: SiteContent; draft: Draft }

const open = () => new Promise<IDBDatabase>((resolve, reject) => {
  const request = indexedDB.open('adventra-admin', 1);
  request.onupgradeneeded = () => request.result.createObjectStore('drafts');
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error);
});

const run = async <T,>(mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest<T>) => {
  const database = await open();
  try {
    return await new Promise<T>((resolve, reject) => {
      const transaction = database.transaction('drafts', mode);
      const request = action(transaction.objectStore('drafts'));
      transaction.oncomplete = () => resolve(request.result);
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    });
  } finally {
    database.close();
  }
};

export const readDraft = () => run<SavedDraft | undefined>('readonly', (store) => store.get('current')).catch(() => undefined);
export const saveDraft = (saved: SavedDraft) => run('readwrite', (store) => store.put(saved, 'current'));
