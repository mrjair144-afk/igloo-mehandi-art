import { Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { whatsappLink } from '../utils/business.js';
import InstagramLink from './InstagramLink.jsx';
import WhatsAppButton from './WhatsAppButton.jsx';

// Temporary submission step: nothing is stored, the customer sends the message themselves.
export default function EnquiryResult({ title, message, opened = false, onEdit, onReset }) {
  const [copyState, setCopyState] = useState('');
  const heading = useRef(null);
  const hasWhatsApp = Boolean(whatsappLink(message));

  useEffect(() => heading.current?.focus(), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopyState('Copied. Paste it into your Instagram message.');
    } catch {
      setCopyState('Could not copy automatically. Please select the text above and copy it.');
    }
  };

  return (
    <div className="card animate-fade-in mx-auto max-w-xl p-6 text-center sm:p-8">
      <span className="mx-auto grid size-14 place-items-center rounded-full bg-beige text-gold-dark"><Check aria-hidden="true" /></span>
      <h2 ref={heading} tabIndex={-1} className="mt-4 text-3xl">{title}</h2>
      <p className="mt-2 text-sm font-medium">
        {opened
          ? 'WhatsApp should have opened. Press send there to deliver your message. If it did not open, use the button below.'
          : 'It has not been sent yet. Send it using one of the options below.'}
        {' '}Nothing is saved on this website.
      </p>
      <pre className="mt-5 rounded-xl bg-cream p-4 text-left font-sans text-sm break-words whitespace-pre-wrap">{message}</pre>
      <div className="mt-5 flex flex-col gap-3">
        {hasWhatsApp && <WhatsAppButton message={message} label="Open WhatsApp" />}
        <button type="button" className="btn btn-outline" onClick={copy}><Copy size={18} aria-hidden="true" /> Copy details</button>
        <InstagramLink label="Open Instagram" />
      </div>
      <p role="status" className="mt-3 text-sm">{copyState}</p>
      <p className="mt-4 flex justify-center gap-6 text-sm">
        <button type="button" className="py-2 underline" onClick={onEdit}>Edit details</button>
        <button type="button" className="py-2 underline" onClick={onReset}>Start again</button>
      </p>
    </div>
  );
}
