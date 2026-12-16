import { Check } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import BookingButton from '../components/BookingButton.jsx';
import Media from '../components/Media.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Section from '../components/Section.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import useGallery from '../hooks/useGallery.js';
import usePageMeta from '../hooks/usePageMeta.js';
import { BUSINESS } from '../utils/business.js';
import { SERVICES } from '../utils/content.js';
import { serviceImage } from '../utils/gallery.js';
import { priceFor } from '../utils/pricing.js';
import NotFound from './NotFound.jsx';

function Detail({ service }) {
  const { id, title, description, details, art } = service;
  const { items } = useGallery();
  const image = serviceImage(id, items);
  usePageMeta([`${title} with Home Service`, `${title} by Prassana in Thuraiyur, Musiri, Trichy and Perambalur. ${description}`]);

  return (
    <>
      <PageHeader title={title} intro={description} />
      <Section>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="card aspect-square overflow-hidden">
            <Media image={image} art={art} alt={image ? `${title} by ${BUSINESS.name}` : `Placeholder illustration for ${title}`} />
          </div>
          <div>
            <h2 className="text-3xl">What to know</h2>
            <ul className="mt-4 space-y-3">
              {details.map((d) => (
                <li key={d} className="flex gap-3"><Check size={20} className="mt-0.5 shrink-0 text-gold-dark" aria-hidden="true" />{d}</li>
              ))}
            </ul>
            <p className="mt-6 font-serif text-3xl text-gold-dark">{priceFor(id)}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <BookingButton service={id} />
              <WhatsAppButton message={`Hi ${BUSINESS.artist}, I would like to know about ${title}.`} label="Ask on WhatsApp" />
            </div>
            <p className="mt-6"><Link to="/services" className="inline-block py-2 text-sm underline">All services</Link></p>
          </div>
        </div>
      </Section>
    </>
  );
}

export default function ServiceDetail() {
  const { serviceId } = useParams();
  const service = SERVICES.find((s) => s.id === serviceId);
  return service ? <Detail key={service.id} service={service} /> : <NotFound />;
}
