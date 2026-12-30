import React from 'react';
import PhotoSlideshow, { type Slide } from '@/components/site/PhotoSlideshow';

interface PageHeroProps {
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  moreImages?: readonly Slide[]; // the picture then changes every five seconds
  tall?: boolean;
  children?: React.ReactNode;
}

const PageHero = ({ title, text, image, imageAlt, moreImages = [], tall = false, children }: PageHeroProps) => (
  <section className={`relative flex items-end overflow-hidden rounded-2xl bg-navy text-white ${tall ? 'min-h-[520px] lg:min-h-[600px]' : 'min-h-[400px] lg:min-h-[460px]'}`}>
    <PhotoSlideshow slides={[{ image, alt: imageAlt }, ...moreImages]} className="absolute inset-0" />
    <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(4,34,44,.92),rgba(4,34,44,.45)_55%,rgba(4,34,44,.05))]" />
    <div className="relative w-full p-5 sm:p-8 lg:p-12">
      <h1 className="font-display max-w-3xl text-balance text-[42px] leading-[1.02] sm:text-6xl">{title}</h1>
      <p className="mt-3 max-w-xl text-lg leading-snug text-white/90">{text}</p>
      {children && <div className="mt-6">{children}</div>}
    </div>
  </section>
);

export default PageHero;
