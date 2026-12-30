import { getContent } from '@/cms/content';
import { connection, insert } from '@/services/database';

const labels: Record<string, string> = {
  request: 'Request', name: 'Name', phone: 'Phone', email: 'Email', details: 'Details', dates: 'Dates', date: 'Date', guests: 'Guests', location: 'Location',
  businessName: 'Business', managerName: 'Manager', category: 'Category', registrationNumber: 'Registration', description: 'Description',
};
const labelFor = (name: string) => labels[name] ?? name.charAt(0).toUpperCase() + name.slice(1);

export const whatsappLink = (text: string) => {
  const number = getContent().contact.whatsapp;
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(text)}` : null;
};

// Goes to the database when there is one, otherwise to the owner's WhatsApp. Never claims more than happened.
export const sendEnquiry = async (form: string, data: FormData): Promise<{ sent: boolean; message: string }> => {
  const answers = Object.fromEntries([...data.entries()]
    .map(([name, value]) => [labelFor(name), String(value).trim().slice(0, 2000)])
    .filter(([, value]) => value));
  const link = whatsappLink([form, ...Object.entries(answers).map(([label, value]) => `${label}: ${value}`)].join('\n'));

  const database = connection();
  if (database) {
    try {
      await insert(database, 'enquiries', { form, answers });
      return { sent: true, message: 'Sent. We’ll reply using the contact details you gave.' };
    } catch {
      if (!link) return { sent: false, message: 'That didn’t send. Check your internet connection and try again.' };
    }
  }
  if (link) {
    // Opening in this tab still works where the browser blocks new ones.
    if (!window.open(link, '_blank')) window.location.assign(link);
    return { sent: false, message: 'WhatsApp is opening with your message. Press send there to finish.' };
  }
  return { sent: false, message: 'This form isn’t connected yet, so nothing was sent. Please check back soon.' };
};
