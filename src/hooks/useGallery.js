import { useMemo } from 'react';
import { buildGallery } from '../utils/gallery.js';
import useCollection from './useCollection.js';

export default function useGallery() {
  const { data, loading, error } = useCollection('gallery');
  const items = useMemo(() => buildGallery(data), [data]);
  return { items, loading, error };
}
