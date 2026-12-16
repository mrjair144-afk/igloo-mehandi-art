import { useState } from 'react';
import FormField from '../components/FormField.jsx';
import ReviewCard from '../components/ReviewCard.jsx';
import StarRating from '../components/StarRating.jsx';
import useCollection from '../hooks/useCollection.js';
import useForm from '../hooks/useForm.js';
import { deleteReview, saveReview } from '../services/reviewService.js';
import { adminError } from '../utils/adminErrors.js';
import { SERVICES } from '../utils/content.js';
import { validateReview } from '../utils/validation.js';

const EMPTY = { name: '', rating: 0, text: '', service: '' };

function ReviewEditor({ review, onDone, onCancel }) {
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const { values, errors, setValue, bind, onSubmit, reset } = useForm(
    review ? { name: review.name, rating: review.rating, text: review.text, service: review.service ?? '' } : EMPTY,
    validateReview,
    async (v) => {
      setBusy(true);
      setStatus('');
      try {
        await saveReview(review?.id, v);
        reset();
        setStatus('Review saved.');
        onDone();
      } catch (error) {
        console.error(error);
        setStatus(adminError(error));
      }
      setBusy(false);
    },
  );

  return (
    <form onSubmit={onSubmit} noValidate className="card grid gap-4 p-5 sm:p-8">
      <h2 className="text-3xl">{review ? 'Edit review' : 'Add a review'}</h2>
      <p className="text-sm">Only publish real feedback that the customer agreed to share.</p>
      <FormField label="Customer name" maxLength={80} {...bind('name')} />
      <StarRating value={values.rating} error={errors.rating} onChange={(n) => setValue('rating', n)} />
      <FormField label="Service (optional)" as="select" {...bind('service')}>
        <option value="">Not specified</option>
        {SERVICES.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
      </FormField>
      <FormField label="Review message" as="textarea" rows={4} maxLength={600} {...bind('text')} />
      <button type="submit" className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save review'}</button>
      {review && <button type="button" className="btn btn-outline" onClick={onCancel}>Cancel editing</button>}
      <p role="status" className="text-sm">{status}</p>
    </form>
  );
}

export default function ReviewManager() {
  const { data: reviews, loading, error: loadError, reload } = useCollection('reviews');
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState('');

  const remove = async (review) => {
    if (!window.confirm(`Delete the review from ${review.name}?`)) return;
    try {
      await deleteReview(review.id);
      if (editing?.id === review.id) setEditing(null);
      setMessage('Review deleted.');
    } catch (error) {
      console.error(error);
      setMessage(adminError(error));
    }
    reload();
  };

  return (
    <section aria-label="Review manager" className="grid items-start gap-8 lg:grid-cols-2">
      <ReviewEditor key={editing?.id ?? 'new'} review={editing} onDone={() => { setEditing(null); reload(); }} onCancel={() => setEditing(null)} />
      <div>
        <h2 className="text-3xl">Published ({reviews.length})</h2>
        <p role="status" className="text-sm">{loading ? 'Loading…' : message}</p>
        {loadError && <p role="alert" className="text-sm text-red-700">{loadError}</p>}
        <ul className="mt-3 grid gap-4">
          {reviews.map((review) => (
            <li key={review.id}>
              <ReviewCard review={review} />
              <div className="flex gap-6 px-2">
                <button type="button" className="min-h-11 text-sm underline" onClick={() => { setEditing(review); window.scrollTo({ top: 0 }); }}>Edit</button>
                <button type="button" className="min-h-11 text-sm text-red-700 underline" onClick={() => remove(review)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
