import React, { useCallback, useEffect, useState } from 'react';
import { inputClass, primaryButton, quietButton } from '@/components/admin/controls';
import DatabaseGate, { type Call } from '@/components/admin/DatabaseGate';
import { useAdmin } from '@/components/admin/useAdmin';

export const permissionNames: Record<string, string> = {
  requests: 'Requests', reviews: 'Reviews', calendar: 'Calendar', content: 'Listings, pages and look',
};

interface Member { user_id: string; email: string; role: 'owner' | 'staff'; permissions: string[] }

const Contact = () => {
  const { draft, change } = useAdmin();
  const contact = draft.content.contact;
  const set = (key: 'whatsapp' | 'phone' | 'email', value: string) => change((content) => { content.contact = { ...content.contact, [key]: value }; });
  return (
    <section className="space-y-3 rounded-xl bg-panel p-5">
      <h2 className="font-display text-2xl">How visitors reach you</h2>
      <p>The WhatsApp number is for the round button on every page, and the phone number for the call link on each home. Press Publish afterwards.</p>
      <div className="grid gap-4 sm:grid-cols-3">
        {([['whatsapp', 'WhatsApp number', '+254712345678'], ['phone', 'Phone number', '+254712345678'], ['email', 'Email', 'hello@example.com']] as const).map(([key, label, hint]) => (
          <label key={key} className="font-semibold">{label}<input value={contact[key] ?? ''} placeholder={hint} onChange={(event) => set(key, event.target.value)} className={`${inputClass} mt-1`} /></label>
        ))}
      </div>
    </section>
  );
};

const Team = ({ call }: { call: Call }) => {
  const [team, setTeam] = useState<Member[]>([]);
  const [email, setEmail] = useState('');
  const [picked, setPicked] = useState<string[]>(['requests']);
  const [message, setMessage] = useState('');

  const load = useCallback(async () => {
    try { setTeam(await call<Member[]>('/rest/v1/rpc/list_team', { method: 'POST', body: {} })); } catch (error) { setMessage((error as Error).message); }
  }, [call]);
  useEffect(() => { load(); }, [load]);

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage('');
    try {
      const found = await call<boolean>('/rest/v1/rpc/save_staff', { method: 'POST', body: { p_email: email, p_permissions: picked } });
      setMessage(found ? 'Saved.' : 'No user has that email yet. Add them in Supabase under Authentication, then Users.');
      if (found) { setEmail(''); await load(); }
    } catch (error) { setMessage((error as Error).message); }
  };

  return (
    <section className="space-y-4">
      <h2 className="font-display text-2xl">Who can use the admin</h2>
      <ul className="divide-y divide-navy/15 border-y border-navy/15">
        {team.map((member) => (
          <li key={member.user_id} className="flex flex-wrap items-center justify-between gap-3 py-3">
            <span><strong>{member.email}</strong><span className="block text-[#4F6670]">{member.role === 'owner' ? 'Owner, can do everything' : member.permissions.map((item) => permissionNames[item] ?? item).join(', ') || 'No access yet'}</span></span>
            {member.role === 'staff' && (
              <span className="flex gap-2">
                <button type="button" className={quietButton} onClick={() => { setEmail(member.email); setPicked(member.permissions); }}>Change</button>
                <button type="button" className={quietButton} onClick={async () => { if (!window.confirm(`Remove access for ${member.email}?`)) return; try { await call('/rest/v1/rpc/remove_staff', { method: 'POST', body: { p_user: member.user_id } }); await load(); } catch (error) { setMessage((error as Error).message); } }}>Remove</button>
              </span>
            )}
          </li>
        ))}
      </ul>
      <form onSubmit={save} className="space-y-3 rounded-xl bg-panel p-5">
        <label className="block max-w-sm font-semibold">Staff email<input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} className={`${inputClass} mt-1`} /></label>
        <fieldset><legend className="font-semibold">They may use</legend>
          <div className="flex flex-wrap gap-x-6">{Object.entries(permissionNames).map(([key, label]) => (
            <label key={key} className="flex min-h-11 items-center gap-2"><input type="checkbox" checked={picked.includes(key)} onChange={(event) => setPicked(event.target.checked ? [...picked, key] : picked.filter((item) => item !== key))} className="h-5 w-5 accent-[#073B4C]" />{label}</label>
          ))}</div>
        </fieldset>
        <p className="text-[#4F6670]">Publishing changes to the site also needs the GitHub access key. Give it only to people you trust with the whole site.</p>
        <button type="submit" className={primaryButton}>Save access</button>
        {message && <p role="status" className="font-semibold">{message}</p>}
      </form>
    </section>
  );
};

const TeamView = () => (
  <div className="mx-auto max-w-4xl space-y-8 p-4 sm:p-8">
    <h1 className="font-display text-4xl">Team and contact</h1>
    <Contact />
    <DatabaseGate offline={<p className="rounded-lg bg-sand p-4 text-lg">Connect the database to add staff.</p>}>
      {(call) => <Team call={call} />}
    </DatabaseGate>
  </div>
);

export default TeamView;
