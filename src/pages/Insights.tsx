import { Link } from 'react-router';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { Img } from '../components/ui/Img';
import { INSIGHTS } from '../data/insights';
import { Seo, breadcrumbLd } from '../lib/seo';
import { formatDate } from '../lib/format';
import { cn } from '../lib/cn';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Insights', path: '/insights' },
];

export default function Insights() {
  return (
    <>
      <Seo
        title="Insights for Importers"
        description="Practical articles on Indian ingredients, export enquiries, shipment terms such as FOB and CIF, sourcing and India’s handloom traditions."
        path="/insights"
        jsonLd={[breadcrumbLd(crumbs)]}
      />
      <PageHero
        image="indian-spice-market"
        crumbs={crumbs}
        title="Insights"
        intro="Practical notes on Indian ingredients, traditional crafts, sourcing and the mechanics of international trade."
      />
      <section className="py-24 md:py-32">
        <div className="container-x grid gap-x-8 gap-y-16 md:grid-cols-2">
          {INSIGHTS.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 2) * 0.08} className={cn(i === 0 && 'md:col-span-2')}>
              <Link to={`/insights/${post.slug}`} className={cn('group grid gap-8', i === 0 && 'items-center lg:grid-cols-12')}>
                <div className={cn('overflow-hidden rounded-[1.75rem]', i === 0 && 'lg:col-span-7')}>
                  <Img
                    name={post.image}
                    sizes={i === 0 ? '(min-width: 1024px) 58vw, 100vw' : '(min-width: 768px) 50vw, 100vw'}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className={cn(i === 0 && 'lg:col-span-5')}>
                  <p className="text-[0.8125rem] font-semibold text-gold-700">
                    {post.topic} <span className="mx-2 text-line">|</span>
                    <span className="font-medium text-muted">
                      {formatDate(post.date)}, {post.readMinutes} min read
                    </span>
                  </p>
                  <h2 className={cn('mt-3 leading-tight transition-colors group-hover:text-navy-700', i === 0 ? 'text-[2.25rem] md:text-[2.75rem]' : 'text-[2rem]')}>
                    {post.title}
                  </h2>
                  <p className="mt-4 leading-relaxed text-muted">{post.excerpt}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
