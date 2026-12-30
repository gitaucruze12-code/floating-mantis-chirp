import React, { useState } from 'react';
import {
  Beer, Compass, Heart, Home, Hotel, House, Info, LogIn, Menu, Newspaper, ShoppingBag, User, Users, Utensils,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useVisitor } from '@/hooks/useVisitor';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

const mainItems = [
  { icon: Home, label: 'Home', path: '/home' },
  { icon: Hotel, label: 'Property', path: '/category/accommodation' },
  { icon: Compass, label: 'Safari', path: '/category/safari' },
  { icon: Utensils, label: 'Tasty', path: '/category/restaurants' },
];

const sectionItems = [
  { icon: House, label: 'Wageni Stay', path: '/wageni' },
  { icon: Beer, label: 'Vibe', path: '/category/bars' },
  { icon: ShoppingBag, label: 'Shop Local', path: '/category/shops' },
  { icon: Heart, label: 'Heart', path: '/category/local' },
  { icon: Info, label: 'Directory', path: '/directory' },
  { icon: Newspaper, label: 'Blog', path: '/blog' },
  { icon: Users, label: 'About us', path: '/about' },
];

const accountItem = { icon: User, label: 'Profile', path: '/profile' };
const signInItem = { icon: LogIn, label: 'Sign in', path: '/auth' };

const itemClass = (active: boolean) =>
  `flex h-16 flex-1 flex-col items-center justify-center gap-1 text-[11px] font-semibold ${active ? 'text-[#D9A62E]' : 'text-white/85'}`;

// The site menu on phones and tablets. Larger screens use PrimaryNavigation.
const BottomNav = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const { visitor } = useVisitor();
  const moreItems = [...sectionItems, visitor ? accountItem : signInItem];
  const isActive = (path: string) =>
    pathname === path || pathname.startsWith(`${path}/`);

  // The landing page is a full-screen welcome with no menu, and the admin has its own.
  if (pathname === '/' || pathname.startsWith('/admin')) return null;

  return (
    <div className="lg:hidden">
      {/* Keeps the end of the page clear of the fixed bar. */}
      <div className="h-[calc(4rem+env(safe-area-inset-bottom))] bg-[#020617]" />
      <nav
        aria-label="Main menu"
        className="fixed inset-x-0 bottom-0 z-[80] flex [view-transition-name:phone-menu] border-t border-white/15 bg-navy pb-[env(safe-area-inset-bottom)]"
      >
        {mainItems.map(({ icon: Icon, label, path }) => (
          <Link key={path} to={path} className={itemClass(isActive(path))} aria-current={isActive(path) ? 'page' : undefined}>
            <Icon size={21} aria-hidden="true" />
            {label}
          </Link>
        ))}
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger className={itemClass(moreItems.some((item) => isActive(item.path)))}>
            <Menu size={21} aria-hidden="true" />
            More
          </DialogTrigger>
          <DialogContent
            aria-describedby={undefined}
            className="bottom-0 left-0 top-auto z-[90] max-h-[85svh] max-w-none translate-x-0 translate-y-0 overflow-y-auto rounded-t-3xl border-white/15 bg-navy pb-8 text-white"
          >
            <DialogTitle>More</DialogTitle>
            <div className="grid grid-cols-2 gap-2">
              {moreItems.map(({ icon: Icon, label, path }) => (
                <Link
                  key={path}
                  to={path}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(path) ? 'page' : undefined}
                  className={`flex min-h-12 items-center gap-3 rounded-xl px-4 text-[15px] font-semibold ${isActive(path) ? 'bg-gold text-ink' : 'bg-white/10'}`}
                >
                  <Icon size={19} aria-hidden="true" />
                  {label}
                </Link>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </nav>
    </div>
  );
};

export default BottomNav;
