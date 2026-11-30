import { Link, useParams } from 'react-router';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { Img } from '../components/ui/Img';
import { ButtonLink } from '../components/ui/Button';
import { INSIGHTS, getInsight } from '../data/insights';
import { SITE, absoluteUrl } from '../config/site';
import { image } from '../lib/images';
import { Seo, breadcrumbLd } from '../lib/seo';
import { formatDate } from '../lib/format';
import NotFound from './NotFound';

export default function InsightPost() {
  const { slug } = useParams();
  const post = getInsight(slug);
  if (!post) return <NotFound />;

  const path = `/insights/${post.slug}`;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Insights', path: '/insights' },
    { name: post.title, path },
  ];
  const more = INSIGHTS.filter((p) => p.slug !== post.slug).slice(0, 2);
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    image: [absoluteUrl(image(post.image).src)],
    author: { '@type': 'Organization', name: SITE.legalName, url: `${SITE.url}/` },
    publisher: { '@type': 'Organization', name: SITE.legalName, logo: { '@type': 'ImageObject', url: absoluteUrl(SITE.logo) } },
    mainEntityOfPage: absoluteUrl(path),
  };

  return (
    <>
      <Seo title={post.title} keywords={[post.topic, 'import from India', 'Indian exporter guide', 'Lavaith Exports']} description={post.excerpt} path={path} type="article" image={image(post.image).src} jsonLd={[articleLd, breadcrumbLd(crumbs)]} />
      <PageHero image={post.image} crumbs={crumbs.slice(0, 2).concat({ name: post.topic, path })} title={post.title} />

      <article className="py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-32">
              <p className="text-[0.8125rem] font-semibold text-gold-700">{post.topic}</p>
              <p className="mt-2 text-sm text-muted">
                {formatDate(post.date)}
                <br />
                {post.readMinutes} min read
              </p>
              <p className="mt-6 text-sm text-muted">By {SITE.legalName}</p>
            </div>
          </aside>
          <Reveal className="prose-lavaith lg:col-span-7">
            <p className="!mb-8 font-display text-[1.65rem] leading-snug text-navy-900">{post.excerpt}</p>
            {post.body.map((block, i) => {
              if (block.type === 'h2') return <h2 key={i}>{block.text}</h2>;
              if (block.type === 'ul')
                return (
                  <ul key={i}>
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              return <p key={i}>{block.text}</p>;
            })}
            <div className="not-prose mt-12 rounded-[1.75rem] bg-navy-900 p-8 text-white">
              <p className="font-display text-[1.9rem] leading-tight">Have a requirement in mind?</p>
              <p className="mt-3 text-white/75">Share your product, quantity and destination and we will respond with next steps.</p>
              <div className="mt-6">
                <ButtonLink to="/request-a-quote" variant="gold">
                  Request a Quote
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </article>

      <section className="bg-mist py-20 md:py-28">
        <div className="container-x">
          <h2 className="text-[2.25rem] md:text-[2.75rem]">More insights</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {more.map((p) => (
              <Link key={p.slug} to={`/insights/${p.slug}`} className="group grid grid-cols-[8rem_1fr] items-center gap-6 sm:grid-cols-[11rem_1fr]">
                <div className="overflow-hidden rounded-[1.125rem]">
                  <Img name={p.image} sizes="176px" className="aspect-square w-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.06]" />
                </div>
                <div>
                  <p className="text-[0.75rem] font-semibold text-gold-700">{p.topic}</p>
                  <h3 className="mt-1.5 text-[1.5rem] leading-snug transition-colors group-hover:text-navy-700">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
