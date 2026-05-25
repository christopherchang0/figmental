import { useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import StoryCard from '../components/content/StoryCard.jsx';
import CategoryFilter from '../components/ui/CategoryFilter.jsx';

const CATEGORIES = ['anxiety', 'grief', 'recovery', 'self-compassion', 'hope', 'resilience'];

export default function Stories() {
  const [stories, setStories] = useState([]);
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.getStories({ ...(category && { category }), limit: 30 })
      .then((data) => setStories(data ?? []))
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <div className="space-y-6 pb-16">
      <div>
        <h1 className="text-2xl font-bold text-uplift-800">Real Stories</h1>
        <p className="text-slate-500 mt-1 text-sm">
          Real people, real journeys. You&apos;re not alone in yours.
        </p>
      </div>

      <CategoryFilter categories={CATEGORIES} active={category} onChange={setCategory} />

      {loading ? (
        <div className="grid sm:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="card animate-pulse h-40 bg-uplift-50" />
          ))}
        </div>
      ) : stories.length === 0 ? (
        <div className="card text-center py-12 text-slate-400">
          No stories in this category yet.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {stories.map((s) => <StoryCard key={s.id} story={s} />)}
        </div>
      )}
    </div>
  );
}
