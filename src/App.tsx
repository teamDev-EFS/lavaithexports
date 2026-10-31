import { lazy } from 'react';
import { Route, Routes } from 'react-router';
import { LazyMotion, domAnimation } from 'motion/react';
import { Layout } from './components/layout/Layout';

// Each page is its own chunk. Prerendered HTML is shown immediately and each page
// hydrates as soon as its chunk arrives.
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const FarmsSourcing = lazy(() => import('./pages/FarmsSourcing'));
const Quality = lazy(() => import('./pages/Quality'));
const Products = lazy(() => import('./pages/Products'));
const Category = lazy(() => import('./pages/Category'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const ExportServices = lazy(() => import('./pages/ExportServices'));
const VedicServices = lazy(() => import('./pages/VedicServices'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Insights = lazy(() => import('./pages/Insights'));
const InsightPost = lazy(() => import('./pages/InsightPost'));
const Contact = lazy(() => import('./pages/Contact'));
const RequestQuote = lazy(() => import('./pages/RequestQuote'));
const PrivacyPolicy = lazy(() => import('./pages/Legal').then((mod) => ({ default: mod.PrivacyPolicy })));
const Terms = lazy(() => import('./pages/Legal').then((mod) => ({ default: mod.Terms })));
const NotFound = lazy(() => import('./pages/NotFound'));

export function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="farms-and-sourcing" element={<FarmsSourcing />} />
          <Route path="quality-and-compliance" element={<Quality />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:category" element={<Category />} />
          <Route path="products/:category/:product" element={<ProductDetail />} />
          <Route path="export-services" element={<ExportServices />} />
          <Route path="culture-and-vedic-services" element={<VedicServices />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="insights" element={<Insights />} />
          <Route path="insights/:slug" element={<InsightPost />} />
          <Route path="contact" element={<Contact />} />
          <Route path="request-a-quote" element={<RequestQuote />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms-and-conditions" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </LazyMotion>
  );
}
