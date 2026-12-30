import React from 'react';
import { Link } from 'react-router-dom';
import { Avatar } from '@/components/site/AccountMenu';
import AccountPage, { goldButton } from '@/components/site/AccountPage';
import { useSavedPlaces } from '@/hooks/useSavedPlaces';

const ProfilePage = () => {
  const { saved } = useSavedPlaces();
  return (
    <AccountPage title="Profile">
      {(visitor) => (
        <section className="flex flex-wrap items-center gap-6 rounded-2xl bg-panel p-6 sm:p-10">
          <Avatar visitor={visitor} className="h-28 w-28 text-5xl" />
          <div className="min-w-0 flex-1 basis-56">
            <h2 className="font-display break-words text-4xl">{visitor.name}</h2>
            <p className="mt-1 text-lg">{`${saved.length} saved ${saved.length === 1 ? 'place' : 'places'}`}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link to="/account" className={goldButton}>Edit your details</Link>
              <Link to="/dashboard" className="inline-flex min-h-12 items-center rounded-full border border-navy/40 px-7 font-bold hover:border-navy">See your saves</Link>
            </div>
          </div>
        </section>
      )}
    </AccountPage>
  );
};

export default ProfilePage;
