import { image, type ImageName } from '../../lib/images';
import { cn } from '../../lib/cn';

type Props = {
  name: ImageName;
  alt?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  decorative?: boolean;
};

/** Responsive WebP image with intrinsic size reserved to avoid layout shift. */
export function Img({ name, alt, className, sizes = '(min-width: 1024px) 50vw, 100vw', priority, decorative }: Props) {
  const img = image(name);
  return (
    <img
      src={img.src}
      srcSet={img.srcSet}
      sizes={sizes}
      width={img.width}
      height={img.height}
      alt={decorative ? '' : (alt ?? img.alt)}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      {...(priority ? { fetchPriority: 'high' as const } : {})}
      className={cn('block', className)}
      draggable={false}
    />
  );
}
