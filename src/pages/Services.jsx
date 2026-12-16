import CTASection from '../components/CTASection.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Section from '../components/Section.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import useGallery from '../hooks/useGallery.js';
import usePageMeta from '../hooks/usePageMeta.js';
import { SERVICES } from '../utils/content.js';
import { SEO } from '../utils/seo.js';

export default function Services() {
  usePageMeta(SEO.services);
  const { items } = useGallery();
  return (
    <>
      <PageHeader title="Our Services" intro="Mehndi for brides, guests and every celebration." />
      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => <ServiceCard key={s.id} service={s} gallery={items} />)}
        </div>
      </Section>
      <CTASection />
    </>
  );
}
