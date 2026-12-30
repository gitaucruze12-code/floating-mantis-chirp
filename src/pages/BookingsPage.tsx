import React from 'react';
import { Link } from 'react-router-dom';
import AccountPage, { goldButton } from '@/components/site/AccountPage';

const BookingsPage = () => (
  <AccountPage title="Bookings">
    {() => (
      <div className="rounded-2xl bg-panel px-6 py-10 text-center">
        <h2 className="font-display text-3xl">No bookings yet</h2>
        <p className="mx-auto mb-6 mt-2 max-w-md text-lg leading-snug">Booking on Adventra isn’t open yet. Find a place you like and book with the owner directly.</p>
        <Link to="/wageni" className={goldButton}>Find a place to stay</Link>
      </div>
    )}
  </AccountPage>
);

export default BookingsPage;
