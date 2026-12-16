import { Send } from 'lucide-react';
import { useState } from 'react';
import useForm from '../hooks/useForm.js';
import { whatsappLink } from '../utils/business.js';
import { contactMessage } from '../utils/messages.js';
import { validateContact } from '../utils/validation.js';
import EnquiryResult from './EnquiryResult.jsx';
import FormErrorSummary from './FormErrorSummary.jsx';
import FormField from './FormField.jsx';

export default function ContactForm() {
  const [result, setResult] = useState(null);
  const { errors, bind, onSubmit, reset } = useForm({ name: '', phone: '', message: '' }, validateContact, (values) => {
    const message = contactMessage(values);
    const href = whatsappLink(message);
    if (href) window.open(href, '_blank', 'noopener,noreferrer');
    setResult({ message, opened: Boolean(href) });
  });

  if (result) {
    return <EnquiryResult title="Your message is ready" {...result} onEdit={() => setResult(null)} onReset={() => { reset(); setResult(null); }} />;
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card mx-auto grid max-w-xl gap-5 p-6 sm:p-8">
      <FormErrorSummary errors={errors} />
      <FormField label="Your name" autoComplete="name" maxLength={80} {...bind('name')} />
      <FormField label="Phone number" type="tel" inputMode="tel" autoComplete="tel" maxLength={16} {...bind('phone')} />
      <FormField label="Message" as="textarea" rows={4} maxLength={600} {...bind('message')} />
      <button type="submit" className="btn btn-primary"><Send size={18} aria-hidden="true" /> Send via WhatsApp</button>
    </form>
  );
}
