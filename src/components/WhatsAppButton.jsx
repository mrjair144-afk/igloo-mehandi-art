import { MessageCircle } from 'lucide-react';
import { BUSINESS, whatsappLink } from '../utils/business.js';

const DEFAULT_MESSAGE = `Hi ${BUSINESS.artist}, I would like to ask about a mehndi booking.`;

// Set VITE_WHATSAPP_NUMBER to switch these on. No number is ever made up.
export default function WhatsAppButton({ message = DEFAULT_MESSAGE, label = 'WhatsApp', floating = false, hideWhenUnset = false }) {
  const href = whatsappLink(message);

  if (!href) {
    if (floating || hideWhenUnset) return null;
    return (
      <button type="button" disabled className="btn border border-brown/25 text-brown/60">
        <MessageCircle size={18} aria-hidden="true" /> WhatsApp coming soon
      </button>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={floating ? 'Chat on WhatsApp' : undefined}
      className={floating
        ? 'fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full bg-[#1f7a4d] text-white shadow-lg'
        : 'btn bg-[#1f7a4d] text-white hover:bg-[#19663f]'}>
      <MessageCircle size={floating ? 26 : 18} aria-hidden="true" />
      {!floating && label}
    </a>
  );
}
