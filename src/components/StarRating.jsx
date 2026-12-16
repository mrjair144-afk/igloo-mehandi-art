import { Star } from 'lucide-react';

const STARS = [1, 2, 3, 4, 5];
const fill = (on) => (on ? 'fill-gold text-gold' : 'text-brown/30');

// Read-only by default. Pass onChange to use it as a form input.
export default function StarRating({ value = 0, onChange, error }) {
  if (!onChange) {
    return (
      <div className="flex gap-1" role="img" aria-label={value ? `${value} out of 5 stars` : 'No rating yet'}>
        {STARS.map((n) => <Star key={n} size={18} className={fill(n <= value)} aria-hidden="true" />)}
      </div>
    );
  }
  return (
    <fieldset aria-describedby={error ? 'rating-error' : undefined}>
      <legend className="text-sm font-medium">Your rating</legend>
      <div className="flex">
        {STARS.map((n) => (
          <label key={n} className="grid size-11 cursor-pointer place-items-center rounded-full has-focus-visible:outline-2">
            <input type="radio" name="rating" value={n} checked={value === n} onChange={() => onChange(n)} className="sr-only" />
            <Star size={28} className={fill(n <= value)} aria-hidden="true" />
            <span className="sr-only">{n} stars</span>
          </label>
        ))}
      </div>
      {error && <p id="rating-error" className="text-sm text-red-700">{error}</p>}
    </fieldset>
  );
}
