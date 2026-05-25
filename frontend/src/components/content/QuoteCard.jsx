import { Quote } from 'lucide-react';
import BookmarkButton from '../ui/BookmarkButton.jsx';

export default function QuoteCard({ quote, featured = false }) {
  if (!quote) return null;

  return (
    <div className={`card relative ${featured ? 'bg-gradient-to-br from-uplift-600 to-uplift-800 text-white' : ''}`}>
      <div className="flex items-start gap-3">
        <Quote
          size={20}
          className={`flex-shrink-0 mt-1 ${featured ? 'text-uplift-200' : 'text-uplift-400'}`}
        />
        <div className="flex-1 min-w-0">
          <p className={`text-base leading-relaxed ${featured ? 'text-white font-medium' : 'text-slate-700'}`}>
            &ldquo;{quote.text}&rdquo;
          </p>
          {quote.author && (
            <p className={`mt-2 text-sm ${featured ? 'text-uplift-200' : 'text-slate-400'}`}>
              — {quote.author}
            </p>
          )}
          {quote.category && (
            <span className={`mt-2 inline-block px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
              ${featured ? 'bg-uplift-500/50 text-uplift-100' : 'bg-uplift-100 text-uplift-700'}`}>
              {quote.category}
            </span>
          )}
        </div>
        {!featured && (
          <BookmarkButton type="quote" id={quote.id} className="flex-shrink-0" />
        )}
      </div>
    </div>
  );
}
