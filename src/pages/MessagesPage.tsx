import React from 'react';
import { Link } from 'react-router-dom';
import AccountPage, { goldButton } from '@/components/site/AccountPage';

const MessagesPage = () => (
  <AccountPage title="Messages">
    {() => (
      <div className="rounded-2xl bg-panel px-6 py-10 text-center">
        <h2 className="font-display text-3xl">No messages yet</h2>
        <p className="mx-auto mb-6 mt-2 max-w-md text-lg leading-snug">We answer by phone, WhatsApp or email, whichever you choose on the form.</p>
        <Link to="/contact" className={goldButton}>Send us a message</Link>
      </div>
    )}
  </AccountPage>
);

export default MessagesPage;
