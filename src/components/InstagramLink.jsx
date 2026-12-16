import { AtSign } from 'lucide-react';
import { CONTACT } from '../utils/business.js';

export default function InstagramLink({ className = 'btn btn-outline', label = 'Instagram' }) {
  return (
    <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className={className}>
      <AtSign size={18} aria-hidden="true" /> {label}
    </a>
  );
}
