import { IMAGE_META, type ImageName } from '../data/image-meta';

const urls = import.meta.glob('../assets/images/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const url = (file: string) => {
  const found = urls[`../assets/images/${file}.webp`];
  if (!found) throw new Error(`Missing image asset: ${file}`);
  return found;
};

export type ImageSource = {
  name: ImageName;
  src: string;
  small: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
};

export function image(name: ImageName): ImageSource {
  const meta = IMAGE_META[name];
  const src = url(name);
  const small = url(`${name}-sm`);
  return {
    name,
    src,
    small,
    srcSet: `${small} 720w, ${src} ${meta.w}w`,
    width: meta.w,
    height: meta.h,
    alt: meta.alt,
  };
}

export type { ImageName };
