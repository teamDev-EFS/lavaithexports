import { Link, useParams } from 'react-router';
import { ArrowUpRight } from '@phosphor-icons/react';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { ButtonLink } from '../components/ui/Button';
import { Img } from '../components/ui/Img';
import { ProductCard } from '../components/product/ProductCard';
import { CATEGORIES, categoryPath, getCategory, productPath, productsIn } from '../data/products';
import { Seo, breadcrumbLd, itemListLd } from '../lib/seo';
import NotFound from './NotFound';

export default function Category() {
  const { category: slug } = useParams();
  const category = getCategory(slug);
  if (!category) return <NotFound />;

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: category.name, path: categoryPath(category.slug) },
  ];
  const items = productsIn(category.slug);
  const others = CATEGORIES.filter((c) => c.slug !== category.slug);

  return (
    <>
      <Seo
        title={category.seoTitle}
        description={category.seoDescription}
        keywords={[`${category.name} exporter India`, `buy ${category.name.toLowerCase()} wholesale`, ...items.map((p) => `${p.name} supplier`), 'Lavaith Exports']}
        path={categoryPath(category.slug)}
        jsonLd={[breadcrumbLd(crumbs), itemListLd(category.name, items.map((p) => ({ name: p.name, path: productPath(p) })))]}
      />
      <PageHero image={category.image} crumbs={crumbs} title={category.name} intro={category.intro}>
        <ButtonLink to="/request-a-quote" variant="gold" size="lg">
          Request a Quote
        </ButtonLink>
      </PageHero>

      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist py-24 md:py-28">
        <div className="container-x">
          <Reveal>
            <h2 className="text-[2.25rem] leading-[1.08] md:text-[3rem]">Other categories</h2>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((c, i) => (
              <Reveal as="li" key={c.slug} delay={i * 0.05}>
                <Link to={categoryPath(c.slug)} className="group block overflow-hidden rounded-[1.375rem] bg-white ring-1 ring-navy-900/6">
                  <div className="overflow-hidden">
                    <Img name={c.image} sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-[16/10] w-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.05]" />
                  </div>
                  <div className="flex items-center justify-between gap-3 p-5">
                    <span className="font-display text-[1.4rem] leading-tight text-navy-900">{c.name}</span>
                    <ArrowUpRight size={18} weight="bold" className="shrink-0 text-gold-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
