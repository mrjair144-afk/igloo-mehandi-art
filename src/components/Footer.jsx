import { Link } from 'react-router-dom';
import { BUSINESS } from '../utils/business.js';
import { FOOTER_LINKS, SERVICES } from '../utils/content.js';
import InstagramLink from './InstagramLink.jsx';
import Logo from './Logo.jsx';
import WhatsAppButton from './WhatsAppButton.jsx';

const linkClass = 'inline-block py-2 hover:text-gold';

function LinkColumn({ title, links }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-lg text-gold">{title}</h2>
      <ul className="mt-2 text-sm">
        {links.map((l) => <li key={l.to}><Link to={l.to} className={linkClass}>{l.label}</Link></li>)}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="bg-brown text-cream">
      <div className="container-page grid gap-10 border-t border-cream/15 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-3 text-sm text-cream/80">{BUSINESS.description}</p>
          <div className="mt-4 flex flex-col items-start gap-3">
            <InstagramLink label={BUSINESS.instagramName} className={`${linkClass} inline-flex items-center gap-2 text-sm`} />
            <WhatsAppButton label="WhatsApp enquiry" hideWhenUnset />
          </div>
        </div>
        <LinkColumn title="Quick links" links={FOOTER_LINKS} />
        <LinkColumn title="Services" links={SERVICES.map((s) => ({ to: `/services/${s.id}`, label: s.title }))} />
        <div>
          <h2 className="text-lg text-gold">Service areas</h2>
          <ul className="mt-3 space-y-2 text-sm">{BUSINESS.locations.map((l) => <li key={l}>{l}</li>)}</ul>
          <p className="mt-4 text-sm text-cream/80">Home Service Available</p>
        </div>
      </div>
      <div className="border-t border-cream/15 py-5 pr-20 pl-5 text-center text-xs text-cream/70 sm:px-20">
        © {new Date().getFullYear()} {BUSINESS.name}
        <Link to="/admin/login" className="ml-4 inline-block py-2 underline">Admin</Link>
      </div>
    </footer>
  );
}
