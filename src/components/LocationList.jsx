import { MapPin } from 'lucide-react';
import { BUSINESS } from '../utils/business.js';

export default function LocationList({ className = '' }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label="Service areas">
      {BUSINESS.locations.map((place) => (
        <li key={place} className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-white px-4 py-1.5 text-sm text-brown">
          <MapPin size={14} className="text-gold-dark" aria-hidden="true" />
          {place}
        </li>
      ))}
    </ul>
  );
}
