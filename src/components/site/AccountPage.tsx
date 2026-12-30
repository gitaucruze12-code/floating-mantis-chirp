import React from 'react';
import { Link } from 'react-router-dom';
import SitePage from '@/components/site/SitePage';
import { useVisitor, type Visitor } from '@/hooks/useVisitor';

export const goldButton = 'inline-flex min-h-12 items-center justify-center rounded-full bg-gold px-7 font-bold text-ink hover:bg-gold-light';

interface AccountPageProps {
  title: string;
  children: (visitor: Visitor) => React.ReactNode;
}

// The frame for pages in the account menu. Asks people to sign in first.
const AccountPage = ({ title, children }: AccountPageProps) => {
  const { visitor } = useVisitor();
  return (
    <SitePage>
      <div className="mx-auto min-h-[50vh] max-w-3xl pt-6 sm:pt-10">
        <h1 className="font-display mb-8 text-[42px] leading-none sm:text-6xl">{title}</h1>
        {visitor ? children(visitor) : (
          <div className="rounded-2xl bg-panel px-6 py-10 text-center">
            <p className="mb-5 text-lg">Sign in to see this page.</p>
            <Link to="/auth" className={goldButton}>Sign in</Link>
          </div>
        )}
      </div>
    </SitePage>
  );
};

export default AccountPage;
