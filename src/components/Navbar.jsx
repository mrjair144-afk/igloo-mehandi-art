import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../utils/content.js';
import BookingButton from './BookingButton.jsx';
import Logo from './Logo.jsx';

const linkClass = ({ isActive }) =>
  `transition-colors hover:text-gold-dark ${isActive ? 'text-gold-dark font-medium' : ''}`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const close = () => setOpen(false);

  useEffect(close, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-gold/30 bg-cream/95 backdrop-blur">
      <nav className="container-page flex h-18 items-center gap-4 justify-between" aria-label="Main">
        <Logo />
        <div className="hidden items-center gap-5 text-sm lg:flex xl:gap-8">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end className={linkClass}>{l.label}</NavLink>
          ))}
          <BookingButton label="Book Appointment" className="px-5" />
        </div>
        <button
          type="button"
          className="-mr-2 grid size-12 place-items-center lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-gold/30 bg-cream lg:hidden">
          <div className="container-page flex flex-col py-3">
            {NAV_LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end onClick={close} className={(s) => `py-3 text-lg ${linkClass(s)}`}>
                {l.label}
              </NavLink>
            ))}
            <BookingButton label="Book Appointment" className="mt-3 w-full" onClick={close} />
          </div>
        </div>
      )}
    </header>
  );
}
