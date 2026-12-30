const MAX_SIDE = 1920;

export const slugify = (value: string) =>
  value.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

const MAX_MOVING = 15 * 1024 * 1024;

const readFile = (file: File) => new Promise<string>((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result as string);
  reader.onerror = () => reject(new Error(`“${file.name}” can’t be read. Try choosing it again.`));
  reader.readAsDataURL(file);
});

// GIFs, and the moving WebP files that GIF websites often save instead.
const isMoving = async (file: File) => {
  if (file.type === 'image/gif') return true;
  if (file.type !== 'image/webp') return false;
  return new TextDecoder('latin1').decode(await file.slice(0, 64).arrayBuffer()).includes('ANIM');
};

const newPath = (file: File, extension: string) =>
  `/content/uploads/${slugify(file.name.replace(/\.\w+$/, '')) || 'picture'}-${crypto.randomUUID().slice(0, 8)}.${extension}`;

// Shrinks a photo from a phone or camera to a size that loads quickly.
export const preparePicture = async (file: File) => {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error(`“${file.name}” can’t be opened as a picture. Use a JPG, PNG, WebP or GIF file.`);
  }

  // Redrawing would freeze a GIF on its first picture, so it is kept exactly as it is.
  if (await isMoving(file)) {
    bitmap.close();
    if (file.size > MAX_MOVING) throw new Error(`“${file.name}” is ${Math.round(file.size / 1024 / 1024)} MB. Use a GIF under 15 MB, so the page still opens quickly.`);
    return { path: newPath(file, file.type.slice(6)), dataUrl: await readFile(file) };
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
  return { path: newPath(file, extension), dataUrl };
};
