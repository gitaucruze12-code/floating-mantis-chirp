import { createContext, useContext } from 'react';
import { type Draft, type SiteContent } from '@/cms/content';

export interface Admin {
  draft: Draft;
  base: SiteContent;
  change: (edit: (content: SiteContent) => void) => void;
  // Prepares a picture, keeps it with the draft and returns its future address.
  addPicture: (file: File) => Promise<string | undefined>;
  show: (src: string) => string;
  // Opens another tab. "focus" tells it what to show first.
  goTo: (tab: string, focus?: string) => void;
  focus: string;
}

export const AdminContext = createContext<Admin | null>(null);

export const useAdmin = () => {
  const admin = useContext(AdminContext);
  if (!admin) throw new Error('useAdmin needs AdminContext');
  return admin;
};
