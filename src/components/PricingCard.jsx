import { priceFor } from '../utils/pricing.js';
import BookingButton from './BookingButton.jsx';

export default function PricingCard({ service }) {
  return (
    <article className="card card-hover flex flex-col p-7 text-center">
      <h3 className="text-2xl">{service.title}</h3>
      <p className="mt-4 font-serif text-3xl text-gold-dark">{priceFor(service.id)}</p>
      <ul className="mt-4 flex-1 space-y-2 text-sm text-brown/75">
        {service.details.map((d) => <li key={d}>{d}</li>)}
      </ul>
      <BookingButton service={service.id} className="mt-6" />
    </article>
  );
}
