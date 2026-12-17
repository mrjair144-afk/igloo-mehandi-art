
import { useEffect, useState } from 'react';
import { Play, Video, X } from 'lucide-react';
import Section from '../components/Section.jsx';
import usePageMeta from '../hooks/usePageMeta.js';

const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

const CATEGORIES = [
  { label: 'All', value: 'All' },
  { label: 'Bridal Mehndi', value: 'Bridal' },
  { label: 'Arabic Mehndi', value: 'Arabic' },
  { label: 'Simple Mehndi', value: 'Simple' },
  { label: 'Engagement & Wedding', value: 'Engagement & Wedding' },
  { label: 'Festival & Functions', value: 'Festival & Functions' },
];

export default function Videos() {
  // Fixed: usePageMeta expects an array, not an object
  usePageMeta([
    'Mehndi Videos',
    'Explore bridal, Arabic and beautiful mehndi videos by Igloo Mehandi Art.',
  ]);

  const [videos, setVideos] = useState([]);
  const [category, setCategory] = useState('All');
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadVideos() {
      try {
        setError('');

        const response = await fetch(`${API_URL}/api/videos/public`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Could not load videos.');
        }

        const result = await response.json();

        if (result.success === false) {
          throw new Error(result.message || 'Could not load videos.');
        }

        if (!controller.signal.aborted) {
          setVideos(result.videos || []);
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('Video loading error:', err);
          setError('Unable to load videos. Please try again later.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadVideos();

    return () => controller.abort();
  }, []);

  const filteredVideos =
    category === 'All'
      ? videos
      : videos.filter((video) => video.category === category);

  function getInstagramEmbed(url) {
    try {
      const parsed = new URL(url);

      if (
        !['www.instagram.com', 'instagram.com', 'm.instagram.com'].includes(
          parsed.hostname
        )
      ) {
        return null;
      }

      const match = parsed.pathname.match(
        /^\/(reel|reels|p)\/([A-Za-z0-9_-]+)/
      );

      if (!match) return null;

      return `https://www.instagram.com/${match[1]}/${match[2]}/embed/`;
    } catch {
      return null;
    }
  }

  return (
    <>
      <Section eyebrow="Watch Our Work" title="Mehndi Videos">
        <p className="mx-auto mb-8 max-w-2xl text-center text-brown/70">
          Discover beautiful bridal, Arabic and special occasion mehndi designs.
        </p>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {CATEGORIES.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setCategory(item.value)}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition ${
                category === item.value
                  ? 'border-brown bg-brown text-white'
                  : 'border-brown/20 bg-white text-brown hover:bg-beige'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="py-16 text-center text-brown/70">
            Loading videos...
          </p>
        ) : error ? (
          <div className="rounded-2xl bg-beige/50 px-5 py-16 text-center">
            <Video className="mx-auto mb-4 text-brown/50" size={48} />
            <p className="text-brown">{error}</p>
          </div>
        ) : filteredVideos.length === 0 ? (
          <div className="rounded-2xl bg-beige/50 px-5 py-16 text-center">
            <Video className="mx-auto mb-4 text-brown/50" size={48} />
            <h3 className="text-xl font-semibold text-brown">
              No videos available yet
            </h3>
            <p className="mt-2 text-brown/70">
              New mehndi videos will appear here soon.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredVideos.map((video) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setSelectedVideo(video)}
                className="group overflow-hidden rounded-2xl bg-white text-left shadow-md transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-beige">
                  {video.thumbnail_url ? (
                    <img
                      src={video.thumbnail_url}
                      alt={video.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-brown/50">
                      <Video size={48} />
                    </div>
                  )}

                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-brown shadow-lg">
                      <Play fill="currentColor" size={24} />
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-brown/60">
                    {video.category}
                  </span>

                  <h3 className="mt-2 text-lg font-semibold text-brown">
                    {video.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        )}
      </Section>

      {selectedVideo && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white p-3"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedVideo(null)}
              className="absolute right-4 top-4 z-10 rounded-full bg-white p-2 text-brown shadow"
              aria-label="Close video"
            >
              <X size={22} />
            </button>

            {selectedVideo.instagram_url ? (
              getInstagramEmbed(selectedVideo.instagram_url) ? (
                <iframe
                  src={getInstagramEmbed(selectedVideo.instagram_url)}
                  title={selectedVideo.title}
                  className="mx-auto aspect-[9/16] w-full max-w-sm"
                  allowFullScreen
                  loading="lazy"
                />
              ) : (
                <p className="p-10 text-center">
                  Invalid Instagram Reel link.
                </p>
              )
            ) : selectedVideo.video_url ? (
              <video
                src={selectedVideo.video_url}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="mx-auto max-h-[75vh] w-full rounded-xl"
              />
            ) : (
              <p className="p-10 text-center">
                Video is unavailable.
              </p>
            )}

            <h3 className="p-3 font-semibold text-brown">
              {selectedVideo.title}
            </h3>
          </div>
        </div>
      )}
    </>
  );
}
