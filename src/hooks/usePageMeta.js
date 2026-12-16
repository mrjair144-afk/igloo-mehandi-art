import { useEffect } from 'react';
import { BUSINESS } from '../utils/business.js';

function setMeta(attr, key, content) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export default function usePageMeta([title, description], { noIndex = false } = {}) {
  useEffect(() => {
    const full = `${title} | ${BUSINESS.name}`;
    document.title = full;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', full);
    setMeta('property', 'og:description', description);
    setMeta('name', 'robots', noIndex ? 'noindex' : 'index, follow');
  }, [title, description, noIndex]);
}
