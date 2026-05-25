import { ExternalLink, Play } from 'lucide-react';
import BookmarkButton from '../ui/BookmarkButton.jsx';

export default function VideoCard({ video }) {
  return (
    <div className="card group flex flex-col gap-4">
      {/* Thumbnail */}
      <a
        href={video.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block relative rounded-xl overflow-hidden aspect-video bg-uplift-100"
      >
        {video.thumbnail_url ? (
          <img src={video.thumbnail_url} alt={video.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-uplift-100 to-teal-100">
            <Play size={36} className="text-uplift-500" />
          </div>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
            <Play size={20} fill="currentColor" className="text-uplift-700 ml-0.5" />
          </div>
        </div>
      </a>

      {/* Meta */}
      <div className="flex items-start gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-slate-800 leading-snug line-clamp-2">{video.title}</h3>
          {video.description && (
            <p className="mt-1 text-sm text-slate-500 line-clamp-2">{video.description}</p>
          )}
          <div className="mt-2 flex items-center gap-2 flex-wrap">
            {video.category && <span className="badge capitalize">{video.category}</span>}
            <a
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-teal-600 hover:text-teal-800 font-medium"
            >
              Watch <ExternalLink size={11} />
            </a>
          </div>
        </div>
        <BookmarkButton type="video" id={video.id} className="flex-shrink-0 -mr-1" />
      </div>
    </div>
  );
}
