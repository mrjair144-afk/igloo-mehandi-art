import { Link } from 'react-router-dom';
import BookingButton from '../components/BookingButton.jsx';
import PageHeader from '../components/PageHeader.jsx';
import PricingCard from '../components/PricingCard.jsx';
import Section from '../components/Section.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { BUSINESS } from '../utils/business.js';
import { SERVICES } from '../utils/content.js';
import { priceFor } from '../utils/pricing.js';
import { SEO } from '../utils/seo.js';

export default function Pricing() {
  usePageMeta(SEO.pricing);
  return (
    <>
      <PageHeader title="Pricing" intro="Price depends on the design, coverage, number of people and location." />
      <Section title="Service Pricing">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => <PricingCard key={s.id} service={s} />)}
        </div>
      </Section>
      <Section title="Bridal Package" tone="bg-beige/60">
        <div className="card mx-auto max-w-2xl border-gold p-8 text-center">
          <p className="font-serif text-3xl text-gold-dark">{priceFor('bridalPackage')}</p>
          <p className="mt-4 text-brown/80">Package details are being finalised. When you enquire, tell us the coverage you want for hands and feet, how many family members need mehndi, and your date and location.</p>
          <BookingButton service="bridal" label="Book Now" className="mt-6" />
        </div>
      </Section>
      <Section title="Custom Package" intro="Planning mehndi for a whole function? Ask for a package that fits your event.">
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <WhatsAppButton label="Enquire on WhatsApp" message={`Hi ${BUSINESS.artist}, I would like a custom mehndi package.`} />
          <Link to="/contact" className="btn btn-outline">Contact us</Link>
        </div>
      </Section>
    </>
  );
}
