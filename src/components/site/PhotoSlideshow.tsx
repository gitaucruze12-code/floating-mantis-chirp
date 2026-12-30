import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { isPreview } from '@/cms/content';

export interface Slide { image: string; alt: string }

const SLIDE_TIME = 5000;

// Pictures that fade into each other every five seconds.
const PhotoSlideshow = ({ slides, className = '' }: { slides: readonly Slide[]; className?: string }) => {
  const [current, setCurrent] = useState(0);
  // Stands still in the admin, so a picture can be clicked.
  const [playing, setPlaying] = useState(!isPreview);
  // The first picture loads alone, so the page opens quickly.
  const [ready, setReady] = useState(isPreview);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setInterval(() => setCurrent((index) => (index + 1) % slides.length), SLIDE_TIME);
    return () => window.clearInterval(timer);
  }, [playing, slides.length]);

  return (
    <div className={`relative overflow-hidden rounded-xl ${className}`}>
      {(ready ? slides : slides.slice(0, 1)).map((slide, index) => (
        <img key={slide.image} src={slide.image} alt={slide.alt} aria-hidden={index !== current} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${index === current ? 'opacity-100' : 'opacity-0'}`} />
      ))}
      <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause pictures' : 'Play pictures'} className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-[#04222C]/70 text-white hover:bg-[#04222C]">
        {playing ? <Pause size={18} /> : <Play size={18} />}
      </button>
    </div>
  );
};

export default PhotoSlideshow;
