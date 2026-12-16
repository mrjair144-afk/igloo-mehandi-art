import { MessageCircle } from 'lucide-react';
import { useState } from 'react';
import useForm from '../hooks/useForm.js';
import { BUSINESS, whatsappLink } from '../utils/business.js';
import { SERVICES } from '../utils/content.js';
import { bookingMessage } from '../utils/messages.js';
import { todayISO, validateBooking } from '../utils/validation.js';
import EnquiryResult from './EnquiryResult.jsx';
import FormErrorSummary from './FormErrorSummary.jsx';
import FormField from './FormField.jsx';

const LOCATIONS = [...BUSINESS.locations, 'Other'];
const EVENT_TYPES = ['Wedding', 'Reception', 'Engagement', 'Festival', 'Baby Shower', 'Birthday', 'Other'];

export default function BookingForm({ initialService = '' }) {
  const [result, setResult] = useState(null);
  const { errors, bind, onSubmit, reset } = useForm(
    { name: '', phone: '', email: '', service: initialService, eventType: '', date: '', time: '', location: '', address: '', notes: '' },
    validateBooking,
    (values) => {
      const message = bookingMessage(values);
      const href = whatsappLink(message);
      // Must run directly inside the click, or browsers block the new tab.
      if (href) window.open(href, '_blank', 'noopener,noreferrer');
      setResult({ message, opened: Boolean(href) });
    },
  );

  if (result) {
    return <EnquiryResult title="Your enquiry is ready" {...result} onEdit={() => setResult(null)} onReset={() => { reset(); setResult(null); }} />;
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card mx-auto grid max-w-2xl gap-5 p-6 sm:grid-cols-2 sm:p-8">
      <FormErrorSummary errors={errors} />
      <FormField label="Customer name" autoComplete="name" maxLength={80} {...bind('name')} />
      <FormField label="Phone number" type="tel" inputMode="tel" autoComplete="tel" maxLength={16} {...bind('phone')} />
      <FormField label="Mehndi service" as="select" {...bind('service')}>
        <option value="">Choose a service</option>
        {SERVICES.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
      </FormField>
      <FormField label="Event type" as="select" {...bind('eventType')}>
        <option value="">Choose an event type</option>
        {EVENT_TYPES.map((t) => <option key={t}>{t}</option>)}
      </FormField>
      <FormField label="Event date" type="date" min={todayISO()} {...bind('date')} />
      <FormField label="Event location" as="select" {...bind('location')}>
        <option value="">Choose a location</option>
        {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
      </FormField>
      <FormField label="Preferred time (optional)" type="time" {...bind('time')} />
      <FormField label="Email (optional)" type="email" autoComplete="email" maxLength={120} {...bind('email')} />
      <FormField label="Full address (optional)" as="textarea" rows={2} autoComplete="street-address" maxLength={300} wrapperClass="sm:col-span-2" {...bind('address')} />
      <FormField label="Additional message (optional)" as="textarea" rows={3} maxLength={500} wrapperClass="sm:col-span-2" {...bind('notes')} />
      <button type="submit" className="btn btn-primary sm:col-span-2">
        <MessageCircle size={18} aria-hidden="true" /> Book on WhatsApp
      </button>
    </form>
  );
}
