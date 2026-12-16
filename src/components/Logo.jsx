import { Link } from 'react-router-dom';
import { BUSINESS } from '../utils/business.js';

export default function Logo({ light = false }) {
  return (
    <Link to="/" className={`inline-block leading-none ${light ? 'text-cream' : 'text-brown'}`}>
      <span className="block font-serif text-xl font-bold whitespace-nowrap sm:text-2xl">{BUSINESS.name}</span>
      <span className={`mt-1 block text-[0.65rem] tracking-[0.3em] uppercase ${light ? 'text-gold' : 'text-gold-dark'}`}>by {BUSINESS.artist}</span>
    </Link>
  );
}
