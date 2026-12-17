
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Video } from 'lucide-react';

const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export default function LatestVideosSection({ limit = 3 }) {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadVideos() {
      try {
        const response = await fetch(`${API_URL}/api/videos/public`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Could not load videos.');
        }

        const result = await response.json();

        if (!controller.signal.aborted) {
          setVideos((result.videos || []).slice(0, limit));
        }
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Latest videos error:', error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadVideos();

    return () => controller.abort();
  }, [limit]);

  if (!loading && videos.length === 0) return null;

  return (
    <section className="bg-beige/60 px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brown">
            Watch Our Work
          </span>

          <h2 className="mt-3 text-3xl font-bold text-brown sm:text-4xl">
            Latest Mehndi Videos
          </h2>

          <p className="mt-3 text-brown/70">
            Explore beautiful mehndi designs and special moments.
          </p>
        </div>

        {loading ? (
          <p className="text-center text-brown/70">
            Loading videos...
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((video) => (
              <Link
                to="/videos"
                key={video.id}
                className="group overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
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
                      <Play size={24} fill="currentColor" />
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
              </Link>
            ))}
          </div>
        )}

        <div className="mt-10 text-center">
          <Link to="/videos" className="btn btn-primary">
            View All Videos
          </Link>
        </div>
      </div>
    </section>
  );
}
