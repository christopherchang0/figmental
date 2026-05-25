import { useState } from 'react';
import { ChevronDown, ChevronUp, User } from 'lucide-react';
import BookmarkButton from '../ui/BookmarkButton.jsx';
import clsx from 'clsx';

export default function StoryCard({ story }) {
  const [expanded, setExpanded] = useState(false);
  const preview = story.body.slice(0, 200);
  const hasMore = story.body.length > 200;

  return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-slate-800 leading-snug">{story.title}</h3>
        <BookmarkButton type="story" id={story.id} className="flex-shrink-0 -mr-1 -mt-1" />
      </div>

      <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
        {expanded ? story.body : preview}
        {!expanded && hasMore && '…'}
      </p>

      <div className="flex items-center justify-between mt-1">
        <div className="flex items-center gap-2">
          {story.author_name && (
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <User size={12} />
              {story.author_name}
            </span>
          )}
          {story.category && (
            <span className="badge capitalize">{story.category}</span>
          )}
        </div>
        {hasMore && (
          <button
            onClick={() => setExpanded((v) => !v)}
            className={clsx('btn-ghost text-xs py-1 px-2')}
          >
            {expanded ? (
              <><ChevronUp size={13} /> Less</>
            ) : (
              <><ChevronDown size={13} /> Read more</>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
