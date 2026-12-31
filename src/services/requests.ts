import type { ReplyWay, RequestType } from '@/data/requestTypes';
import { connection, request } from '@/services/database';

export interface About { path: string; name: string }
export interface NewRequest {
  type: RequestType; name: string; phone: string; email: string; replyBy: ReplyWay; answers: Record<string, string>; about?: About;
}
export interface SentRequest { ref: string; type: string; about?: string; sentAt: string }

const STORAGE_KEY = 'adventra-my-requests';

// What this visitor has sent from this device, without their answers.
export const sentRequests = (): SentRequest[] => {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
};

// Returns the reference number. Throws a message for the visitor when nothing was sent.
export const sendRequest = async ({ type, name, phone, email, replyBy, answers, about }: NewRequest): Promise<string> => {
  const database = connection();
  if (!database) throw new Error('Requests aren’t open yet, so nothing was sent. Please check back soon.');
  let ref: string;
  try {
    ref = await request<string>(database, '/rest/v1/rpc/send_request', {
      method: 'POST',
      body: { p_type: type, p_name: name, p_phone: phone, p_email: email, p_reply_by: replyBy, p_answers: answers, p_about_path: about?.path ?? null, p_about_name: about?.name.slice(0, 120) ?? null },
    });
  } catch {
    throw new Error('That didn’t send. Your answers are still here, so check your internet connection and try again.');
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([{ ref, type, about: about?.name, sentAt: new Date().toISOString() }, ...sentRequests()].slice(0, 50)));
  } catch {
    // The request is already sent. Only the visitor's own list misses it.
  }
  return ref;
};
