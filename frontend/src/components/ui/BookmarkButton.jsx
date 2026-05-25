import { Bookmark } from 'lucide-react';
import clsx from 'clsx';
import { useSaved } from '../../context/SavedContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

export default function BookmarkButton({ type, id, className }) {
  const { user } = useAuth();
  const { isSaved, toggle } = useSaved();
  const navigate = useNavigate();
  const saved = isSaved(type, id);

  const handleClick = async (e) => {
    e.stopPropagation();
    if (!user) { navigate('/auth'); return; }
    await toggle(type, id);
  };

  return (
    <button
      onClick={handleClick}
      aria-label={saved ? 'Remove from saved' : 'Save'}
      className={clsx(
        'p-2 rounded-lg transition-colors',
        saved ? 'text-uplift-600 bg-uplift-100 hover:bg-uplift-200' : 'text-slate-400 hover:text-uplift-600 hover:bg-uplift-50',
        className
      )}
    >
      <Bookmark size={16} fill={saved ? 'currentColor' : 'none'} />
    </button>
  );
}
