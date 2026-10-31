import { ButtonLink } from '../components/ui/Button';
import { Seo } from '../lib/seo';

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="The page you are looking for could not be found." path="/404" noindex />
      <section className="relative flex min-h-[80dvh] items-center overflow-hidden bg-navy-950 text-white">
        <div className="pointer-events-none absolute -top-32 -right-32 h-[30rem] w-[30rem] rounded-full bg-gold-500/10 blur-3xl" aria-hidden />
        <div className="container-x relative pt-32 pb-20">
          <p className="font-display text-[7rem] leading-none text-gold-300 md:text-[10rem]">404</p>
          <h1 className="mt-4 text-4xl text-white md:text-6xl">We could not find that page</h1>
          <p className="mt-5 max-w-lg text-lg text-white/75">The page may have moved. Try our products or head back to the homepage.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink to="/" variant="gold" size="lg">
              Back to Home
            </ButtonLink>
            <ButtonLink to="/products" variant="outline-light" size="lg">
              View Products
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
