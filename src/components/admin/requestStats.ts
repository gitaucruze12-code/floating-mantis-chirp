import { requestLabel } from '@/data/requestTypes';

export type Status = 'new' | 'contacted' | 'in_progress' | 'won' | 'lost';
export interface Note { id: string; created_at: string; body: string }
export interface VisitorRequest {
  id: string; ref: number; created_at: string; type: string; about_path: string | null; about_name: string | null;
  name: string; phone: string | null; email: string | null; reply_by: string; answers: Record<string, string>;
  status: Status; follow_up_on: string | null; first_reply_at: string | null; closed_at: string | null; request_notes: Note[];
}

export const REQUEST_LIMIT = 1000;
export const requestQuery = `select=*,request_notes(*)&order=created_at.desc&limit=${REQUEST_LIMIT}`;

export const statusNames: Record<Status, string> = { new: 'New', contacted: 'Contacted', in_progress: 'In progress', won: 'Won', lost: 'Lost' };
export const localDay = (date = new Date()) => date.toLocaleDateString('en-CA'); // 2027-01-31
export const isOpen = (item: VisitorRequest) => item.status !== 'won' && item.status !== 'lost';
export const isDue = (item: VisitorRequest) => isOpen(item) && item.follow_up_on !== null && item.follow_up_on <= localDay();
export const reference = (item: VisitorRequest) => `ADV-${item.ref}`;
export const heading = (item: VisitorRequest) => [requestLabel(item.type), item.about_name].filter(Boolean).join(', ');

// Due first, then new, then the newest.
export const byUrgency = (a: VisitorRequest, b: VisitorRequest) =>
  Number(isDue(b)) - Number(isDue(a)) || Number(b.status === 'new') - Number(a.status === 'new') || b.created_at.localeCompare(a.created_at);

const median = (values: number[]) => {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
};

const count = (names: string[]) => {
  const totals = new Map<string, number>();
  names.forEach((name) => totals.set(name, (totals.get(name) ?? 0) + 1));
  return [...totals].map(([name, total]) => ({ name, total })).sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));
};

export const summarise = (all: VisitorRequest[], now = new Date()) => {
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const lastStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  // Compares with the same number of days last month, so an unfinished month is judged fairly.
  const lastSameDay = new Date(Math.min(lastStart.getTime() + (now.getTime() - monthStart.getTime()), monthStart.getTime()));
  const recentStart = new Date(now.getTime() - 90 * 86_400_000);
  const between = (from: Date, to: Date) => all.filter((item) => { const at = new Date(item.created_at); return at >= from && at < to; });
  const thisMonth = between(monthStart, new Date(now.getTime() + 86_400_000));
  const recent = between(recentStart, new Date(now.getTime() + 86_400_000));
  return {
    fresh: all.filter((item) => item.status === 'new').length,
    due: all.filter(isDue).length,
    open: all.filter(isOpen).length,
    month: thisMonth.length,
    lastMonth: between(lastStart, lastSameDay).length,
    won: all.filter((item) => item.status === 'won' && item.closed_at && new Date(item.closed_at) >= monthStart).length,
    replyHours: median(thisMonth.filter((item) => item.first_reply_at).map((item) => (Date.parse(item.first_reply_at!) - Date.parse(item.created_at)) / 3_600_000)),
    byType: count(recent.map((item) => requestLabel(item.type))),
    byListing: count(recent.flatMap((item) => item.about_name ?? [])).slice(0, 6),
  };
};

export const inWords = (hours: number) => {
  if (hours < 1) return `${Math.max(1, Math.round(hours * 60))} min`;
  if (hours < 48) { const whole = Math.round(hours); return `${whole} ${whole === 1 ? 'hour' : 'hours'}`; }
  return `${Math.round(hours / 24)} days`;
};

// Kenyan numbers are often written 07…, which WhatsApp doesn't accept.
export const whatsappNumber = (phone: string | null) => {
  const digits = (phone ?? '').replace(/\D/g, '').replace(/^00/, '').replace(/^0(?=[17]\d{8}$)/, '254');
  return /^[1-9]\d{9,14}$/.test(digits) ? digits : null;
};

// A cell that starts like a formula would run when the file is opened in Excel, so it is marked as text.
const cell = (value: string) => {
  const safe = /^[=+\-@\t\r]/.test(value) && !/^\+?[\d\s()-]+$/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
};

export const toSpreadsheet = (rows: VisitorRequest[]) => [
  ['Reference', 'Received', 'Type', 'About', 'Name', 'Phone', 'Email', 'Reply by', 'Status', 'Follow up on', 'Answers', 'Notes'],
  ...rows.map((item) => [
    reference(item), new Date(item.created_at).toLocaleString('en-GB'), requestLabel(item.type), item.about_name ?? '', item.name, item.phone ?? '', item.email ?? '', item.reply_by,
    statusNames[item.status], item.follow_up_on ?? '', Object.entries(item.answers).map(([label, answer]) => `${label}: ${answer}`).join('\n'), item.request_notes.map((note) => note.body).join('\n'),
  ]),
].map((row) => row.map(cell).join(',')).join('\r\n');
