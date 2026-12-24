import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Home,
  Map,
  Code2,
  BookOpen,
  User,
  Flame,
  Snowflake,
  Sparkles,
  WifiOff,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useSeason } from '../context/SeasonContext.jsx';
import SeasonBackdrop from './greenhouse/SeasonBackdrop.jsx';
import MorningReminder from './MorningReminder.jsx';
import GardenerBot from './greenhouse/GardenerBot.jsx';

const NAV_ITEMS = [
  { to: '/', label: 'Garden', icon: Home },
  { to: '/map', label: 'Map', icon: Map },
  { to: '/practice', label: 'Practice', icon: Code2 },
  { to: '/cards', label: 'Cards', icon: BookOpen },
  { to: '/profile', label: 'Me', icon: User },
];

export default function Layout({ children }) {
  const { user, streak, isOffline } = useAuth();
  const { season } = useSeason();
  const location = useLocation();
  const [decorationsOn, setDecorationsOn] = useState(true);
  const initial = (user?.name || 'D').charAt(0).toUpperCase();

  return (
    <div
      className="min-h-screen flex flex-col font-nunito relative"
      style={{ backgroundColor: 'var(--season-bg)', color: 'var(--season-ink)' }}
    >
      {/* Seasonal petals / light rain / leaves strictly behind content */}
      <SeasonBackdrop enabled={decorationsOn} />

      {/* Daily 10 AM practice reminder with snooze */}
      <MorningReminder />

      {/* Voice Gardener DSA Helper */}
      <GardenerBot />

      {/* Clean Top Bar matching reference */}
      <header className="relative z-30 print:hidden">
        <div className="max-w-5xl mx-auto px-4 pt-4 pb-2 flex items-center justify-between gap-2">
          <NavLink to="/profile" className="flex items-center gap-2.5 min-w-0">
            <div
              className="w-9 h-9 rounded-full text-white font-extrabold flex items-center justify-center shrink-0 shadow-sm"
              style={{ backgroundColor: 'var(--season-heading)' }}
            >
              {initial}
            </div>
            <div className="leading-tight min-w-0">
              <div
                className="font-extrabold text-sm sm:text-base truncate"
                style={{ color: 'var(--season-ink)' }}
              >
                {user?.name || 'DSA Quest'}
              </div>
              <div
                className="text-xs font-bold"
                style={{ color: 'var(--season-muted)' }}
              >
                {season.shortLabel}
              </div>
            </div>
          </NavLink>

          <div className="flex items-center gap-2">
            {streak && (
              <div
                className="flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-xs font-extrabold"
                style={{
                  backgroundColor: 'var(--season-surface-soft)',
                  borderColor: 'var(--season-border)',
                  color: 'var(--season-ink)',
                }}
              >
                <span className="inline-flex items-center gap-1" title="Current streak">
                  <Flame className="w-3.5 h-3.5" style={{ color: 'var(--season-heading)' }} />
                  <span>Streak {streak.current}</span>
                </span>
                <span className="w-px h-3" style={{ backgroundColor: 'var(--season-border)' }} />
                <span className="inline-flex items-center gap-1" title="Streak freezes left">
                  <Snowflake className="w-3.5 h-3.5" style={{ color: 'var(--season-heading)' }} />
                  <span>Freezes {streak.freezesAvailable}</span>
                </span>
              </div>
            )}
            <button
              type="button"
              onClick={() => setDecorationsOn((v) => !v)}
              aria-label={
                decorationsOn
                  ? `Pause ${season.toggleLabel}`
                  : `Show ${season.toggleLabel}`
              }
              title={
                decorationsOn
                  ? `${season.name} decorations on (click to pause)`
                  : `${season.name} decorations paused (click to resume)`
              }
              className="w-9 h-9 rounded-full flex items-center justify-center border transition-colors"
              style={{
                backgroundColor: decorationsOn ? 'var(--season-heading)' : 'var(--season-surface)',
                borderColor: decorationsOn ? 'var(--season-heading)' : 'var(--season-border)',
                color: decorationsOn ? '#FFFFFF' : 'var(--season-muted)',
              }}
            >
              <Sparkles className="w-4 h-4" />
            </button>
          </div>
        </div>

        {isOffline && (
          <div
            className="max-w-5xl mx-auto px-4 mt-1"
          >
            <div
              className="rounded-xl text-xs font-bold py-1.5 px-4 text-center flex items-center justify-center gap-1.5 border"
              style={{
                backgroundColor: 'var(--season-surface)',
                borderColor: 'var(--season-border)',
                color: 'var(--season-heading)',
              }}
            >
              <WifiOff className="w-3.5 h-3.5" />
              Offline mode — your saved Revision Cards still work!
            </div>
          </div>
        )}
      </header>

      {/* Main Content (above seasonal decorations) */}
      <main
        className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-4 pt-3 pb-28 animate-pop-in motion-reduce:animate-none"
        key={location.pathname}
      >
        {children}
      </main>

      {/* Floating Pill Bottom Navigation Bar matching reference */}
      <nav
        aria-label="Primary navigation"
        className="fixed bottom-3 inset-x-0 z-30 px-3 sm:px-4 pb-[env(safe-area-inset-bottom)] print:hidden"
      >
        <div
          className="max-w-5xl mx-auto rounded-full border shadow-[0_8px_24px_rgba(0,0,0,0.08)] h-14 px-2 grid grid-cols-5"
          style={{
            backgroundColor: 'var(--season-surface)',
            borderColor: 'var(--season-border)',
          }}
        >
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className="flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 text-[11px] sm:text-xs font-extrabold rounded-full transition-colors"
              style={({ isActive }) => ({
                color: isActive ? 'var(--season-heading)' : 'var(--season-muted)',
              })}
            >
              <Icon className="w-4 h-4 sm:hidden" />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
