import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { m, AnimatePresence, useReducedMotion } from 'motion/react';
import { Camera, CheckCircle, Info, WhatsappLogo } from '@phosphor-icons/react';
import { Breadcrumbs } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { Img } from '../components/ui/Img';
import { ButtonAnchor } from '../components/ui/Button';
import { ProductCard } from '../components/product/ProductCard';
import { QuoteForm } from '../components/forms/QuoteForm';
import { PRODUCTS, categoryPath, getCategory, getProduct, productPath, productsIn } from '../data/products';
import { whatsappHref } from '../config/site';
import { image } from '../lib/images';
import { Seo, breadcrumbLd, productLd } from '../lib/seo';
import { cn } from '../lib/cn';
import NotFound from './NotFound';

const EASE = [0.16, 1, 0.3, 1] as const;

export default function ProductDetail() {
  const { category: categorySlug, product: productSlug } = useParams();
  const product = getProduct(categorySlug, productSlug);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => setActive(0), [productSlug]);
  if (!product) return <NotFound />;

  const category = getCategory(product.category)!;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: category.name, path: categoryPath(category.slug) },
    { name: product.name, path: productPath(product) },
  ];
  const sameCategory = productsIn(product.category).filter((p) => p.slug !== product.slug);
  const related = [...sameCategory, ...PRODUCTS.filter((p) => p.category !== product.category)].slice(0, 3);
  const wa = whatsappHref(`Hello Lavaith Exports, I would like to enquire about ${product.name}.`);
  const activeImage = product.images[Math.min(active, product.images.length - 1)];

  return (
    <>
      <Seo
        title={product.seoTitle}
        description={product.seoDescription}
        path={productPath(product)}
        image={image(product.images[0]).src}
        type="product"
        keywords={[...product.keywords, `${product.name} supplier`, 'Lavaith Exports']}
        jsonLd={[
          breadcrumbLd(crumbs),
          productLd({ name: product.name, description: product.seoDescription, path: productPath(product), image: image(product.images[0]).src, category: category?.name ?? 'Indian exports' }),
        ]}
      />

      <section className="relative overflow-hidden bg-navy-950 pt-36 pb-40 text-white md:pt-40 md:pb-48">
        <div className="pointer-events-none absolute top-20 -right-40 h-[26rem] w-[26rem] rounded-full bg-gold-500/10 blur-3xl" aria-hidden />
        <div className="container-x relative grid gap-12 lg:grid-cols-12">
          <m.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE }}
            className="lg:col-span-6"
          >
            <Breadcrumbs crumbs={crumbs} />
            <p className="mt-8 text-[0.8125rem] font-semibold tracking-[0.16em] text-gold-300 uppercase">{category.name}</p>
            <h1 className="mt-3 text-[2.9rem] leading-[1.04] text-white sm:text-6xl lg:text-[4.25rem]">
              {product.name}
              {product.alsoKnownAs ? <span className="mt-2 block text-[0.5em] text-white/60 italic">{product.alsoKnownAs}</span> : null}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{product.summary}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonAnchor href="#enquiry" variant="gold" size="lg">
                Request a Quote
              </ButtonAnchor>
              {wa ? (
                <ButtonAnchor href={wa} target="_blank" rel="noopener noreferrer" variant="outline-light" size="lg" icon={<WhatsappLogo size={16} weight="bold" />}>
                  Ask on WhatsApp
                </ButtonAnchor>
              ) : null}
            </div>
          </m.div>
        </div>
      </section>

      <section className="relative pb-24 md:pb-32">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="-mt-28 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:-mt-[22rem]">
            <div className="lg:sticky lg:top-28">
              <div className="bezel bg-white/60">
                <div className="overflow-hidden rounded-[1.375rem] bg-navy-50">
                  <AnimatePresence mode="wait" initial={false}>
                    <m.div
                      key={activeImage}
                      initial={reduce ? false : { opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                    >
                      <Img name={activeImage} priority={active === 0} sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/3] w-full object-cover" />
                    </m.div>
                  </AnimatePresence>
                </div>
                {product.images.length > 1 ? (
                  <div className="mt-1.5 grid grid-cols-4 gap-1.5">
                    {product.images.map((name, i) => (
                      <button
                        key={name}
                        type="button"
                        onClick={() => setActive(i)}
                        aria-label={`Show image ${i + 1}: ${image(name).alt}`}
                        aria-pressed={i === active}
                        className={cn(
                          'overflow-hidden rounded-[0.875rem] ring-2 transition-all duration-300',
                          i === active ? 'ring-gold-500' : 'opacity-70 ring-transparent hover:opacity-100',
                        )}
                      >
                        <Img name={name} sizes="120px" decorative className="aspect-[4/3] w-full object-cover" />
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
              <p className="mt-4 flex items-start gap-2 text-[0.8125rem] leading-relaxed text-muted">
                <Camera size={16} className="mt-0.5 shrink-0 text-gold-600" />
                {product.samplePhotos
                  ? 'Photographs show product samples. Lot-specific photographs are available on request.'
                  : 'Images are illustrative. Photographs of specific products and lots are shared on request.'}
              </p>
            </div>
          </div>

          <div className="pt-4 lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:pt-16">
            <Reveal className="space-y-5 text-lg leading-relaxed text-ink/80">
              {product.description.map((para) => (
                <p key={para.slice(0, 32)}>{para}</p>
              ))}
            </Reveal>

            {product.note ? (
              <Reveal className="mt-8 flex gap-4 rounded-[1.375rem] bg-gold-100/70 p-5 ring-1 ring-gold-400/30">
                <Info size={22} className="mt-0.5 shrink-0 text-gold-700" />
                <p className="text-[0.95rem] leading-relaxed text-ink/85">{product.note}</p>
              </Reveal>
            ) : null}

            <div className="mt-12 grid gap-10 sm:grid-cols-2">
              <Reveal>
                <h2 className="text-[1.75rem]">Available formats</h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {product.formats.map((f) => (
                    <li key={f} className="rounded-full bg-navy-900/5 px-4 py-2 text-sm font-medium text-navy-900 ring-1 ring-navy-900/8">
                      {f}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="text-[1.75rem]">{product.category === 'spices-and-seasonings' && product.slug === 'indian-spices' ? 'Spices we can source' : 'Typical applications'}</h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {product.applications.map((a) => (
                    <li key={a} className="rounded-full bg-white px-4 py-2 text-sm font-medium text-ink/80 ring-1 ring-line">
                      {a}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal className="mt-12">
              <h2 className="text-[1.75rem]">{product.category === 'dehydrated-products' ? 'Best Indian dehydrated products' : 'Popular search terms'}</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {product.keywords.map((k) => (
                  <li key={k} className="rounded-full bg-gold-100/70 px-4 py-2 text-sm font-medium text-gold-700 ring-1 ring-gold-400/30">
                    {k}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-12 rounded-[1.75rem] bg-navy-900 p-7 text-white md:p-9">
              <h2 className="text-[1.9rem] text-white">Agreed with you before order confirmation</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {product.confirmAtEnquiry.map((c) => (
                  <li key={c} className="flex items-center gap-3 text-white/85">
                    <CheckCircle size={20} weight="light" className="shrink-0 text-gold-300" />
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="enquiry" className="scroll-mt-28 bg-mist py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="text-[2.5rem] leading-[1.08] md:text-[3rem]">Request a quote for {product.name.toLowerCase()}</h2>
            <p className="mt-6 leading-relaxed text-muted">
              Tell us the form, quantity and destination you need. We reply with availability, indicative commercial details and next steps.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="bezel">
              <div className="bezel-core p-6 md:p-10">
                <QuoteForm defaultProduct={product.slug} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x">
          <Reveal>
            <h2 className="text-[2.25rem] leading-[1.08] md:text-[3rem]">{sameCategory.length ? 'Related products' : 'You may also be interested in'}</h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
