import { useState } from 'react';
import Artwork from './Artwork.jsx';

// Shows a real photo, or a labelled placeholder drawing if there is none or it fails to load.
function Photo({ image, alt, art, contain, eager }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (!image || failed) {
    return (
      <div className="relative size-full">
        <Artwork variant={art} label={alt} />
        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-white/90 px-3 py-1 text-xs whitespace-nowrap">
          {failed ? 'Photo unavailable' : 'Placeholder'}
        </span>
      </div>
    );
  }
  return (
    <img src={image} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async"
      ref={(img) => img?.complete && img.naturalWidth && setLoaded(true)}
      onLoad={() => setLoaded(true)} onError={() => setFailed(true)}
      className={`size-full transition-opacity duration-500 ${contain ? 'object-contain' : 'object-cover'} ${loaded ? '' : 'opacity-0'}`} />
  );
}

// Keyed by source, so a newly loaded photo never inherits an old error state.
export default function Media(props) {
  return <Photo key={props.image ?? 'placeholder'} {...props} />;
}
