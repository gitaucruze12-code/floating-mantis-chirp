import React, { useState } from 'react';
import { Avatar } from '@/components/site/AccountMenu';

// A small square copy, so a review stays light to load.
const squarePhoto = async (file: File) => {
  const bitmap = await createImageBitmap(file);
  const side = Math.min(bitmap.width, bitmap.height);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  canvas.getContext('2d')!.drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, 128, 128);
  bitmap.close();
  return canvas.toDataURL('image/jpeg', 0.82);
};

const PhotoInput = ({ value, onChange }: { value: string; onChange: (value: string) => void }) => {
  const [error, setError] = useState('');
  return (
    <div className="flex items-center gap-3 sm:col-span-2">
      {value && <Avatar visitor={{ name: 'You', email: '', photo: value }} />}
      <label className="font-semibold">Your picture (optional)
        <input type="file" accept="image/*" className="mt-1 block text-base" onChange={async (event) => {
          const file = event.target.files?.[0];
          if (!file) return;
          try { onChange(await squarePhoto(file)); setError(''); } catch { setError('That file can’t be opened as a picture.'); }
        }} />
      </label>
      {error && <p role="alert" className="font-semibold text-[#A33D2C]">{error}</p>}
    </div>
  );
};

export default PhotoInput;
