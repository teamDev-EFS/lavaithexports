import { Link } from 'react-router';
import { ArrowUpRight } from '@phosphor-icons/react';
import { getCategory, productPath, type Product } from '../../data/products';
import { Img } from '../ui/Img';
import { cn } from '../../lib/cn';

export function ProductCard({ product, className, sizes }: { product: Product; className?: string; sizes?: string }) {
  const category = getCategory(product.category);
  return (
    <Link to={productPath(product)} className={cn('group block h-full bezel transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1', className)}>
      <article className="flex h-full flex-col overflow-hidden bezel-core">
        <div className="relative aspect-[4/3] overflow-hidden rounded-t-[1.375rem]">
          <Img
            name={product.images[0]}
            sizes={sizes ?? '(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw'}
            className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
          />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="text-[0.75rem] font-semibold tracking-[0.14em] text-gold-700 uppercase">{category?.name}</p>
          <h3 className="mt-2 text-[1.75rem] leading-tight">
            {product.name}
            {product.alsoKnownAs ? <span className="ml-2 text-lg text-muted italic">({product.alsoKnownAs})</span> : null}
          </h3>
          <p className="mt-3 text-[0.925rem] leading-relaxed text-muted">{product.summary}</p>
          <div className="mt-auto flex items-center justify-between pt-6">
            <span className="text-sm font-semibold text-navy-900">View product</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900/6 text-navy-900 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-navy-900 group-hover:text-gold-300">
              <ArrowUpRight size={16} weight="bold" />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
