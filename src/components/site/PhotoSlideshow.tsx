import React, { useEffect, useRef, useState } from 'react';
import { isPreview } from '@/cms/content';

export interface Slide { image: string; alt: string }

const SLIDE_TIME = 5000;

interface PhotoSlideshowProps {
  slides: readonly Slide[];
  className: string; // must set the position: "relative" or "absolute"
  imageClassName?: string;
  delay?: number; // starts later, so neighbouring slideshows take turns
}

// Pictures that fade into each other every five seconds. Each new one fades in on top of the last,
// so the background never shows through. It stands still in the admin, where pictures are clicked.
const PhotoSlideshow = ({ slides, className, imageClassName = '', delay = 0 }: PhotoSlideshowProps) => {
  const box = useRef<HTMLSpanElement>(null);
  const [{ current, previous }, setShown] = useState({ current: 0, previous: -1 });
  // Pictures load one ahead, so the page opens quickly.
  const [loadCount, setLoadCount] = useState(isPreview ? slides.length : 1);

  useEffect(() => {
    if (isPreview || slides.length < 2) return undefined;
    const next = () => setShown((shown) => {
      const images = box.current?.querySelectorAll('img') ?? [];
      const index = (shown.current + 1) % slides.length;
      const image = images[index];
      // Wait for a slow picture, and pass over one that can't load.
      if (!image?.complete) return shown;
      if (image.naturalWidth > 0) return { current: index, previous: shown.current };
      const after = (index + 1) % slides.length;
      return after !== shown.current && images[after]?.complete && images[after].naturalWidth > 0 ? { current: after, previous: shown.current } : shown;
    });
    let interval = 0;
    const load = window.setTimeout(() => setLoadCount((count) => Math.max(count, 3)), 1500);
    const start = window.setTimeout(() => { interval = window.setInterval(next, SLIDE_TIME); }, delay);
    return () => { window.clearTimeout(load); window.clearTimeout(start); window.clearInterval(interval); };
  }, [slides.length, delay]);

  useEffect(() => {
    if (current > 0) setLoadCount((count) => Math.max(count, current + 3));
  }, [current]);

  return (
    <span ref={box} className={`slideshow block overflow-hidden ${className}`}>
      {slides.slice(0, loadCount).map((slide, index) => (
        <img
          key={slide.image}
          src={slide.image}
          alt={slide.alt}
          aria-hidden={index !== current}
          data-slide={index === current ? 'current' : index === previous ? 'previous' : undefined}
          className={`absolute inset-0 h-full w-full object-cover ${imageClassName}`}
        />
      ))}
    </span>
  );
};

export default PhotoSlideshow;
