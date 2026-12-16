import { ChevronLeft, ChevronRight, Maximize, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import Media from './Media.jsx';

const control = 'grid size-12 place-items-center rounded-full bg-white/10 hover:bg-white/25';

// A native <dialog> keeps focus inside, closes on Escape and restores focus afterwards.
export default function GalleryLightbox({ items, index, onChange, onClose }) {
  const ref = useRef(null);
  const stage = useRef(null);
  const touchX = useRef(null);
  const item = items[index];
  const step = (delta) => onChange((index + delta + items.length) % items.length);
  const canFullscreen = Boolean(document.fullscreenEnabled);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      dialog.close();
    };
  }, []);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  const toggleFullscreen = () => {
    const request = document.fullscreenElement ? document.exitFullscreen() : stage.current.requestFullscreen(); // <dialog> itself cannot go full screen
    request?.catch((error) => console.warn('Full screen is not available', error));
  };

  const onTouchEnd = (e) => {
    const moved = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
  };

  return (
    <dialog ref={ref} aria-label="Image viewer" onKeyDown={onKeyDown}
      onCancel={(e) => { e.preventDefault(); onClose(); }} onClose={() => { if (!ref.current?.open) onClose(); }}
      className="m-0 h-dvh max-h-none w-screen max-w-none animate-fade-in bg-[#1d110d] p-0 text-cream">
      <div ref={stage} className="flex h-full flex-col bg-[#1d110d]">
        <div className="flex items-center justify-between gap-2 p-3">
          <p className="text-sm" aria-live="polite">{item.title} · {index + 1} of {items.length}</p>
          <div className="flex gap-2">
            {canFullscreen && <button type="button" className={control} onClick={toggleFullscreen} aria-label="Toggle full screen"><Maximize size={20} aria-hidden="true" /></button>}
            <button type="button" className={control} onClick={onClose} aria-label="Close viewer" autoFocus><X size={22} aria-hidden="true" /></button>
          </div>
        </div>
        <div className="min-h-0 flex-1" onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }} onTouchEnd={onTouchEnd}>
          <div key={item.id} className="mx-auto size-full max-w-4xl animate-fade-in">
            <Media image={item.image} alt={item.alt} art={item.art} contain />
          </div>
        </div>
        <div className="flex justify-center gap-6 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
          <button type="button" className={control} onClick={() => step(-1)} aria-label="Previous image"><ChevronLeft aria-hidden="true" /></button>
          <button type="button" className={control} onClick={() => step(1)} aria-label="Next image"><ChevronRight aria-hidden="true" /></button>
        </div>
      </div>
    </dialog>
  );
}
