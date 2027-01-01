import { isPreview } from '@/cms/content';
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const navigationItems = [
  { label: 'Home', path: '/home' },
  { label: 'Property & Stay', path: '/category/accommodation' },
  { label: 'Safari & Blue', path: '/category/safari' },
  { label: 'Vibe', path: '/category/bars' },
  { label: 'Tasty', path: '/category/restaurants' },
  { label: 'Shop Local', path: '/category/shops' },
  { label: 'Heart & Culture', path: '/category/local' },
];

// The one top menu, shared by every page so it stays still while pages change.
const PrimaryNavigation = () => {
  const { pathname } = useLocation();

  // The landing page is a full-screen welcome with no menu, and the admin has its own.
  if (isPreview || pathname === '/' || pathname.toLowerCase().startsWith('/admin')) return null;

  return (
    <nav
      aria-label="Primary"
      className={`absolute left-1/2 top-[4.5rem] z-[75] hidden h-12 -translate-x-1/2 items-center gap-5 whitespace-nowrap transition-colors duration-500 [view-transition-name:primary-menu] lg:flex xl:gap-7 text-navy`}
    >
      {navigationItems.map((item) => {
        const active = pathname === item.path || pathname.startsWith(`${item.path}/`);
        const content = (
          <span className="relative block py-3 text-[12px] font-semibold">
            {item.label}
            {active && (
              <motion.span
                layoutId="primary-nav-underline"
                className="absolute bottom-0 left-0 h-[3px] w-full bg-gold"
                transition={{ type: 'spring', stiffness: 260, damping: 30 }}
              />
            )}
          </span>
        );

        return (
          <Link key={item.label} to={item.path} className="shrink-0" aria-current={active ? 'page' : undefined}>
            {content}
          </Link>
        );
      })}
    </nav>
  );
};

export default PrimaryNavigation;