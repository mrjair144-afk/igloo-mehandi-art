import { Home, Images } from 'lucide-react';
import { Link } from 'react-router-dom';
import BookingButton from './BookingButton.jsx';
import LocationList from './LocationList.jsx';
import Mandala from './Mandala.jsx';
import Media from './Media.jsx';

// The arch shows the first featured photo; until one exists it holds decorative line art.
export default function HeroSection({ photo }) {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-cream via-cream to-beige">
      <Mandala className="pointer-events-none absolute -top-32 -left-32 size-96 text-gold/20" />
      <div className="container-page relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[6fr_5fr]">
        <div className="animate-fade-in">
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-white/80 px-4 py-2 text-sm">
            <Home size={16} className="text-gold-dark" aria-hidden="true" />
            Home Service Available
          </p>
          <h1 className="mt-6 text-[2.75rem] sm:text-6xl lg:text-7xl">
            Beautiful Mehndi, <span className="text-gold-dark italic">Beautiful Memories</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-brown/80">
            Make your special occasions unforgettable with beautiful and elegant mehndi designs by Prassana.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BookingButton label="Book Your Appointment" />
            <Link to="/gallery" className="btn btn-outline">
              <Images size={18} aria-hidden="true" />
              Explore Gallery
            </Link>
          </div>
          <LocationList className="mt-8" />
        </div>
        <div className="mx-auto w-full max-w-sm rounded-t-[12rem] rounded-b-3xl border border-gold/60 p-3">
          <div className="aspect-[4/5] overflow-hidden rounded-t-[11rem] rounded-b-2xl bg-brown">
            {photo ? (
              <Media image={photo.image} alt={photo.alt} eager />
            ) : (
              <div className="grid size-full place-items-center p-8">
                <Mandala className="w-full text-gold" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
