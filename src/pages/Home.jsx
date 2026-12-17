
import { Link } from 'react-router-dom';

import CTASection from '../components/CTASection.jsx';
import FeatureGrid from '../components/FeatureGrid.jsx';
import GalleryGrid from '../components/GalleryGrid.jsx';
import HeroSection from '../components/HeroSection.jsx';
import InstagramLink from '../components/InstagramLink.jsx';
import ReviewList from '../components/Reviews.jsx';
import Section from '../components/Section.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import LatestVideosSection from '../components/LatestVideosSection.jsx';

import useGallery from '../hooks/useGallery.js';
import usePageMeta from '../hooks/usePageMeta.js';

import { BUSINESS } from '../utils/business.js';
import { BOOKING_STEPS, SERVICES, WHY_US } from '../utils/content.js';
import { SEO } from '../utils/seo.js';

export default function Home() {
  usePageMeta(SEO.home);

  const { items } = useGallery();

  return (
    <>
      <HeroSection photo={items.find((i) => i.image)} />

      <Section eyebrow="About the Artist" title="Meet Prassana">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-lg text-brown/80">
            Prassana is the Mehndi Artist behind {BUSINESS.name},
            offering bridal, non-bridal and all-occasion mehndi
            with home service.
          </p>

          <Link to="/about" className="btn btn-outline mt-6">
            More about Prassana
          </Link>
        </div>
      </Section>

      <Section
        eyebrow="Services"
        title="Popular Services"
        tone="bg-beige/60"
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.filter((s) => s.popular).map((s) => (
            <ServiceCard
              key={s.id}
              service={s}
              gallery={items}
            />
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Gallery"
        title="Featured Mehndi Designs"
      >
        <GalleryGrid items={items.slice(0, 6)} />

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/gallery" className="btn btn-primary">
            Explore Gallery
          </Link>

          <InstagramLink label="Follow on Instagram" />
        </div>
      </Section>

      {/* Latest Mehndi Videos */}
      <LatestVideosSection limit={3} />

      <Section
        title="Why Choose Us?"
        tone="bg-beige/60"
      >
        <FeatureGrid items={WHY_US} />
      </Section>

      <Section title="How Booking Works">
        <FeatureGrid items={BOOKING_STEPS} numbered />
      </Section>

      <Section
        eyebrow="Testimonials"
        title="Customer Testimonials"
        tone="bg-beige/60"
      >
        <ReviewList limit={3} />
      </Section>

      <CTASection />
    </>
  );
}
