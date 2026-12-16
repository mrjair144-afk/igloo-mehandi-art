import PageHeader from '../components/PageHeader.jsx';
import ReviewForm from '../components/ReviewForm.jsx';
import ReviewList from '../components/Reviews.jsx';
import Section from '../components/Section.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { SEO } from '../utils/seo.js';

export default function Reviews() {
  usePageMeta(SEO.reviews);
  return (
    <>
      <PageHeader title="Reviews" intro="Words from our customers." />
      <Section><ReviewList invite={false} /></Section>
      <Section title="Share Your Feedback" intro="Reviews are not published automatically." tone="bg-beige/60">
        <ReviewForm />
      </Section>
    </>
  );
}
