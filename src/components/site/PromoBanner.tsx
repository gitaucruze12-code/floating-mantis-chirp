import React from 'react';
import { Link } from 'react-router-dom';
import { isPreview, linkFor } from '@/cms/content';
import { safeLink } from '@/data/linkTargets';
import PhotoSlideshow, { type Slide } from '@/components/site/PhotoSlideshow';

interface PromoBannerProps {
  title: string;
  text: string;
  action: string;
  to: string;
  image: string;
  imageAlt: string;
  moreImages?: readonly Slide[]; // turns the picture into a slideshow
  tone?: 'navy' | 'sand';
}

// A link to a spot on the same page adds no step to the history, so going back still leaves the page.
const PromoBanner = ({ title, text, action, to, image, imageAlt, moreImages, tone = 'navy' }: PromoBannerProps) => {
  const navy = tone === 'navy';
  const buttonClass = 'mt-6 inline-flex min-h-12 items-center rounded-full bg-gold px-7 font-bold text-ink hover:bg-gold-light';

  const target = safeLink(linkFor(action)) ?? to;
  // Lets the admin's page editor know this button can be pointed somewhere else.
  const editable = isPreview ? { 'data-cms-link': action, 'data-cms-to': to } : {};

  return (
    <section className={`grid overflow-hidden rounded-2xl p-3 md:grid-cols-2 ${navy ? 'bg-navy text-white' : 'bg-sand text-navy'}`}>
      {moreImages
        ? <PhotoSlideshow slides={[{ image, alt: imageAlt }, ...moreImages]} className="relative h-56 w-full rounded-xl md:h-80" />
        : <img src={image} alt={imageAlt} className="h-56 w-full rounded-xl object-cover md:h-80" />}
      <div className="flex flex-col items-center justify-center px-5 py-8 text-center md:px-10">
        <h2 className="font-display text-4xl leading-[1.05] lg:text-5xl">{title}</h2>
        <p className={`mt-3 max-w-md text-lg leading-snug ${navy ? 'text-white/90' : 'text-[#33505B]'}`}>{text}</p>
        {target.startsWith('#')
          ? <a {...editable} href={target} onClick={(event) => { event.preventDefault(); document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' }); }} className={buttonClass}>{action}</a>
          : target.startsWith('https://')
            ? <a {...editable} href={target} target="_blank" rel="noreferrer" className={buttonClass}>{action}</a>
            : <Link {...editable} to={target} className={buttonClass}>{action}</Link>}
      </div>
    </section>
  );
};

export default PromoBanner;
