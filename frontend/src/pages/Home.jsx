import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api.js';
import QuoteCard from '../components/content/QuoteCard.jsx';
import VideoCard from '../components/content/VideoCard.jsx';
import StoryCard from '../components/content/StoryCard.jsx';
import { ArrowRight, MessageCircle } from 'lucide-react';

export default function Home() {
  const [quote, setQuote] = useState(null);
  const [videos, setVideos] = useState([]);
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.getDailyQuote(),
      api.getVideos({ limit: 3 }),
      api.getStories({ limit: 2 }),
    ]).then(([q, v, s]) => {
      setQuote(q);
      setVideos(v ?? []);
      setStories(s ?? []);
    }).finally(() => setLoading(false));
  }, []);

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div className="space-y-10 pb-16">
      {/* Hero */}
      <section className="text-center pt-6 pb-2">
        <p className="text-sm text-slate-400 mb-2">{today}</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-uplift-800 mb-3">
          How are you feeling today?
        </h1>
        <p className="text-slate-500 max-w-md mx-auto">
          You deserve support, hope, and a gentle reminder that you&apos;re doing better than you think.
        </p>
      </section>

      {/* Daily quote */}
      <section>
        <h2 className="text-xs font-semibold text-uplift-500 uppercase tracking-widest mb-3">
          Today&apos;s Quote
        </h2>
        {loading ? (
          <div className="card animate-pulse h-32 bg-uplift-100" />
        ) : (
          <QuoteCard quote={quote} featured />
        )}
      </section>

      {/* Lumi CTA */}
      <section className="card bg-gradient-to-br from-teal-500 to-teal-600 text-white">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center flex-shrink-0">
            <MessageCircle size={24} />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-lg">Talk to Lumi</h3>
            <p className="text-teal-100 text-sm mt-0.5">
              Your AI support companion — warm, grounded, and always here.
            </p>
          </div>
          <Link to="/chat" className="btn-secondary bg-white/20 border-white/30 text-white hover:bg-white/30 text-sm">
            Chat <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* Videos preview */}
      {videos.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-semibold text-uplift-500 uppercase tracking-widest">
              Uplifting Videos
            </h2>
            <Link to="/videos" className="text-xs text-uplift-600 hover:text-uplift-800 font-medium flex items-center gap-1">
              View all <ArrowRight size={12} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {videos.map((v) => <VideoCard key={v.id} video={v} />)}
          </div>
        </section>
      )}

      {/* Stories preview */}
      {stories.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-semibold text-uplift-500 uppercase tracking-widest">
              Real Stories
            </h2>
            <Link to="/stories" className="text-xs text-uplift-600 hover:text-uplift-800 font-medium flex items-center gap-1">
              View all <ArrowRight size={12} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {stories.map((s) => <StoryCard key={s.id} story={s} />)}
          </div>
        </section>
      )}
    </div>
  );
}
