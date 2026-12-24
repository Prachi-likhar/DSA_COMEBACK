import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Droplets,
  Sprout,
  Sun,
  Briefcase,
  BookOpen,
  Lock,
} from 'lucide-react';
import { apiRequest } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useSeason } from '../context/SeasonContext.jsx';
import { SEASON_ORDER, SEASONS } from '../theme/seasons.js';
import { derivePlantState } from '../components/greenhouse/PlantPotSvg.jsx';
import GardenPathView from '../components/greenhouse/GardenPathView.jsx';
import SeasonSwitcher from '../components/greenhouse/SeasonSwitcher.jsx';
import GoogleFocusNotification from '../components/GoogleFocusNotification.jsx';

const PREV_STATES_KEY = 'dsa_quest_plant_states';

export default function HomePage() {
  const { user, streak, setStreak, isOffline } = useAuth();
  const { season, seasonId, unlocks, setTopicsSnapshot } = useSeason();
  const navigate = useNavigate();

  const [topics, setTopics] = useState([]);
  const [session, setSession] = useState(null);
  const [googleFocusReminder, setGoogleFocusReminder] = useState(null);
  const [changedSlugs, setChangedSlugs] = useState({});
  const [loadError, setLoadError] = useState('');
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState(false);

  const loadGreenhouse = () => {
    if (isOffline) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setLoadError('');

    Promise.all([
      apiRequest('/checkin/today').catch(() => null),
      apiRequest('/topics').catch((err) => {
        setLoadError(err.message || 'Could not load your garden topics.');
        return null;
      }),
    ]).then(([checkinData, topicsData]) => {
      if (checkinData) {
        setSession(checkinData.session || null);
        setGoogleFocusReminder(checkinData.googleFocusReminder || null);
        if (checkinData.streak) setStreak(checkinData.streak);
      }

      if (topicsData?.topics) {
        const list = topicsData.topics;
        setTopics(list);
        setTopicsSnapshot(list);

        try {
          const rawPrev = localStorage.getItem(PREV_STATES_KEY);
          const prev = rawPrev ? JSON.parse(rawPrev) : null;
          const next = {};
          const changed = {};
          for (const t of list) {
            const st = derivePlantState(t);
            next[t.slug] = st;
            if (prev && prev[t.slug] && prev[t.slug] !== st) {
              changed[t.slug] = true;
            }
          }
          setChangedSlugs(changed);
          localStorage.setItem(PREV_STATES_KEY, JSON.stringify(next));
        } catch {
          // ignore storage errors
        }
      }
      setLoading(false);
    });
  };

  useEffect(() => {
    loadGreenhouse();
  }, [isOffline]);

  const handleStartWatering = async () => {
    if (streak?.isComeback) {
      setStarting(true);
      try {
        const d = await apiRequest('/checkin/start', {
          method: 'POST',
          body: JSON.stringify({ minutes: 0 }),
        });
        if (d.streak) setStreak(d.streak);
        navigate(`/session/${d.session.date}`);
      } finally {
        setStarting(false);
      }
      return;
    }

    if (session && !session.completed) {
      navigate(`/session/${session.date}`);
    } else {
      navigate('/checkin');
    }
  };

  const sessionTasks = session?.tasks || [];
  const waterTasks = sessionTasks.filter(
    (t) => t.type === 'summary' || t.type === 'revision' || t.type === 'intro'
  );
  const feedTasks = sessionTasks.filter(
    (t) => t.type === 'question' || t.type === 'challenge' || t.type === 'quiz'
  );
  const plantTasks = sessionTasks.filter((t) => t.type === 'lesson');

  const actionCards = [
    {
      key: 'water',
      label: 'Water',
      sub: 'Revision',
      icon: Droplets,
      bg: 'var(--season-water-card)',
      detail: waterTasks.length
        ? `${waterTasks.filter((t) => t.completed).length}/${waterTasks.length} done`
        : 'Schedule revision',
    },
    {
      key: 'feed',
      label: 'Feed',
      sub: 'Questions',
      icon: Sun,
      bg: 'var(--season-feed-card)',
      detail: feedTasks.length
        ? `${feedTasks.filter((t) => t.completed).length}/${feedTasks.length} done`
        : 'Practice problems',
    },
    {
      key: 'plant',
      label: 'Plant',
      sub: 'New lesson',
      icon: Sprout,
      bg: 'var(--season-plant-card)',
      detail: plantTasks.length
        ? `${plantTasks.filter((t) => t.completed).length}/${plantTasks.length} done`
        : 'Learn a concept',
    },
  ];

  const availableTopics = topics.filter((t) => t.status === 'available');
  const totalAvailable = availableTopics.length || 27;
  const coveredCount = availableTopics.filter((t) => t.mastery?.covered).length;
  const overallPct = Math.round((coveredCount / totalAvailable) * 100);

  // Topics belonging to the active season
  const activeSeasonTopics = topics.filter((t) => season.stages.includes(t.stage));
  const activeProg = unlocks[seasonId]?.progress || {
    covered: 0,
    total: activeSeasonTopics.length,
  };

  return (
    <div className="space-y-5 font-nunito" style={{ color: 'var(--season-ink)' }}>
      {/* Daily Google Focus reminder (only renders when a real sourceUrl exists) */}
      <GoogleFocusNotification reminder={googleFocusReminder} date={streak?.today} />

      {/* Illustrated Season Hero Banner */}
      <header
        className="relative overflow-hidden rounded-[2rem] border p-6 sm:p-8 min-h-[190px] flex flex-col justify-between"
        style={{
          backgroundColor: 'var(--season-hero-sky)',
          borderColor: 'var(--season-border)',
        }}
      >
        {/* Seasonal Sun / Rain Cloud / Spring Blossom Branch artwork on the right */}
        {season.decoration === 'rain' ? (
          <svg
            viewBox="0 0 120 84"
            className="pointer-events-none absolute right-5 top-5 w-24 h-20 sm:w-28 sm:h-24 opacity-90"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M28 50h60a16 16 0 0 0 0-32 22 22 0 0 0-42-6A17 17 0 0 0 28 50Z"
              fill="var(--season-surface)"
            />
            <path
              d="M40 58l-4 12M60 58l-4 12M80 58l-4 12"
              stroke="var(--season-heading)"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.7"
            />
          </svg>
        ) : season.decoration === 'petals' ? (
          <svg
            viewBox="0 0 220 120"
            className="pointer-events-none absolute right-0 top-0 w-44 h-28 sm:w-56 sm:h-32"
            fill="none"
            aria-hidden="true"
          >
            {/* Warm spring sun peeking behind blossoms */}
            <circle cx="158" cy="48" r="22" fill="var(--season-hero-sun)" opacity="0.92" />
            {/* Graceful blossom branch reaching in from the right */}
            <path
              d="M220 18 C 185 34, 152 46, 108 42 C 92 40, 80 34, 68 28"
              stroke="var(--season-heading)"
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.82"
            />
            <path
              d="M168 37 C 156 54, 146 62, 132 68"
              stroke="var(--season-heading)"
              strokeWidth="3.2"
              strokeLinecap="round"
              opacity="0.76"
            />
            {/* Leaves */}
            <path d="M126 42 C 118 32, 110 34, 116 44 Z" fill="var(--season-leaf)" />
            <path d="M188 26 C 182 14, 174 16, 178 28 Z" fill="var(--season-leaf-light)" />
            {/* Cherry blossoms along the branch */}
            {[
              { x: 102, y: 40, s: 1 },
              { x: 138, y: 64, s: 0.9 },
              { x: 174, y: 34, s: 1.05 },
              { x: 74, y: 28, s: 0.85 },
            ].map((b, i) => (
              <g key={i} transform={`translate(${b.x} ${b.y}) scale(${b.s})`}>
                <circle cx="0" cy="-7" r="5" fill="var(--season-flower)" />
                <circle cx="6.5" cy="-2" r="5" fill="var(--season-flower)" />
                <circle cx="4" cy="6" r="5" fill="var(--season-flower)" />
                <circle cx="-4" cy="6" r="5" fill="var(--season-flower)" />
                <circle cx="-6.5" cy="-2" r="5" fill="var(--season-flower)" />
                <circle cx="0" cy="0" r="3" fill="var(--season-flower-center)" />
              </g>
            ))}
          </svg>
        ) : (
          <svg
            viewBox="0 0 112 112"
            className="pointer-events-none absolute right-4 top-4 w-24 h-24 sm:w-28 sm:h-28"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="56" cy="56" r="24" fill="var(--season-hero-sun)" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="56"
                y1="14"
                x2="56"
                y2="24"
                stroke="var(--season-hero-sun)"
                strokeWidth="6"
                strokeLinecap="round"
                transform={`rotate(${deg} 56 56)`}
              />
            ))}
          </svg>
        )}

        {/* Layered rolling hills matching the reference banner */}
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-20 sm:h-24"
          aria-hidden="true"
        >
          <path
            d="M0 70 C 260 15, 520 35, 760 78 C 960 110, 1090 70, 1200 40 L 1200 120 L 0 120 Z"
            fill="var(--season-hero-hill-back)"
          />
          <path
            d="M0 92 C 300 48, 620 45, 940 82 C 1060 95, 1140 96, 1200 84 L 1200 120 L 0 120 Z"
            fill="var(--season-hero-hill-front)"
          />
        </svg>

        <div className="relative z-10 max-w-md space-y-1.5">
          <span
            className="inline-block text-[11px] font-extrabold uppercase tracking-[0.18em]"
            style={{ color: 'var(--season-heading)' }}
          >
            {user?.name ? `${user.name}’s ${season.gardenTitle}` : season.gardenTitle}
          </span>
          <h1
            className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight"
            style={{ color: 'var(--season-heading)' }}
          >
            Your DSA garden
          </h1>
          <p className="text-sm font-bold" style={{ color: 'var(--season-ink)' }}>
            {coveredCount} of {totalAvailable} plants blooming · {overallPct}% mastery
          </p>
        </div>

        {/* Sleek bottom progress track inside banner */}
        <div className="relative z-10 mt-6 max-w-xs h-2 rounded-full bg-white/40 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${overallPct}%`,
              backgroundColor: 'var(--season-hero-sun)',
            }}
          />
        </div>
      </header>

      {/* Season Switcher with unlock rules */}
      <SeasonSwitcher />

      {/* Main Split: 3 stacked action cards on right (first on mobile), Winding Path on left */}
      <div className="flex flex-col lg:grid lg:grid-cols-12 gap-5 items-start">
        {/* Stacked tactile care action cards */}
        <aside className="order-1 lg:order-2 lg:col-span-4 w-full space-y-3">
          {actionCards.map(({ key, label, sub, icon: Icon, bg, detail }) => (
            <button
              key={key}
              type="button"
              onClick={handleStartWatering}
              disabled={starting}
              className="w-full rounded-[1.5rem] p-5 text-left text-white flex items-center justify-between gap-3 transition-transform hover:-translate-y-0.5 active:scale-[0.99] shadow-[0_6px_16px_rgba(0,0,0,0.12)] disabled:opacity-60"
              style={{ backgroundColor: bg }}
            >
              <div className="space-y-0.5">
                <div className="text-xl font-extrabold leading-tight">{label}</div>
                <div className="text-xs font-semibold text-white/85">
                  {sub} · {detail}
                </div>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
            </button>
          ))}

          {/* Compact shortcut buttons */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={() => navigate('/companies')}
              className="btn-secondary text-xs py-2.5 px-3"
            >
              <Briefcase className="w-3.5 h-3.5" style={{ color: 'var(--season-heading)' }} />
              Top MNCs
            </button>
            <button
              type="button"
              onClick={() => navigate('/cheatsheet')}
              className="btn-secondary text-xs py-2.5 px-3"
            >
              <BookOpen className="w-3.5 h-3.5" style={{ color: 'var(--season-heading)' }} />
              Cheat Sheet
            </button>
          </div>
          <button
            type="button"
            onClick={handleStartWatering}
            disabled={starting}
            className="btn-primary w-full py-3 text-sm"
          >
            {starting ? 'Opening...' : streak?.isComeback ? 'Easy comeback win' : 'Start today’s plan'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </aside>

        {/* Winding Garden Path for Active Season */}
        <section
          className="order-2 lg:order-1 lg:col-span-8 w-full space-y-4"
          aria-label={`${season.name} topic path`}
        >
          <div className="flex items-center justify-between px-1">
            <h2
              className="text-lg font-extrabold"
              style={{ color: 'var(--season-heading)' }}
            >
              {season.name} path · {season.levelLabel}
            </h2>
            <span className="text-xs font-bold" style={{ color: 'var(--season-muted)' }}>
              {activeProg.covered}/{activeProg.total || activeSeasonTopics.length} blooming
            </span>
          </div>

          {loading ? (
            <div className="card p-8 text-center text-sm font-bold" style={{ color: 'var(--season-muted)' }}>
              Loading your garden path...
            </div>
          ) : loadError && topics.length === 0 ? (
            <div className="card p-5 space-y-3">
              <p className="font-extrabold text-sm">Could not load your garden path</p>
              <p className="text-xs font-semibold" style={{ color: 'var(--season-muted)' }}>
                {loadError}
              </p>
              <button type="button" onClick={loadGreenhouse} className="btn-secondary text-xs py-2">
                Try again
              </button>
            </div>
          ) : isOffline && topics.length === 0 ? (
            <div className="card p-5 space-y-2">
              <p className="font-bold text-sm">You are offline.</p>
              <p className="text-xs" style={{ color: 'var(--season-muted)' }}>
                Open Revision Cards or Seed Packet flashcards to keep studying offline.
              </p>
            </div>
          ) : (
            <GardenPathView
              topics={activeSeasonTopics}
              changedSlugs={changedSlugs}
              onOpenTopic={(slug) => navigate(`/topics/${slug}`)}
              onOpenFlashcards={(slug) => navigate(`/flashcards/${slug}`)}
            />
          )}

          {/* Locked season preview cards so students clearly see what opens next */}
          {!loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {SEASON_ORDER.filter((id) => !unlocks[id]?.unlocked).map((id) => {
                const cfg = SEASONS[id];
                const req = unlocks[id].requirementText;
                return (
                  <div
                    key={id}
                    className="rounded-2xl border border-dashed p-4 flex items-start gap-3"
                    style={{
                      backgroundColor: 'var(--season-surface-soft)',
                      borderColor: 'var(--season-border)',
                    }}
                  >
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: 'var(--season-surface)',
                        color: 'var(--season-muted)',
                      }}
                    >
                      <Lock className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-extrabold" style={{ color: 'var(--season-ink)' }}>
                        {cfg.name} Garden · {cfg.levelLabel}
                      </div>
                      <p className="text-xs font-semibold mt-0.5" style={{ color: 'var(--season-muted)' }}>
                        {req}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
