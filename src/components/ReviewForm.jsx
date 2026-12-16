import { useState } from 'react';
import useForm from '../hooks/useForm.js';
import { reviewMessage } from '../utils/messages.js';
import { validateReview } from '../utils/validation.js';
import EnquiryResult from './EnquiryResult.jsx';
import FormField from './FormField.jsx';
import StarRating from './StarRating.jsx';

export default function ReviewForm() {
  const [message, setMessage] = useState('');
  const { values, errors, setValue, bind, onSubmit, reset } = useForm(
    { name: '', rating: 0, text: '' },
    validateReview,
    (v) => setMessage(reviewMessage(v)),
  );

  if (message) {
    return <EnquiryResult title="Your review is ready" message={message} onEdit={() => setMessage('')} onReset={() => { reset(); setMessage(''); }} />;
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card mx-auto grid max-w-xl gap-5 p-6 sm:p-8">
      <FormField label="Your name" autoComplete="name" maxLength={80} {...bind('name')} />
      <StarRating value={values.rating} error={errors.rating} onChange={(n) => setValue('rating', n)} />
      <FormField label="Your feedback" as="textarea" rows={4} maxLength={600} {...bind('text')} />
      <button type="submit" className="btn btn-primary">Submit Review</button>
    </form>
  );
}
