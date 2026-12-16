import AreasServed from '../components/AreasServed.jsx';
import ContactDetails from '../components/ContactDetails.jsx';
import ContactForm from '../components/ContactForm.jsx';
import CTASection from '../components/CTASection.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Section from '../components/Section.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { SEO } from '../utils/seo.js';

export default function Contact() {
  usePageMeta(SEO.contact);
  return (
    <>
      <PageHeader title="Contact" intro="Planning a wedding, engagement or function? Get in touch." />
      <Section><ContactDetails /></Section>
      <Section title="Send an Enquiry" tone="bg-beige/60"><ContactForm /></Section>
      <Section title="Areas We Serve"><AreasServed /></Section>
      <CTASection />
    </>
  );
}
