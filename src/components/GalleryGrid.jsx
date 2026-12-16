import { useState } from 'react';
import GalleryCard from './GalleryCard.jsx';
import GalleryLightbox from './GalleryLightbox.jsx';

export default function GalleryGrid({ items }) {
  const [index, setIndex] = useState(null);
  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
        {items.map((item, i) => <GalleryCard key={item.id} item={item} onOpen={() => setIndex(i)} />)}
      </div>
      {index !== null && items[index] && (
        <GalleryLightbox items={items} index={index} onChange={setIndex} onClose={() => setIndex(null)} />
      )}
    </>
  );
}
