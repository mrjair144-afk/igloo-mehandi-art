import { Home, Leaf } from 'lucide-react';
import LocationList from './LocationList.jsx';

export default function Highlights() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <article className="card p-8">
        <Leaf size={30} className="text-gold-dark" aria-hidden="true" />
        <h2 className="mt-4 text-3xl">100% Organic Mehndi Cones</h2>
        <p className="mt-3 text-brown/80">Every design is applied using 100% organic mehndi cones. If you have sensitive skin or allergies, please mention it when booking.</p>
      </article>
      <article className="card p-8">
        <Home size={30} className="text-gold-dark" aria-hidden="true" />
        <h2 className="mt-4 text-3xl">Home Service</h2>
        <p className="mt-3 mb-5 text-brown/80">Enjoy your mehndi in the comfort of your own home.</p>
        <LocationList />
      </article>
    </div>
  );
}
