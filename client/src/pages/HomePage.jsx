import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Droplets, Sprout, Sun, Lock } from 'lucide-react';
import { apiRequest } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import PlantPotSvg, {
  PLANT_STATE_LABELS,
  derivePlantState,
} from '../components/greenhouse/PlantPotSvg.jsx';
import GoogleFocusNotification from '../components/GoogleFocusNotification.jsx';

const STAGES = ['Beginner', 'Explorer', 'Builder', 'Challenger'];
const PREV_STATES_KEY = 'dsa_quest_plant_states';

export default function HomePage() {
  const { user, streak, setStreak, isOffline } = useAuth();
  const navigate = useNavigate();

  const [topics, setTopics] = useState([]);
  const [session, setSession] = useState(null);
  const [googleFocusReminder, setGoogleFocusReminder] = useState(null);
  const [changedSlugs, setChangedSlugs] = useState({});
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState(false);

  useEffect(() => {
    if (isOffline) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    Promise.all([
      apiRequest('/checkin/today').catch(() => null),
      apiRequest('/topics').catch(() => null),
    ]).then(([checkinData, topicsData]) => {
      if (cancelled) return;

      if (checkinData) {
        setSession(checkinData.session || null);
        setGoogleFocusReminder(checkinData.googleFocusReminder || null);
        if (checkinData.streak) setStreak(checkinData.streak);
      }

      if (topicsData?.topics) {
        const list = topicsData.topics;
        setTopics(list);

        // Animate a pot ONLY when its real state changed since last view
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

    return () => {
      cancelled = true;
    };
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

  // Build real "Today's care" items from the student's actual session (or honest empty state)
  const sessionTasks = session?.tasks || [];
  const waterTasks = sessionTasks.filter(
    (t) => t.type === 'summary' || t.type === 'revision' || t.type === 'intro'
  );
  const feedTasks = sessionTasks.filter(
    (t) => t.type === 'question' || t.type === 'challenge' || t.type === 'quiz'
  );
  const plantTasks = sessionTasks.filter((t) => t.type === 'lesson');

  const careItems = [
    {
      key: 'water',
      label: 'Water',
      sub: 'Revision',
      icon: Droplets,
      detail: waterTasks.length
        ? `${waterTasks.filter((t) => t.completed).length}/${waterTasks.length} done · ${waterTasks[0].title}`
        : session
          ? 'No revision task in today’s plan'
          : 'Pick your time to schedule revision',
      done: waterTasks.length > 0 && waterTasks.every((t) => t.completed),
    },
    {
      key: 'feed',
      label: 'Feed',
      sub: 'Questions',
      icon: Sun,
      detail: feedTasks.length
        ? `${feedTasks.filter((t) => t.completed).length}/${feedTasks.length} done · ${feedTasks[0].title}`
        : session
          ? 'No practice task in today’s plan'
          : 'Pick your time for practice questions',
      done: feedTasks.length > 0 && feedTasks.every((t) => t.completed),
    },
    {
      key: 'plant',
      label: 'Plant',
      sub: 'New lesson',
      icon: Sprout,
      detail: plantTasks.length
        ? `${plantTasks.filter((t) => t.completed).length}/${plantTasks.length} done · ${plantTasks[0].title}`
        : session
          ? 'No new lesson in today’s plan'
          : 'Pick your time to read a new lesson',
      done: plantTasks.length > 0 && plantTasks.every((t) => t.completed),
    },
  ];

  const availableTopics = topics.filter((t) => t.status === 'available');
  const coveredCount = availableTopics.filter((t) => t.mastery?.covered).length;

  return (
    <div className="space-y-6 font-nunito text-[#1B3B2B]">
      {/* Greenhouse Top Header */}
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E6D5BE] pb-4">
        <div className="space-y-1">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#C45B33]">
            {user?.name ? `${user.name}’s Autumn Greenhouse` : 'Autumn DSA Greenhouse'}
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#2A2118]">
            Your DSA garden
          </h1>
          <p className="text-sm font-semibold text-[#6B5340]">
            {coveredCount} of {availableTopics.length || 8} Beginner plants blooming · Solve a question to bring the rain
          </p>
        </div>

        {/* Streak bar at top (no emoji, flat SVG/icons) */}
        <div className="flex items-center gap-4 rounded-2xl bg-[#FFFDF9] border border-[#E6D5BE] px-4 py-2.5">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wide text-[#6B5340]">
              Streak
            </div>
            <div className="text-lg font-extrabold text-[#2A2118] leading-tight">
              {streak?.current || 0} day{streak?.current === 1 ? '' : 's'}
            </div>
          </div>
          <span className="w-px h-7 bg-[#E6D5BE]" aria-hidden="true" />
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wide text-[#6B5340]">
              Freezes
            </div>
            <div className="text-lg font-extrabold text-[#2A2118] leading-tight">
              {streak?.freezesAvailable ?? 2}
            </div>
          </div>
        </div>
      </header>

      {/* Main Split: Mobile shows Today's care FIRST, desktop puts shelves left + care right */}
      <div className="flex flex-col lg:grid lg:grid-cols-12 lg:gap-7 gap-6 items-start">
        {/* Side Panel: Today's care */}
        <aside className="order-1 lg:order-2 lg:col-span-4 w-full rounded-2xl bg-[#FFFDF9] border border-[#E6D5BE] p-5 space-y-4 lg:sticky lg:top-20">
          <div className="space-y-1">
            <h2 className="text-lg font-extrabold text-[#1B3B2B]">Today&apos;s care</h2>
            <p className="text-xs font-semibold text-[#4A6656]">
              {streak?.isComeback
                ? 'Welcome back — just one easy win today, no backlog.'
                : session
                  ? session.completed
                    ? 'All done for today. Your plants are happy.'
                    : `Planned from your ${session.minutesChosen === 120 ? '120+' : session.minutesChosen} min check-in.`
                  : 'Tell us how much time you have today.'}
            </p>
          </div>

          {/* Floating Daily Reminder notification — only shown when a real sourceUrl exists */}
          <GoogleFocusNotification
            reminder={googleFocusReminder}
            date={streak?.today}
          />

          <ul className="divide-y divide-[#E7EFE3]">
            {careItems.map(({ key, label, sub, icon: Icon, detail, done }) => (
              <li key={key} className="py-3 first:pt-1 last:pb-1 flex items-start gap-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
                    done
                      ? 'bg-[#3E7C4D] border-[#3E7C4D] text-white'
                      : 'bg-[#F4F8F2] border-[#D9E4D3] text-[#3E7C4D]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-sm font-extrabold text-[#1B3B2B]">{label}</span>
                    <span className="text-xs font-semibold text-[#4A6656]">· {sub}</span>
                  </div>
                  <p className="text-xs font-semibold text-[#4A6656] mt-0.5 leading-snug">
                    {detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={handleStartWatering}
            disabled={starting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#C45B33] hover:bg-[#A94A26] active:scale-[0.98] text-white font-extrabold text-sm px-5 py-3.5 transition-colors disabled:opacity-50"
          >
            {starting ? 'Opening...' : 'Start watering'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </aside>

        {/* Main Shelves: one pot per topic, grouped by stage */}
        <section className="order-2 lg:order-1 lg:col-span-8 w-full space-y-8" aria-label="Topic shelves">
          {loading ? (
            <p className="text-sm font-semibold text-[#4A6656] py-8">Loading your shelves...</p>
          ) : isOffline && topics.length === 0 ? (
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#D9E4D3] p-5 space-y-2">
              <p className="font-bold text-sm">You are offline.</p>
              <p className="text-xs text-[#4A6656]">
                Open Revision Cards or Seed Packet flashcards to keep studying offline.
              </p>
            </div>
          ) : (
            STAGES.map((stage) => {
              const stageTopics = topics.filter((t) => t.stage === stage);
              if (stageTopics.length === 0) return null;

              return (
                <div key={stage} className="space-y-2">
                  <div className="flex items-baseline justify-between px-1">
                    <h2 className="text-base font-extrabold text-[#1B3B2B]">{stage}</h2>
                    <span className="text-xs font-bold text-[#4A6656]">
                      {stageTopics.length} pot{stageTopics.length === 1 ? '' : 's'}
                    </span>
                  </div>

                  {/* Pots row: 2 per row on mobile, 3-4 on larger screens */}
                  <div className="rounded-t-2xl bg-[#FFFDF9]/95 border border-[#E6D5BE] border-b-0 px-3 pt-4 pb-2">
                    <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-3 gap-y-5">
                      {stageTopics.map((topic) => {
                        const available = topic.status === 'available';
                        const plantState = available ? derivePlantState(topic) : 'empty';
                        const stateLabel = available
                          ? PLANT_STATE_LABELS[plantState]
                          : 'Coming soon';

                        return (
                          <li key={topic.slug} className="flex flex-col items-center text-center">
                            {available ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => navigate(`/topics/${topic.slug}`)}
                                  className="group w-full flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3E7C4D] rounded-xl pb-1"
                                  aria-label={`${topic.title}: ${stateLabel}`}
                                >
                                  <PlantPotSvg
                                    state={plantState}
                                    animateChange={Boolean(changedSlugs[topic.slug])}
                                    className="w-20 h-20 transition-transform duration-200 motion-reduce:transition-none group-hover:-translate-y-0.5"
                                  />
                                  <span className="mt-1 text-xs font-extrabold text-[#1B3B2B] leading-tight">
                                    {topic.title}
                                  </span>
                                  <span
                                    className={`mt-0.5 text-[11px] font-bold ${
                                      plantState === 'flower'
                                        ? 'text-[#3E7C4D]'
                                        : plantState === 'drooping'
                                          ? 'text-[#8A8249]'
                                          : 'text-[#4A6656]'
                                    }`}
                                  >
                                    {stateLabel}
                                  </span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => navigate(`/flashcards/${topic.slug}`)}
                                  className="mt-1 text-[10px] font-extrabold uppercase tracking-wider text-[#B35B3A] hover:underline"
                                >
                                  Seed cards
                                </button>
                              </>
                            ) : (
                              <div className="w-full flex flex-col items-center opacity-55">
                                <div className="relative">
                                  <PlantPotSvg state="empty" className="w-20 h-20" />
                                  <Lock className="w-3.5 h-3.5 text-[#4A6656] absolute top-6 left-1/2 -translate-x-1/2" />
                                </div>
                                <span className="mt-1 text-xs font-bold text-[#1B3B2B] leading-tight">
                                  {topic.title}
                                </span>
                                <span className="mt-0.5 text-[11px] font-semibold text-[#4A6656]">
                                  {stateLabel}
                                </span>
                              </div>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Rich autumn oak shelf ledge */}
                  <div
                    className="h-3.5 rounded-b-lg bg-[#B58457] border border-[#9A6E45]"
                    aria-hidden="true"
                  />
                </div>
              );
            })
          )}
        </section>
      </div>
    </div>
  );
}
