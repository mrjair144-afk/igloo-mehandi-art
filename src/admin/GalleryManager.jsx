import { Star, Trash2, Upload, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import FormField from '../components/FormField.jsx';
import useCollection from '../hooks/useCollection.js';
import { deletePhoto, setFeatured, uploadPhoto } from '../services/galleryService.js';
import { adminError } from '../utils/adminErrors.js';
import { CATEGORIES } from '../utils/gallery.js';
import { ACCEPTED_FILES, fileProblem } from '../utils/image.js';

const categoryOptions = CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>);
let nextKey = 0;

export default function GalleryManager() {
  const { data: photos, loading, error: loadError, reload } = useCollection('gallery');
  const [category, setCategory] = useState('bridal');
  const [queue, setQueue] = useState([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const queueRef = useRef(queue);
  queueRef.current = queue;

  // Free preview memory when leaving the page.
  useEffect(() => () => queueRef.current.forEach((q) => URL.revokeObjectURL(q.preview)), []);

  const patch = (key, changes) => setQueue((q) => q.map((item) => (item.key === key ? { ...item, ...changes } : item)));

  const addFiles = (e) => {
    const added = [];
    const rejected = [];
    for (const file of e.target.files) {
      const problem = fileProblem(file);
      if (problem) rejected.push(`${file.name}: ${problem}`);
      else added.push({ key: ++nextKey, file, preview: URL.createObjectURL(file), category, caption: '', uploading: false, progress: 0, error: '' });
    }
    setQueue((q) => [...q, ...added]);
    setMessage(rejected.join(' '));
    e.target.value = '';
  };

  const remove = (item) => {
    URL.revokeObjectURL(item.preview);
    setQueue((q) => q.filter((x) => x.key !== item.key));
  };

  const uploadAll = async () => {
    setBusy(true);
    setMessage('');
    let done = 0;
    let failed = 0;
    for (const item of queueRef.current) {
      try {
        patch(item.key, { error: '', uploading: true, progress: 0 });
        await uploadPhoto(item.file, item, (progress) => patch(item.key, { progress }));
        remove(item);
        done += 1;
      } catch (error) {
        console.error(error);
        patch(item.key, { error: adminError(error), uploading: false, progress: 0 });
        failed += 1;
      }
    }
    const retry = 'Failed photos stay in the list so you can retry.';
    if (!done) setMessage(`Upload failed. Nothing was saved. ${retry}`);
    else setMessage(failed ? `${done} uploaded, ${failed} failed. ${retry}` : `${done} uploaded.`);
    setBusy(false);
    reload();
  };

  const run = async (action) => {
    setMessage('');
    try {
      await action();
    } catch (error) {
      console.error(error);
      setMessage(adminError(error));
    }
    reload();
  };

  return (
    <section aria-label="Gallery manager">
      <div className="card p-5 sm:p-8">
        <h2 className="text-3xl">Upload photos</h2>
        <p className="mt-1 text-sm">Only upload your own original work. JPG, PNG or WebP.</p>
        <div className="mt-4 grid items-end gap-4 sm:grid-cols-2">
          <FormField label="Category for new photos" name="new-category" as="select" value={category} onChange={(e) => setCategory(e.target.value)}>
            {categoryOptions}
          </FormField>
          <label className="btn btn-outline cursor-pointer has-focus-visible:outline-2">
            <Upload size={18} aria-hidden="true" /> Choose photos
            <input type="file" accept={ACCEPTED_FILES} multiple className="sr-only" onChange={addFiles} disabled={busy} />
          </label>
        </div>

        {queue.length > 0 && (
          <>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Photos waiting to upload">
              {queue.map((item) => (
                <li key={item.key} className="card p-3">
                  <img src={item.preview} alt={`Preview of ${item.file.name}`} className="aspect-square w-full rounded-xl bg-cream object-contain" />
                  <FormField label="Category" name={`category-${item.key}`} as="select" value={item.category} disabled={busy} onChange={(e) => patch(item.key, { category: e.target.value })}>
                    {categoryOptions}
                  </FormField>
                  <FormField label="Caption (optional)" name={`caption-${item.key}`} maxLength={80} value={item.caption} disabled={busy} onChange={(e) => patch(item.key, { caption: e.target.value })} />
                  {item.uploading && (
                    <p className="mt-2 flex items-center gap-2 text-sm">
                      <progress className="w-full accent-gold" value={item.progress} max="1" aria-label="Upload progress" />
                      {Math.round(item.progress * 100)}%
                    </p>
                  )}
                  {item.error && <p role="alert" className="mt-2 text-sm text-red-700">{item.error}</p>}
                  <button type="button" className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm underline" onClick={() => remove(item)} disabled={busy}>
                    <X size={16} aria-hidden="true" /> Remove
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" className="btn btn-primary mt-6 w-full sm:w-auto" onClick={uploadAll} disabled={busy}>
              {busy ? 'Uploading…' : `Upload ${queue.length} photo${queue.length > 1 ? 's' : ''}`}
            </button>
          </>
        )}
        <p role="status" className="mt-3 text-sm">{message}</p>
      </div>

      <h2 className="mt-10 text-3xl">Uploaded photos ({photos.length})</h2>
      <p className="mt-1 text-sm">The first featured photo appears at the top of the home page.</p>
      {loading && <p role="status" className="mt-4">Loading…</p>}
      {loadError && <p role="alert" className="mt-4 text-sm text-red-700">{loadError}</p>}
      <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        {photos.map((photo) => {
          const label = CATEGORIES.find((c) => c.id === photo.category)?.label;
          return (
            <li key={photo.id} className="card overflow-hidden">
              <img src={photo.thumbUrl} alt={photo.caption || label} loading="lazy" className="aspect-square w-full object-cover" />
              <p className="px-3 pt-2 text-sm">{photo.caption || label}</p>
              <div className="flex flex-wrap justify-between gap-1 px-2 pb-2">
                <button type="button" className="inline-flex min-h-11 items-center gap-1 px-1 text-sm" aria-pressed={Boolean(photo.featured)} onClick={() => run(() => setFeatured(photo.id, !photo.featured))}>
                  <Star size={16} className={photo.featured ? 'fill-gold text-gold' : ''} aria-hidden="true" /> Featured
                </button>
                <button type="button" className="inline-flex min-h-11 items-center gap-1 px-1 text-sm text-red-700" onClick={() => window.confirm('Delete this photo permanently?') && run(() => deletePhoto(photo))}>
                  <Trash2 size={16} aria-hidden="true" /> Delete
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
