import { Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import useCollection from '../hooks/useCollection.js';
import { REVIEWS } from '../utils/content.js';
import ReviewCard from './ReviewCard.jsx';

export default function ReviewList({ limit, invite = true }) {
  const { data, loading, error } = useCollection('reviews');
  const reviews = [...data, ...REVIEWS].slice(0, limit);

  if (loading) return <p role="status" className="text-center">Loading reviews…</p>;

  if (!reviews.length) {
    return (
      <div className="card mx-auto max-w-xl p-10 text-center">
        <Quote className="mx-auto text-gold" size={32} aria-hidden="true" />
        <p className="mt-4 font-serif text-2xl">{error || 'Customer reviews are coming soon.'}</p>
        {invite && <Link to="/reviews" className="btn btn-outline mt-6">Share your feedback</Link>}
      </div>
    );
  }
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {reviews.map((r) => <ReviewCard key={r.id} review={r} />)}
    </div>
  );
}
