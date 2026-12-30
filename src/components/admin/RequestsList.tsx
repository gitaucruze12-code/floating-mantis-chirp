import React, { useState } from 'react';
import { quietButton } from '@/components/admin/controls';

interface Application { id: string; businessName: string; managerName: string; phone: string; email: string; category: string; location: string; description: string }
const STORE = 'adventraPartnerApplications';

const readApplications = (): Application[] => {
  try { return JSON.parse(localStorage.getItem(STORE) || '[]'); } catch { return []; }
};

const RequestsList = () => {
  const [applications, setApplications] = useState(readApplications);
  const remove = (id: string) => {
    const next = applications.filter((item) => item.id !== id);
    localStorage.setItem(STORE, JSON.stringify(next));
    setApplications(next);
  };

  return (
    <div className="mx-auto max-w-4xl p-4 sm:p-8">
      <h1 className="font-display text-4xl">Partner requests</h1>
      <p className="mt-2 max-w-2xl rounded-lg bg-sand p-4">The partner form isn’t connected to a message service yet. Only requests filled in on this device appear here, so ask partners to contact you directly for now.</p>
      <ul className="mt-6 divide-y divide-navy/15 border-y border-navy/15">
        {applications.map((item) => (
          <li key={item.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
            <div>
              <p className="text-lg font-bold">{item.businessName}</p>
              <p>{item.category}, {item.location}</p>
              <p className="text-[#4F6670]">{item.managerName}, {item.phone}, {item.email}</p>
              {item.description && <p className="mt-1">{item.description}</p>}
            </div>
            <button type="button" className={quietButton} onClick={() => remove(item.id)}>Mark reviewed</button>
          </li>
        ))}
        {applications.length === 0 && <li className="py-6">No requests on this device.</li>}
      </ul>
    </div>
  );
};

export default RequestsList;
