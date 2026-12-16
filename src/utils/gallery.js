/*
 * Photos come from two places:
 *  1. Admin uploads (Firebase) - sign in at /admin/login.
 *  2. Optional files in src/assets/gallery/ named <category>-<anything>.jpg
 *     and src/assets/services/<service-id>.jpg
 * Use only genuine photos of Prassana's work - never AI-generated or stock images.
 */
import { BUSINESS } from './business.js';

const galleryFiles = import.meta.glob('../assets/gallery/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
});
const serviceFiles = import.meta.glob('../assets/services/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
});

export const CATEGORIES = [
  { id: 'bridal', label: 'Bridal Mehndi', art: 'mandala' },
  { id: 'non-bridal', label: 'Non-Bridal Mehndi', art: 'vine' },
  { id: 'engagement', label: 'Engagement Mehndi', art: 'ring' },
  { id: 'traditional', label: 'Traditional Mehndi', art: 'lotus' },
  { id: 'festival', label: 'Festival Mehndi', art: 'paisley' },
  { id: 'arabic', label: 'Arabic Designs', art: 'vine' },
  { id: 'simple', label: 'Simple Designs', art: 'paisley' },
  { id: 'foot', label: 'Foot Mehndi', art: 'foot' },
];

const fileName = (path) => path.split('/').pop().toLowerCase();

const toItem = ({ id, category, caption = '', image, thumb, featured = false }) => {
  const label = CATEGORIES.find((c) => c.id === category)?.label ?? 'Mehndi design';
  const title = caption || label;
  return { id, category, title, alt: `${title} - ${label} by ${BUSINESS.name}`, image, thumb: thumb ?? image, featured };
};

const localItems = Object.entries(galleryFiles)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, image]) =>
    toItem({ id: path, category: CATEGORIES.find((c) => fileName(path).startsWith(`${c.id}-`))?.id, image }),
  );

// Real photos (featured first), then a placeholder for each category that has none.
export function buildGallery(uploaded = []) {
  const photos = [
    ...uploaded.map((p) => toItem({ ...p, image: p.url, thumb: p.thumbUrl })),
    ...localItems,
  ].sort((a, b) => Number(b.featured) - Number(a.featured));

  const placeholders = CATEGORIES.filter((c) => !photos.some((p) => p.category === c.id)).map((c) => ({
    id: `placeholder-${c.id}`,
    category: c.id,
    title: c.label,
    alt: `Placeholder illustration for ${c.label}. Not customer work.`,
    image: null,
    thumb: null,
    art: c.art,
  }));

  return [...photos, ...placeholders];
}

// A file for this service wins; otherwise the best uploaded photo in the same category.
export const serviceImage = (id, gallery = []) =>
  Object.entries(serviceFiles).find(([path]) => fileName(path).replace(/\.\w+$/, '') === id)?.[1]
  ?? gallery.find((item) => item.category === id && item.image)?.thumb
  ?? null;
