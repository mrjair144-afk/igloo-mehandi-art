import { Link } from 'react-router-dom';
import { serviceImage } from '../utils/gallery.js';
import { BUSINESS } from '../utils/business.js';
import { priceFor } from '../utils/pricing.js';
import BookingButton from './BookingButton.jsx';
import Media from './Media.jsx';

export default function ServiceCard({ service, gallery }) {
  const { id, title, description, icon: Icon, art } = service;
  const image = serviceImage(id, gallery);
  return (
    <article className="card card-hover flex flex-col overflow-hidden">
      <div className="aspect-[4/3]">
        <Media image={image} art={art} alt={image ? `${title} by ${BUSINESS.name}` : `Placeholder illustration for ${title}`} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="flex items-center gap-2 text-2xl">
          <Icon size={20} className="shrink-0 text-gold-dark" aria-hidden="true" />
          {title}
        </h3>
        <p className="mt-2 flex-1 text-sm text-brown/75">{description}</p>
        <p className="mt-4 font-serif text-xl text-gold-dark">{priceFor(id)}</p>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <Link to={`/services/${id}`} className="btn btn-outline px-3">View Details<span className="sr-only"> of {title}</span></Link>
          <BookingButton service={id} className="px-3" icon={false} />
        </div>
      </div>
    </article>
  );
}
