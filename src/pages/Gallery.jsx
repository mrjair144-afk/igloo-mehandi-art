import { useSearchParams } from 'react-router-dom';
import GalleryGrid from '../components/GalleryGrid.jsx';
import InstagramLink from '../components/InstagramLink.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Section from '../components/Section.jsx';
import useGallery from '../hooks/useGallery.js';
import usePageMeta from '../hooks/usePageMeta.js';
import { CATEGORIES } from '../utils/gallery.js';
import { SEO } from '../utils/seo.js';

const FILTERS = [{ id: 'all', label: 'All' }, ...CATEGORIES];

export default function Gallery() {
  usePageMeta(SEO.gallery);
  const { items: gallery, loading, error } = useGallery();
  // The filter lives in the URL, so a category can be shared as a link.
  const [params, setParams] = useSearchParams();
  const filter = FILTERS.some((f) => f.id === params.get('category')) ? params.get('category') : 'all';
  const items = filter === 'all' ? gallery : gallery.filter((g) => g.category === filter);
  const hasPlaceholders = items.some((i) => !i.image);

  return (
    <>
      <PageHeader title="Gallery" intro="Tap a design to view it full screen." />
      <Section>
        <div className="mb-8 flex flex-wrap justify-center gap-2 text-center" role="group" aria-label="Filter designs">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" aria-pressed={filter === f.id}
              onClick={() => setParams(f.id === 'all' ? {} : { category: f.id }, { replace: true })}
              className={`btn px-5 ${filter === f.id ? 'btn-primary' : 'btn-outline'}`}>
              {f.label}
            </button>
          ))}
        </div>
        {hasPlaceholders && <p className="mb-6 text-center text-sm">Drawings marked “Placeholder” are not customer work. Real photos will replace them.</p>}
        {loading && <p role="status" className="mb-4 text-center text-sm">Loading photos…</p>}
        {error && <p role="alert" className="mb-4 text-center text-sm text-red-700">{error}</p>}
        <GalleryGrid key={filter} items={items} />
        <p className="mt-10 text-center"><InstagramLink label="See Prassana Mehandi Art on Instagram" /></p>
      </Section>
    </>
  );
}
