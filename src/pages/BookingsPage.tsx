import React from 'react';
import { Link } from 'react-router-dom';
import AccountPage, { goldButton } from '@/components/site/AccountPage';
import { requestLabel } from '@/data/requestTypes';
import { sentRequests } from '@/services/requests';

const BookingsPage = () => {
  const sent = sentRequests();
  return (
    <AccountPage title="Bookings">
      {() => (sent.length > 0 ? (
        <>
          <p className="mb-5 text-lg">Requests you’ve sent from this device. We confirm each one with you directly.</p>
          <ul className="divide-y divide-navy/15 border-y border-navy/15">
            {sent.map((item) => (
              <li key={item.ref} className="flex flex-wrap items-baseline justify-between gap-x-6 py-4">
                <p className="text-lg font-bold">{[requestLabel(item.type), item.about].filter(Boolean).join(', ')}</p>
                <p className="text-[#4F6670]">{item.ref}, sent {new Date(item.sentAt).toLocaleDateString('en-GB', { dateStyle: 'medium' })}</p>
              </li>
            ))}
          </ul>
          <Link to="/contact" className={`${goldButton} mt-6`}>Ask about a request</Link>
        </>
      ) : (
        <div className="rounded-2xl bg-panel px-6 py-10 text-center">
          <h2 className="font-display text-3xl">No requests yet</h2>
          <p className="mx-auto mb-6 mt-2 max-w-md text-lg leading-snug">Ask for a stay, a trip or a table on its page, and you’ll find your reference number here.</p>
          <Link to="/category/accommodation" className={goldButton}>Find a place to stay</Link>
        </div>
      ))}
    </AccountPage>
  );
};

export default BookingsPage;
