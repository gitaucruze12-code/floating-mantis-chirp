import { useEffect } from 'react';
import { isPreview } from '@/cms/content';
import { connection, request } from '@/services/database';
import { isDemo, isLocal } from '@/services/demoState';

const STORE = 'adventra-visitor';

// Counts page views for the admin summary. A failure is never shown to the visitor.
export const useVisitCount = (path: string) => {
  useEffect(() => {
    // Work on this computer must not add to the real numbers, and the admin is not a visit.
    if (isPreview || isDemo || (import.meta.env.DEV && !isLocal) || path.toLowerCase().startsWith('/admin')) return;
    const to = connection();
    if (!to) return;
    try {
      let visitor = localStorage.getItem(STORE);
      if (!visitor) { visitor = crypto.randomUUID(); localStorage.setItem(STORE, visitor); }
      request(to, '/rest/v1/rpc/track_view', { method: 'POST', body: { p_visitor: visitor, p_path: path.slice(0, 200) } }).catch(() => {});
    } catch {
      // Storage is blocked, so this visit is not counted.
    }
  }, [path]);
};
