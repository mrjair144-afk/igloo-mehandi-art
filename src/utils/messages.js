import { BUSINESS } from './business.js';
import { SERVICES } from './content.js';

const lines = (...parts) => parts.filter((p) => p !== false && p !== null && p !== undefined).join('\n');
const optional = (label, value) => (value.trim() ? `${label}: ${value.trim()}` : null);
const indianDate = (iso) => iso.split('-').reverse().join('-');

export const bookingMessage = (v) =>
  lines(
    `Hello ${BUSINESS.artist}!`,
    '',
    'I would like to enquire about a Mehndi appointment.',
    '',
    `Name: ${v.name.trim()}`,
    `Service: ${SERVICES.find((s) => s.id === v.service)?.title}`,
    `Event Type: ${v.eventType}`,
    `Event Date: ${indianDate(v.date)}`,
    v.time ? `Preferred Time: ${v.time}` : null,
    `Location: ${v.location}`,
    optional('Address', v.address),
    `Phone: ${v.phone.trim()}`,
    optional('Email', v.email),
    optional('Additional Message', v.notes),
    '',
    'Please share the details and pricing.',
    '',
    'Thank you!',
  );

export const contactMessage = (v) =>
  lines(`Hello ${BUSINESS.artist}!`, '', v.message.trim(), '', `Name: ${v.name.trim()}`, `Phone: ${v.phone.trim()}`);

export const reviewMessage = (v) =>
  lines(`Hello ${BUSINESS.artist}, here is my review.`, `Name: ${v.name.trim()}`, `Rating: ${v.rating} out of 5`, v.text.trim());
