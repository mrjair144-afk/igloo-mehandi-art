import { Home, Mail, Phone } from 'lucide-react';
import { BUSINESS, CONTACT } from '../utils/business.js';
import InstagramLink from './InstagramLink.jsx';
import LocationList from './LocationList.jsx';
import WhatsAppButton from './WhatsAppButton.jsx';

export default function ContactDetails() {
  return (
    <address className="card mx-auto max-w-2xl p-8 text-center not-italic">
      <h2 className="text-3xl break-words">{BUSINESS.name}</h2>
      <p className="mt-1">Artist: {BUSINESS.artist}</p>
      <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-beige/60 px-4 py-2 text-sm">
        <Home size={16} aria-hidden="true" /> Home Service Available
      </p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <WhatsAppButton />
        <InstagramLink label={BUSINESS.instagramName} />
      </div>
      {CONTACT.phone && <p className="mt-4"><a className="inline-flex items-center gap-2 py-2" href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}><Phone size={18} aria-hidden="true" />{CONTACT.phone}</a></p>}
      {CONTACT.email && <p><a className="inline-flex items-center gap-2 py-2 break-all" href={`mailto:${CONTACT.email}`}><Mail size={18} aria-hidden="true" />{CONTACT.email}</a></p>}
      <p className="mt-6 mb-3 text-sm font-medium">We visit homes in</p>
      <LocationList className="justify-center" />
    </address>
  );
}
