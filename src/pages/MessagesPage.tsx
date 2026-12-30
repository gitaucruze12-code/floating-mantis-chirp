import React from 'react';
import { Link } from 'react-router-dom';
import AccountPage, { goldButton } from '@/components/site/AccountPage';

const MessagesPage = () => (
  <AccountPage title="Messages">
    {() => (
      <div className="rounded-2xl bg-panel px-6 py-10 text-center">
        <h2 className="font-display text-3xl">No messages yet</h2>
        <p className="mx-auto mb-6 mt-2 max-w-md text-lg leading-snug">Messages on Adventra aren’t open yet. Homes and bars with a WhatsApp button answer you there.</p>
        <Link to="/wageni" className={goldButton}>See homes on WhatsApp</Link>
      </div>
    )}
  </AccountPage>
);

export default MessagesPage;
