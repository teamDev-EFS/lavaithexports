import type { ReactNode } from 'react';
import { PageHero } from '../components/ui/PageHero';
import { SITE, addressLine } from '../config/site';
import { Seo, breadcrumbLd } from '../lib/seo';

const UPDATED = '31 October 2026';

function LegalLayout({ title, path, description, children }: { title: string; path: string; description: string; children: ReactNode }) {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: title, path },
  ];
  return (
    <>
      <Seo title={title} description={description} path={path} jsonLd={[breadcrumbLd(crumbs)]} />
      <PageHero crumbs={crumbs} title={title} intro={`Last updated ${UPDATED}`} />
      <section className="py-20 md:py-28">
        <div className="container-x">
          <div className="prose-lavaith mx-auto max-w-3xl">{children}</div>
        </div>
      </section>
    </>
  );
}

export function PrivacyPolicy() {
  return (
    <LegalLayout
      title="Privacy Policy"
      path="/privacy-policy"
      description="How Lavaith Exports LLP collects, uses and protects personal information submitted through this website."
    >
      <p>
        This policy explains how {SITE.legalName} (“we”, “us”) handles personal information collected through this website. We collect only what we
        need to respond to your enquiries and to run the site.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>Details you provide in our forms, such as your name, company, email address, phone or WhatsApp number, and the content of your enquiry.</li>
        <li>Technical information your browser sends when you visit, such as IP address, browser type and pages viewed, which our hosting provider may log for security and reliability.</li>
        <li>If analytics is enabled and you accept analytics cookies, aggregated information about how visitors use the site.</li>
      </ul>
      <h2>How we use your information</h2>
      <ul>
        <li>To respond to your enquiry, prepare quotations and communicate about products or services you ask about.</li>
        <li>To maintain the security and performance of the website.</li>
        <li>To understand, in aggregate, how the site is used so that we can improve it.</li>
      </ul>
      <p>We do not sell your personal information, and we do not use it for unrelated marketing without your consent.</p>
      <h2>Service providers</h2>
      <p>
        Form submissions may be delivered through a form-handling service or your own email application, and the site is served by a hosting
        provider. These providers process data on our behalf and only as needed to provide their services.
      </p>
      <h2>Cookies</h2>
      <p>
        The site works without cookies. If analytics is enabled, analytics cookies are set only after you accept them in the cookie banner, and you can
        decline at any time by clearing your browser storage for this site.
      </p>
      <h2>Retention</h2>
      <p>We keep enquiry information for as long as needed to respond and to maintain business records, and then delete it.</p>
      <h2>Your rights</h2>
      <p>
        You may ask us to access, correct or delete the personal information we hold about you. To make a request, contact us at{' '}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
      <h2>Contact</h2>
      <p>
        {SITE.legalName}
        <br />
        {addressLine()}
        <br />
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </p>
    </LegalLayout>
  );
}

export function Terms() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      path="/terms-and-conditions"
      description="Terms governing the use of the Lavaith Exports LLP website and the information published on it."
    >
      <p>
        These terms govern your use of this website, operated by {SITE.legalName}. By using the site you agree to these terms. If you do not agree,
        please do not use the site.
      </p>
      <h2>Information on this website</h2>
      <p>
        Product descriptions, formats, images and other information are provided for general guidance and may change without notice. Images may be
        illustrative. Product availability, specifications, packaging and documentation are confirmed for each order in writing.
      </p>
      <h2>No offer</h2>
      <p>
        Nothing on this website is an offer to sell. Commercial terms, including price, quantity, specifications, shipment terms and payment terms, are
        set out only in a written quotation or contract, which takes precedence over anything on the site.
      </p>
      <h2>Regulatory responsibility</h2>
      <p>
        Food and other products may be subject to product-specific and country-specific rules. Buyers are responsible for confirming that products and
        any claims are permitted in their destination market. We work with buyers to verify requirements before confirming shipments.
      </p>
      <h2>Vedic Pooja, Astrology &amp; Vastu</h2>
      <p>
        Vedic Pooja, Vedic Astrology and Vastu services are offered as traditional practices and guidance. They are not a substitute for professional,
        medical, legal, financial, structural or safety advice.
      </p>
      <h2>Intellectual property</h2>
      <p>
        The {SITE.name} name, logo and website content are owned by or licensed to {SITE.legalName}. You may not reproduce them for commercial use
        without our written permission.
      </p>
      <h2>Limitation of liability</h2>
      <p>
        To the extent permitted by law, we are not liable for any loss arising from reliance on information on this website. Our liability for any
        order is governed by the applicable quotation or contract.
      </p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India.</p>
      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    </LegalLayout>
  );
}
