import React from 'react';
import logoImage from '@/assets/adventra-logo.png';

const BrandLogo = ({ className = 'h-9 sm:h-10' }: { className?: string }) => (
  <img src={logoImage} alt="Adventra" width={960} height={239} className={`w-auto max-w-none shrink-0 ${className}`}
  />
);

export default BrandLogo;
