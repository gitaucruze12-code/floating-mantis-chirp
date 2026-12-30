const MAX_SIDE = 1920;

export const slugify = (value: string) =>
  value.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

// Shrinks a photo from a phone or camera to a size that loads quickly.
export const preparePicture = async (file: File) => {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error(`“${file.name}” can’t be opened as a picture. Use a JPG, PNG or WebP file.`);
  }
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext('2d')!;
  context.imageSmoothingQuality = 'high';
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  let dataUrl = canvas.toDataURL('image/webp', 0.84);
  // Safari can't write WebP. Keep PNG only where see-through areas matter, such as logos.
  if (!dataUrl.startsWith('data:image/webp') && !/png|webp|gif/.test(file.type)) dataUrl = canvas.toDataURL('image/jpeg', 0.86);
  const extension = dataUrl.slice(11, dataUrl.indexOf(';')).replace('jpeg', 'jpg');
  const name = slugify(file.name.replace(/\.\w+$/, '')) || 'picture';
  return { path: `/content/uploads/${name}-${crypto.randomUUID().slice(0, 8)}.${extension}`, dataUrl };
};
