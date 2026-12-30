import React from 'react';
import { Link } from 'react-router-dom';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useVisitor, type Visitor } from '@/hooks/useVisitor';

const items = [
  { label: 'Your saves', path: '/dashboard' },
  { label: 'Profile', path: '/profile' },
  { label: 'Bookings', path: '/bookings' },
  { label: 'Messages', path: '/messages' },
  { label: 'Account info', path: '/account' },
];

export const Avatar = ({ visitor, className = 'h-11 w-11 text-base' }: { visitor: Visitor; className?: string }) => (visitor.photo
  ? <img src={visitor.photo} alt="" className={`shrink-0 rounded-full object-cover ${className}`} />
  : <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full bg-gold font-bold uppercase text-ink ${className}`}>{[...visitor.name.trim()][0]}</span>);

const itemClass = 'min-h-12 cursor-pointer rounded-lg px-4 text-[17px] text-navy focus:bg-panel focus:text-navy';

// The round picture with a menu. Until someone signs in, it shows "children" instead.
const AccountMenu = ({ children }: { children: React.ReactNode }) => {
  const { visitor, signOut } = useVisitor();
  if (!visitor) return <>{children}</>;

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger aria-label="Your account" className="shrink-0 rounded-full ring-gold ring-offset-2 ring-offset-page hover:ring-2 data-[state=open]:ring-2">
        <Avatar visitor={visitor} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={12} className="z-[90] w-60 rounded-2xl data-[state=closed]:!animate-none border-gold/40 bg-ivory p-2 text-navy shadow-[0_12px_36px_rgba(7,59,76,.2)]">
        {items.map(({ label, path }) => <DropdownMenuItem key={path} asChild className={itemClass}><Link to={path}>{label}</Link></DropdownMenuItem>)}
        <DropdownMenuItem onSelect={() => signOut()} className={itemClass}><span>Sign out</span></DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default AccountMenu;
