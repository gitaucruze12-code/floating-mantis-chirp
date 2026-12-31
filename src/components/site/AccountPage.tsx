import React from 'react';
import { Navigate } from 'react-router-dom';
import SitePage from '@/components/site/SitePage';
import { useVisitor, type Visitor } from '@/hooks/useVisitor';

export const goldButton = 'inline-flex min-h-12 items-center justify-center rounded-full bg-gold px-7 font-bold text-ink hover:bg-gold-light';

interface AccountPageProps {
  title: string;
  children: (visitor: Visitor) => React.ReactNode;
}

// The frame for pages in the account menu. Visitors no longer sign in, so anyone
// without saved details is sent to their saved places.
const AccountPage = ({ title, children }: AccountPageProps) => {
  const { visitor } = useVisitor();
  if (!visitor) return <Navigate to="/dashboard" replace />;
  return (
    <SitePage>
      <div className="mx-auto min-h-[50vh] max-w-3xl pt-6 sm:pt-10">
        <h1 className="font-display mb-8 text-[42px] leading-none sm:text-6xl">{title}</h1>
        {children(visitor)}
      </div>
    </SitePage>
  );
};

export default AccountPage;
