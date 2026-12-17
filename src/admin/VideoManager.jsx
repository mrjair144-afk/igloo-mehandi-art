
import { useEffect, useState } from 'react';
import { getAuth } from 'firebase/auth';

const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

const CATEGORIES = [
  'Bridal',
  'Arabic',
  'Simple',
  'Engagement & Wedding',
  'Festival & Functions',
];

const emptyForm = {
  title: '',
  description: '',
  category: 'Bridal',
  instagram_url: '',
  thumbnail_url: '',
  is_published: false,
};

export default function VideoManager() {
  const [videos, setVideos] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  async function getHeaders() {
    const user = getAuth().currentUser;

    if (!user) {
      throw new Error('Please sign in again.');
    }

    const token = await user.getIdToken();

    return {
      Authorization: `Bearer ${token}`,
    };
  }

  async function apiRequest(path, options = {}) {
    const headers = await getHeaders();

    const response = await fetch(`${API_URL}/api/videos${path}`, {
      ...options,
      headers: {
        ...headers,
        ...options.headers,
      },
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Request failed.');
    }

    return result;
  }

  async function loadVideos() {
    setLoading(true);

    try {
      const result = await apiRequest('');
      setVideos(result.videos || []);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadVideos();
  }, []);

  function updateField(event) {
    const { name, value, type, checked } = event.target;

    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  function editVideo(video) {
    setEditingId(video.id);
    setFile(null);

    setForm({
      title: video.title || '',
      description: video.description || '',
      category: video.category || 'Bridal',
      instagram_url: video.instagram_url || '',
      thumbnail_url: video.thumbnail_url || '',
      is_published: Boolean(video.is_published),
    });

    setMessage('');
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
    setFile(null);
  }

  async function saveVideo(event) {
    event.preventDefault();
    setSaving(true);
    setMessage('');

    try {
      let result;

      if (editingId) {
        result = await apiRequest(`/${editingId}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(form),
        });
      } else {
        const data = new FormData();

        Object.entries(form).forEach(([key, value]) => {
          data.append(key, String(value));
        });

        if (file) {
          data.append('video', file);
        }

        result = await apiRequest('/upload', {
          method: 'POST',
          body: data,
        });
      }

      setMessage(editingId ? 'Video updated successfully.' : 'Video added successfully.');
      resetForm();
      await loadVideos();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function deleteVideo(id) {
    if (!window.confirm('Delete this video permanently?')) return;

    try {
      await apiRequest(`/${id}`, { method: 'DELETE' });

      setMessage('Video deleted successfully.');

      if (editingId === id) resetForm();

      await loadVideos();
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <section className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-brown">Video Management</h2>
        <p className="mt-1 text-sm text-brown/70">
          Manage mehndi videos and Instagram Reels.
        </p>
      </div>

      <form
        onSubmit={saveVideo}
        className="max-w-3xl space-y-4 rounded-2xl border border-gold/30 bg-white p-5"
      >
        <h3 className="text-lg font-semibold text-brown">
          {editingId ? 'Edit Video' : 'Add New Video'}
        </h3>

        <input
          name="title"
          value={form.title}
          onChange={updateField}
          placeholder="Video title"
          maxLength={120}
          required
          className="w-full rounded-lg border p-3"
        />

        <textarea
          name="description"
          value={form.description}
          onChange={updateField}
          placeholder="Description"
          rows="3"
          className="w-full rounded-lg border p-3"
        />

        <select
          name="category"
          value={form.category}
          onChange={updateField}
          className="w-full rounded-lg border p-3"
        >
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>

        {!editingId && (
          <div>
            <label className="mb-2 block text-sm font-medium text-brown">
              Upload video (optional)
            </label>
            <input
              type="file"
              accept="video/mp4,video/webm,video/quicktime"
              onChange={(event) => setFile(event.target.files?.[0] || null)}
              className="w-full rounded-lg border p-3"
            />
            <p className="mt-1 text-xs text-brown/60">
              Maximum file size: 100 MB.
            </p>
          </div>
        )}

        <input
          name="instagram_url"
          type="url"
          value={form.instagram_url}
          onChange={updateField}
          placeholder="Instagram Reel URL (optional)"
          className="w-full rounded-lg border p-3"
        />

        <input
          name="thumbnail_url"
          type="url"
          value={form.thumbnail_url}
          onChange={updateField}
          placeholder="Thumbnail image URL (optional)"
          className="w-full rounded-lg border p-3"
        />

        <label className="flex items-center gap-2 text-sm text-brown">
          <input
            type="checkbox"
            name="is_published"
            checked={form.is_published}
            onChange={updateField}
          />
          Publish video on website
        </label>

        <div className="flex flex-wrap gap-3">
          <button disabled={saving} className="btn btn-primary" type="submit">
            {saving ? 'Saving...' : editingId ? 'Update Video' : 'Add Video'}
          </button>

          {editingId && (
            <button type="button" onClick={resetForm} className="btn btn-outline">
              Cancel
            </button>
          )}
        </div>
      </form>

      {message && (
        <p role="status" className="text-sm text-brown">{message}</p>
      )}

      <div>
        <h3 className="mb-4 text-xl font-semibold text-brown">Existing Videos</h3>

        {loading ? (
          <p>Loading videos...</p>
        ) : videos.length === 0 ? (
          <p className="rounded-xl bg-beige/50 p-6 text-brown/70">
            No videos added yet.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((video) => (
              <article
                key={video.id}
                className="rounded-xl border border-gold/30 bg-white p-4"
              >
                {video.thumbnail_url && (
                  <img
                    src={video.thumbnail_url}
                    alt={video.title}
                    className="mb-3 aspect-video w-full rounded-lg object-cover"
                  />
                )}

                <h4 className="font-semibold text-brown">{video.title}</h4>
                <p className="mt-1 text-xs text-brown/60">{video.category}</p>
                <p className="mt-2 text-sm">
                  Status: {video.is_published ? 'Published' : 'Draft'}
                </p>

                <div className="mt-4 flex gap-2">
                  <button type="button" onClick={() => editVideo(video)} className="btn btn-outline">
                    Edit
                  </button>
                  <button type="button" onClick={() => deleteVideo(video.id)} className="btn btn-outline">
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
