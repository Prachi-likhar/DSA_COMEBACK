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
  CloudLightning,
  WifiOff,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import AutumnBackdrop from './greenhouse/AutumnBackdrop.jsx';

const NAV_ITEMS = [
  { to: '/', label: 'Garden', icon: Home },
  { to: '/map', label: 'Map', icon: Map },
  { to: '/practice', label: 'Practice', icon: Code2 },
  { to: '/cards', label: 'Cards', icon: BookOpen },
  { to: '/profile', label: 'Me', icon: User },
];

export default function Layout({ children }) {
  const { user, streak, isOffline } = useAuth();
  const location = useLocation();
  const [stormEnabled, setStormEnabled] = useState(true);
  const initial = (user?.name || 'D').charAt(0).toUpperCase();

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF4EA] text-[#2A2118] font-nunito relative">
      {/* Autumn falling leaves, distant thunderstorm & reactive rain/bloom */}
      <AutumnBackdrop stormEnabled={stormEnabled} />

      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[#FFFDF9]/95 border-b border-[#E6D5BE] backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-2">
          <NavLink to="/profile" className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-full bg-[#C45B33] text-white font-extrabold flex items-center justify-center shrink-0">
              {initial}
            </div>
            <div className="leading-tight min-w-0">
              <div className="font-extrabold text-sm truncate text-[#2A2118]">
                {user?.name || 'DSA Quest'}
              </div>
              <div className="text-[11px] font-bold text-[#2D5A3D]">
                {user?.stage && user.stage !== 'unplaced'
                  ? `${user.stage} · Autumn Garden`
                  : 'Autumn Garden'}
              </div>
            </div>
          </NavLink>

          <div className="flex items-center gap-2">
            {streak && (
              <div className="flex items-center gap-2 rounded-full bg-[#F4E7D5] border border-[#E0CAAE] px-3 py-1.5 text-xs font-extrabold text-[#2A2118]">
                <span className="inline-flex items-center gap-1 text-[#C45B33]" title="Current streak">
                  <Flame className="w-3.5 h-3.5" />
                  {streak.current}
                </span>
                <span className="w-px h-3 bg-[#D4BC9E]" />
                <span className="inline-flex items-center gap-1 text-[#2D5A3D]" title="Streak freezes left">
                  <Snowflake className="w-3.5 h-3.5" />
                  {streak.freezesAvailable}
                </span>
              </div>
            )}
            <button
              type="button"
              onClick={() => setStormEnabled((v) => !v)}
              aria-label={stormEnabled ? 'Pause autumn leaves and storm' : 'Resume autumn leaves and storm'}
              title={stormEnabled ? 'Autumn storm on (click to pause)' : 'Autumn storm paused (click to turn on)'}
              className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors ${
                stormEnabled
                  ? 'bg-[#2D5A3D] border-[#2D5A3D] text-white'
                  : 'bg-[#F4E7D5] border-[#E0CAAE] text-[#6B5340]'
              }`}
            >
              <CloudLightning className="w-4 h-4" />
            </button>
          </div>
        </div>

        {isOffline && (
          <div className="bg-[#EFE3C8] text-[#5C441E] text-xs font-bold py-1.5 px-4 text-center flex items-center justify-center gap-1.5">
            <WifiOff className="w-3.5 h-3.5" />
            Offline mode — your saved Revision Cards still work!
          </div>
        )}
      </header>

      {/* Main Content (above falling leaves) */}
      <main
        className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-4 pt-6 pb-24 animate-pop-in motion-reduce:animate-none"
        key={location.pathname}
      >
        {children}
      </main>

      {/* Bottom Mobile-First Navigation */}
      <nav className="fixed bottom-0 inset-x-0 z-30 bg-[#FFFDF9]/95 border-t border-[#E6D5BE] backdrop-blur-sm pb-[env(safe-area-inset-bottom)]">
        <div className="max-w-5xl mx-auto px-2 h-16 grid grid-cols-5">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 text-[11px] font-extrabold transition-colors ${
                  isActive ? 'text-[#C45B33]' : 'text-[#6B5340] hover:text-[#2A2118]'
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
