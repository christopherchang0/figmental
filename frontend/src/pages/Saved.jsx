import { useEffect, useState } from 'react';
import { useSaved } from '../context/SavedContext.jsx';
import { api } from '../lib/api.js';
import QuoteCard from '../components/content/QuoteCard.jsx';
import VideoCard from '../components/content/VideoCard.jsx';
import StoryCard from '../components/content/StoryCard.jsx';
import { Bookmark } from 'lucide-react';

export default function Saved() {
  const { saved } = useSaved();
  const [content, setContent] = useState({ quotes: [], videos: [], stories: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!saved.length) { setLoading(false); return; }

    // Fetch all content once, then filter to saved ids
    Promise.all([
      api.getQuotes({ limit: 100 }),
      api.getVideos({ limit: 100 }),
      api.getStories({ limit: 100 }),
    ]).then(([quotes, videos, stories]) => {
      const savedQuoteIds = new Set(saved.filter(s => s.content_type === 'quote').map(s => s.content_id));
      const savedVideoIds = new Set(saved.filter(s => s.content_type === 'video').map(s => s.content_id));
      const savedStoryIds = new Set(saved.filter(s => s.content_type === 'story').map(s => s.content_id));
      setContent({
        quotes: (quotes ?? []).filter(q => savedQuoteIds.has(q.id)),
        videos: (videos ?? []).filter(v => savedVideoIds.has(v.id)),
        stories: (stories ?? []).filter(s => savedStoryIds.has(s.id)),
      });
    }).finally(() => setLoading(false));
  }, [saved]);

  const empty = !loading && !content.quotes.length && !content.videos.length && !content.stories.length;

  return (
    <div className="space-y-8 pb-16">
      <div>
        <h1 className="text-2xl font-bold text-uplift-800">Saved</h1>
        <p className="text-slate-500 mt-1 text-sm">Things you&apos;ve bookmarked to come back to.</p>
      </div>

      {loading && (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => <div key={i} className="card animate-pulse h-28 bg-uplift-50" />)}
        </div>
      )}

      {empty && (
        <div className="card text-center py-16">
          <Bookmark size={40} className="mx-auto text-uplift-200 mb-3" />
          <p className="text-slate-500 font-medium">Nothing saved yet</p>
          <p className="text-slate-400 text-sm mt-1">
            Tap the bookmark icon on any quote, video, or story to save it here.
          </p>
        </div>
      )}

      {content.quotes.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xs font-semibold text-uplift-500 uppercase tracking-widest">Quotes</h2>
          {content.quotes.map(q => <QuoteCard key={q.id} quote={q} />)}
        </section>
      )}

      {content.videos.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xs font-semibold text-uplift-500 uppercase tracking-widest">Videos</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {content.videos.map(v => <VideoCard key={v.id} video={v} />)}
          </div>
        </section>
      )}

      {content.stories.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xs font-semibold text-uplift-500 uppercase tracking-widest">Stories</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {content.stories.map(s => <StoryCard key={s.id} story={s} />)}
          </div>
        </section>
      )}
    </div>
  );
}
