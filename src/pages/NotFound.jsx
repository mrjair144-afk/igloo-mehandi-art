import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { SEO } from '../utils/seo.js';

export default function NotFound() {
  usePageMeta(SEO.notFound, { noIndex: true });
  return (
    <>
      <PageHeader title="Page not found" intro="That page does not exist." />
      <p className="py-12 text-center"><Link to="/" className="btn btn-primary">Back to home</Link></p>
    </>
  );
}
