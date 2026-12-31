import { connection, request } from '@/services/database';

// "end_date" is the day the guest leaves, so it is free for the next one.
export interface Taken { start_date: string; end_date: string }

export const takenDates = async (propertyId: string): Promise<Taken[]> => {
  const database = connection();
  if (!database) return [];
  return request<Taken[]>(database, `/rest/v1/bookings?select=start_date,end_date&property_id=eq.${encodeURIComponent(propertyId)}&order=start_date.asc&limit=500`);
};
