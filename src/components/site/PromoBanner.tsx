import React from 'react';
import { Link } from 'react-router-dom';

interface PromoBannerProps {
  title: string;
  text: string;
  action: string;
  to: string;
  image: string;
  imageAlt: string;
  tone?: 'navy' | 'sand';
}

const PromoBanner = ({ title, text, action, to, image, imageAlt, tone = 'navy' }: PromoBannerProps) => {
  const navy = tone === 'navy';
  const buttonClass = `mt-6 inline-flex min-h-12 items-center rounded-full px-7 font-bold ${navy ? 'bg-gold text-[#06303E] hover:bg-[#F0BC58]' : 'bg-navy text-white hover:bg-[#0B5269]'}`;

  return (
    <section className={`grid overflow-hidden rounded-2xl p-3 md:grid-cols-2 ${navy ? 'bg-navy text-white' : 'bg-sand text-navy'}`}>
      <img src={image} alt={imageAlt} className="h-56 w-full rounded-xl object-cover md:h-80" />
      <div className="flex flex-col items-center justify-center px-5 py-8 text-center md:px-10">
        <h2 className="font-display text-4xl leading-[1.05] lg:text-5xl">{title}</h2>
        <p className={`mt-3 max-w-md text-lg leading-snug ${navy ? 'text-white/90' : 'text-[#33505B]'}`}>{text}</p>
        {to.startsWith('#')
          ? <a href={to} className={buttonClass}>{action}</a>
          : <Link to={to} className={buttonClass}>{action}</Link>}
      </div>
    </section>
  );
};

export default PromoBanner;
