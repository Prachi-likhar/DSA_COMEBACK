import { NavLink, useLocation } from 'react-router-dom';
import {
  Home,
  Map,
  Code2,
  BookOpen,
  User,
  Flame,
  Snowflake,
  Moon,
  Sun,
  WifiOff,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/map', label: 'Map', icon: Map },
  { to: '/practice', label: 'Practice', icon: Code2 },
  { to: '/cards', label: 'Cards', icon: BookOpen },
  { to: '/profile', label: 'Me', icon: User },
];

export default function Layout({ children }) {
  const { user, streak, isOffline } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const initial = (user?.name || 'D').charAt(0).toUpperCase();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      {/* Top Bar — always shows whose account this is */}
      <header className="sticky top-0 z-30 bg-white/85 dark:bg-slate-900/85 backdrop-blur border-b border-slate-200/70 dark:border-slate-800">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between gap-2">
          <NavLink to="/profile" className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-full bg-accent-600 text-white font-bold flex items-center justify-center shrink-0 shadow-sm">
              {initial}
            </div>
            <div className="leading-tight min-w-0">
              <div className="font-bold text-sm truncate text-slate-900 dark:text-white">
                {user?.name || 'DSA Quest'}
              </div>
              <div className="text-[11px] font-medium text-accent-600 dark:text-accent-400">
                {user?.stage && user.stage !== 'unplaced' ? `${user.stage} stage` : 'My account'}
              </div>
            </div>
          </NavLink>

          <div className="flex items-center gap-2">
            {streak && (
              <div className="flex items-center gap-2 rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold">
                <span className="inline-flex items-center gap-1 text-orange-500" title="Current streak">
                  <Flame className="w-3.5 h-3.5 fill-orange-500" />
                  {streak.current}
                </span>
                <span className="w-px h-3 bg-slate-300 dark:bg-slate-700" />
                <span className="inline-flex items-center gap-1 text-sky-500" title="Streak freezes left">
                  <Snowflake className="w-3.5 h-3.5" />
                  {streak.freezesAvailable}
                </span>
              </div>
            )}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-9 h-9 rounded-full flex items-center justify-center bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" />
              )}
            </button>
          </div>
        </div>

        {isOffline && (
          <div className="bg-amber-500/15 text-amber-800 dark:text-amber-300 text-xs font-medium py-1.5 px-4 text-center flex items-center justify-center gap-1.5">
            <WifiOff className="w-3.5 h-3.5" />
            Offline mode — your saved Revision Cards still work!
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 pt-5 pb-24 animate-pop-in" key={location.pathname}>
        {children}
      </main>

      {/* Bottom Mobile-First Navigation */}
      <nav className="fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-t border-slate-200/80 dark:border-slate-800 pb-[env(safe-area-inset-bottom)]">
        <div className="max-w-3xl mx-auto px-2 h-16 grid grid-cols-5">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors ${
                  isActive
                    ? 'text-accent-600 dark:text-accent-400'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
