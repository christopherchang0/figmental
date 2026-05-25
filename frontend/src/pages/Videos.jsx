import { useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import VideoCard from '../components/content/VideoCard.jsx';
import CategoryFilter from '../components/ui/CategoryFilter.jsx';

const CATEGORIES = ['anxiety', 'grief', 'motivation', 'self-compassion', 'recovery', 'hope'];

export default function Videos() {
  const [videos, setVideos] = useState([]);
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.getVideos({ ...(category && { category }), limit: 30 })
      .then((data) => setVideos(data ?? []))
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <div className="space-y-6 pb-16">
      <div>
        <h1 className="text-2xl font-bold text-uplift-800">Uplifting Videos</h1>
        <p className="text-slate-500 mt-1 text-sm">
          Carefully curated content to help you feel grounded and hopeful.
        </p>
      </div>

      <CategoryFilter categories={CATEGORIES} active={category} onChange={setCategory} />

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card animate-pulse h-56 bg-uplift-50" />
          ))}
        </div>
      ) : videos.length === 0 ? (
        <div className="card text-center py-12 text-slate-400">
          No videos in this category yet.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {videos.map((v) => <VideoCard key={v.id} video={v} />)}
        </div>
      )}
    </div>
  );
}
