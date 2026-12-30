import React from 'react';
import { replacementImage } from '@/cms/content';
import { type PhotoName, photoCredits, photoUrl, smallPhotoUrl } from '@/data/photos';

interface CreditedPhotoProps {
  name: PhotoName;
  alt: string;
  className?: string;
  caption?: string;
  sizes?: string;
}

const CreditedPhoto = ({ name, alt, className = 'aspect-[4/3]', caption, sizes = '(min-width: 768px) 50vw, 100vw' }: CreditedPhotoProps) => {
  const credit = photoCredits[name];
  // The credit belongs to the original photo, not to one the owner put in its place.
  const isOriginal = !replacementImage(photoUrl(name));
  return (
    <figure>
      <img
        src={photoUrl(name)}
        srcSet={`${smallPhotoUrl(name)} 640w, ${photoUrl(name)} 1200w`}
        sizes={sizes}
        alt={alt}
        loading="lazy"
        className={`w-full rounded-xl bg-[#E4DCCB] object-cover ${className}`}
      />
      <figcaption className="mt-2 text-sm leading-snug text-[#4F6670]">
        {caption && <span className="block text-navy">{caption}</span>}
        {isOriginal && <>Photo: <a href={credit.source} target="_blank" rel="noreferrer" className="underline underline-offset-2">{credit.by}</a>, {credit.licence}</>}
      </figcaption>
    </figure>
  );
};

export default CreditedPhoto;
