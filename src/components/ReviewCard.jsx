import { SERVICES } from '../utils/content.js';
import StarRating from './StarRating.jsx';

export default function ReviewCard({ review }) {
  const service = SERVICES.find((s) => s.id === review.service)?.title;
  return (
    <article className="card flex h-full flex-col p-7">
      <StarRating value={review.rating} />
      <blockquote className="mt-4 flex-1 break-words text-brown/85">{review.text}</blockquote>
      <p className="mt-5 font-serif text-xl">{review.name}</p>
      {service && <p className="text-xs text-brown/70">{service}</p>}
    </article>
  );
}
