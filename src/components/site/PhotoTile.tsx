import React from 'react';
import { Link } from 'react-router-dom';

interface PhotoTileProps {
  title: string;
  note: string;
  image: string;
  path: string;
  wide?: boolean;
}

const PhotoTile = ({ title, note, image, path, wide }: PhotoTileProps) => (
  <Link to={path} className={`group relative block ${wide ? 'col-span-2 aspect-[2/1]' : 'aspect-square'} overflow-hidden rounded-xl bg-navy text-white`}>
    <img src={image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
    <span className="absolute inset-0 bg-gradient-to-t from-[#04222C]/95 via-[#04222C]/25 to-transparent" />
    <span className="absolute inset-x-4 bottom-4">
      <span className="block text-xl font-bold leading-tight sm:text-2xl">{title}</span>
      <span className="block text-sm leading-snug text-white/90">{note}</span>
    </span>
  </Link>
);

export default PhotoTile;
