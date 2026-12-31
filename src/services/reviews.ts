import { connection, insert, request } from '@/services/database';

export interface NewReview { subject: string; place: string; name: string; rating: number; body: string; photo?: string }
export interface Review extends NewReview { id: string; created_at: string; status: 'pending' | 'approved' }

const STORAGE_KEY = 'adventra-my-reviews';

// Reviews written on this device that nobody else can see yet.
export const ownReviews = (subject?: string): Review[] => {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(value) ? value.filter((item: Review) => !subject || item.subject === subject) : [];
  } catch {
    return [];
  }
};

// Without a subject, the newest reviews of every place.
export const publishedReviews = async (subject?: string): Promise<Review[]> => {
  const database = connection();
  if (!database) return [];
  const filter = subject ? `&subject=eq.${encodeURIComponent(subject)}` : '';
  return request<Review[]>(database, `/rest/v1/reviews?select=*&status=eq.approved${filter}&order=created_at.desc&limit=${subject ? 100 : 6}`);
};

// Returns where it ended up.
export const sendReview = async (review: NewReview): Promise<'database' | 'device'> => {
  const database = connection();
  if (database) {
    await insert(database, 'reviews', review);
    return 'database';
  }
  const kept: Review = { ...review, id: crypto.randomUUID(), created_at: new Date().toISOString(), status: 'pending' };
  localStorage.setItem(STORAGE_KEY, JSON.stringify([kept, ...ownReviews()]));
  return 'device';
};

export const deleteOwnReview = (id: string) => localStorage.setItem(STORAGE_KEY, JSON.stringify(ownReviews().filter((item) => item.id !== id)));
