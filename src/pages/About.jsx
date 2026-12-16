import { Flower2, Home, Leaf, Sparkles } from 'lucide-react';
import AreasServed from '../components/AreasServed.jsx';
import CTASection from '../components/CTASection.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Section from '../components/Section.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { BUSINESS } from '../utils/business.js';
import { SEO } from '../utils/seo.js';

const TOPICS = [
  { icon: Sparkles, title: 'Business overview', text: `${BUSINESS.name} offers professional mehndi designs: bridal, non-bridal, engagement, festival, traditional and all-occasion.` },
  { icon: Flower2, title: 'Our mehndi philosophy', text: 'Every occasion is personal. A design should suit the person wearing it and the moment being celebrated.' },
  { icon: Leaf, title: 'Organic cones', text: 'We use 100% organic mehndi cones. If you have sensitive skin or allergies, please tell us before your appointment.' },
  { icon: Home, title: 'Home service', text: 'Prassana can come to your home, so you can relax with family while your mehndi is applied.' },
];

export default function About() {
  usePageMeta(SEO.about);
  return (
    <>
      <PageHeader title="About the Artist" intro={BUSINESS.description} />
      <Section title="Meet Prassana">
        <div className="mx-auto max-w-2xl text-center text-brown/80">
          <p className="text-lg">Prassana is the artist behind {BUSINESS.name}, creating mehndi for weddings, engagements, festivals and family celebrations.</p>
          <p className="mt-4 text-sm italic">Prassana's personal story and photo will be added soon.</p>
        </div>
      </Section>
      <Section tone="bg-beige/60">
        <div className="grid gap-6 md:grid-cols-2">
          {TOPICS.map(({ icon: Icon, title, text }) => (
            <article key={title} className="card card-hover p-8">
              <Icon size={28} className="text-gold-dark" aria-hidden="true" />
              <h2 className="mt-4 text-3xl">{title}</h2>
              <p className="mt-3 text-brown/80">{text}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section title="Service Locations"><AreasServed /></Section>
      <CTASection />
    </>
  );
}
