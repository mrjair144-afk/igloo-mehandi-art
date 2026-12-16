import { useSearchParams } from 'react-router-dom';
import BookingForm from '../components/BookingForm.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Section from '../components/Section.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { SERVICES } from '../utils/content.js';
import { SEO } from '../utils/seo.js';

export default function Booking() {
  usePageMeta(SEO.booking);
  const [params] = useSearchParams();
  const service = SERVICES.find((s) => s.id === params.get('service'))?.id ?? '';

  return (
    <>
      <PageHeader title="Book Your Appointment" intro="Fill in your event details, then send the enquiry to Prassana." />
      <Section>
        <BookingForm key={service} initialService={service} />
      </Section>
    </>
  );
}
