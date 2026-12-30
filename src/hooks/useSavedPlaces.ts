import { useState } from 'react';

const STORAGE_KEY = 'adventra-saved-places';

const readSaved = (): string[] => {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
};

// Saved places live in this browser only, until real accounts exist.
export const useSavedPlaces = () => {
  const [saved, setSaved] = useState<string[]>(readSaved);

  const toggleSaved = (path: string) => {
    const next = saved.includes(path) ? saved.filter((item) => item !== path) : [...saved, path];
    setSaved(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage can be blocked; the heart still works until the page closes.
    }
  };

  return { saved, toggleSaved };
};
