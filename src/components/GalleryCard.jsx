import Media from './Media.jsx';

export default function GalleryCard({ item, onOpen }) {
  return (
    <figure className="card card-hover animate-fade-in overflow-hidden">
      <button type="button" onClick={onOpen} className="block aspect-[4/5] w-full cursor-zoom-in" aria-label={`View ${item.title} full screen`}>
        <Media image={item.thumb} alt={item.alt} art={item.art} />
      </button>
      <figcaption className="px-3 py-3 text-center font-serif text-lg leading-tight">{item.title}</figcaption>
    </figure>
  );
}
