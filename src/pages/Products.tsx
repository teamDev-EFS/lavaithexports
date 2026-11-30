import { Link } from 'react-router';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { TextLink } from '../components/ui/Button';
import { ProductCard } from '../components/product/ProductCard';
import { CATEGORIES, PRODUCTS, categoryPath, productPath, productsIn } from '../data/products';
import { Seo, breadcrumbLd, itemListLd } from '../lib/seo';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products' },
];

export default function Products() {
  return (
    <>
      <Seo
        title="Indian Spices, Powders & Wheat Exporter"
        description="Indian wheat and atta, turmeric and spices, dehydrated onion and garlic powder, moringa and amla powder, handicrafts and handloom sarees for importers."
        keywords={['Indian spices exporter', 'dehydrated onion powder supplier', 'garlic powder exporter India', 'turmeric exporter', 'wheat flour atta exporter', 'moringa powder supplier', 'amla powder', 'handloom sarees wholesale', 'Indian handicrafts exporter', 'buy from India']}
        path="/products"
        jsonLd={[breadcrumbLd(crumbs), itemListLd('Lavaith Exports products', PRODUCTS.map((p) => ({ name: p.name, path: productPath(p) })))]}
      />
      <PageHero
        image="hero-spice-spoon-and-jars"
        crumbs={crumbs}
        title="Our products"
        intro="Five categories, from agricultural commodities to handwoven textiles. Specifications, formats and packaging are agreed with every buyer."
      />

      <nav aria-label="Product categories" className="sticky top-[5.25rem] z-20 border-b border-line bg-paper/90 backdrop-blur-xl lg:top-[4.75rem]">
        <div className="container-x scrollbar-none flex gap-2 overflow-x-auto py-3">
          {CATEGORIES.map((c) => (
            <a
              key={c.slug}
              href={`#${c.slug}`}
              className="shrink-0 rounded-full px-4 py-2 text-sm font-semibold text-navy-900 ring-1 ring-navy-900/12 transition-colors hover:bg-navy-900 hover:text-white"
            >
              {c.name}
            </a>
          ))}
        </div>
      </nav>

      <div className="py-20 md:py-28">
        {CATEGORIES.map((c, index) => (
          <section key={c.slug} id={c.slug} aria-labelledby={`${c.slug}-title`} className={index > 0 ? 'mt-24 md:mt-32' : ''}>
            <div className="container-x">
              <Reveal className="flex flex-wrap items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <h2 id={`${c.slug}-title`} className="text-[2.25rem] leading-[1.08] md:text-[3rem]">
                    <Link to={categoryPath(c.slug)} className="transition-colors hover:text-navy-700">
                      {c.name}
                    </Link>
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-muted">{c.intro}</p>
                </div>
                <TextLink to={categoryPath(c.slug)}>Category overview</TextLink>
              </Reveal>
              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {productsIn(c.slug).map((p, i) => (
                  <Reveal key={p.slug} delay={i * 0.06}>
                    <ProductCard product={p} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
