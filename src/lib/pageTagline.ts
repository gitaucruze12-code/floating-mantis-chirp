const routeLabels: Record<string, string> = {
  '/about': 'About Us',
  '/advertise': 'Advertise',
  '/blog': 'Blog',
  '/directory': 'Directory',
  '/download': 'Download',
  '/privacy': 'Privacy',
  '/terms': 'Terms',
  '/category/accommodation': 'Property & Stay',
  '/category/bars': 'Vibe',
  '/category/local': 'Heart',
  '/category/restaurants': 'Tasty',
  '/category/safari': 'Safari & Blue',
  '/category/shops': 'SHOP LOCAL',
  '/venue': 'Venue',
  '/brochure': 'Brochure',
  '/pulse': 'Pulse',
  '/profile': 'Profile',
  '/dashboard': 'Dashboard',
  '/admin': 'Admin',
};

export const getPageTagline = (pathname: string) => {
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  if (normalizedPath === '/' || normalizedPath === '/home' || normalizedPath === '/explore') {
    return 'Explore • Discover • Experience';
  }

  const matchingRoute = Object.keys(routeLabels)
    .find((route) => normalizedPath === route || normalizedPath.startsWith(`${route}/`));

  return routeLabels[matchingRoute ?? '']
    ?? normalizedPath.split('/').filter(Boolean).pop()?.replace(/-/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())
    ?? 'Explore • Discover • Experience';
};