import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Sparkles, BookOpen, Video, MessageCircle, Bookmark, LogOut, Settings } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import clsx from 'clsx';

const navItems = [
  { to: '/', label: 'Home', icon: Sparkles },
  { to: '/videos', label: 'Videos', icon: Video },
  { to: '/stories', label: 'Stories', icon: BookOpen },
  { to: '/chat', label: 'Lumi', icon: MessageCircle },
  { to: '/saved', label: 'Saved', icon: Bookmark },
];

export default function Navbar() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-uplift-100">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-bold text-uplift-700 text-lg">
          <span className="w-7 h-7 rounded-xl bg-uplift-600 flex items-center justify-center">
            <Sparkles size={15} className="text-white" />
          </span>
          Uplift
        </Link>

        {/* Nav */}
        <nav className="hidden sm:flex items-center gap-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                clsx('btn-ghost text-xs sm:text-sm gap-1.5', isActive && 'bg-uplift-100 text-uplift-700 font-medium')
              }
            >
              <Icon size={15} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Auth actions */}
        <div className="flex items-center gap-2">
          {user?.user_metadata?.role === 'admin' && (
            <Link to="/admin" className="btn-ghost text-xs gap-1.5">
              <Settings size={14} /> Admin
            </Link>
          )}
          {user ? (
            <button onClick={handleSignOut} className="btn-ghost text-xs gap-1.5">
              <LogOut size={14} /> Sign out
            </button>
          ) : (
            <Link to="/auth" className="btn-primary text-xs py-2 px-4">Sign in</Link>
          )}
        </div>
      </div>

      {/* Mobile bottom nav */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-uplift-100 flex">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              clsx('flex-1 flex flex-col items-center gap-0.5 py-2 text-xs transition-colors',
                isActive ? 'text-uplift-600' : 'text-slate-400')
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </div>
    </header>
  );
}
