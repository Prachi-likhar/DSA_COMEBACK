import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Sparkles, ArrowLeft } from 'lucide-react';
import { apiRequest } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import {
  buildLeetCodeUrl,
  getAutoRedirectTask,
  markRedirectedForDay,
} from '../utils/leetcodeRedirect.js';

const OPTIONS = [
  {
    minutes: 0,
    label: '0 min',
    title: 'Busy day? Keep your streak!',
    desc: '2-minute summary of past topics (or a tiny intro if you’re new).',
    badge: 'Streak saver',
  },
  {
    minutes: 15,
    label: '15 min',
    title: 'Quick refresher',
    desc: 'Summary + 3-question mini quiz.',
    badge: 'Light',
  },
  {
    minutes: 30,
    label: '30 min',
    title: 'Steady daily rep',
    desc: '1 practice question + 1 revision card.',
    badge: 'Popular',
  },
  {
    minutes: 60,
    label: '60 min',
    title: 'Focused session',
    desc: 'Short lesson + 2 practice questions.',
    badge: 'Solid',
  },
  {
    minutes: 120,
    label: '120+ min',
    title: 'Deep quest mode',
    desc: 'Lesson + 3 practice questions + 1 challenge.',
    badge: 'Full power',
  },
];

export default function CheckinPage() {
  const navigate = useNavigate();
  const { setStreak } = useAuth();
  const [loadingMin, setLoadingMin] = useState(null);
  const [error, setError] = useState('');

  const pick = async (minutes) => {
    setError('');
    setLoadingMin(minutes);
    try {
      const data = await apiRequest('/checkin/start', {
        method: 'POST',
        body: JSON.stringify({ minutes }),
      });
      if (data.streak) setStreak(data.streak);

      const redirectTask = getAutoRedirectTask(data.session);
      if (redirectTask) {
        const targetUrl = buildLeetCodeUrl(redirectTask.question.leetcodeSlug);
        if (targetUrl) {
          markRedirectedForDay({
            date: data.session.date,
            taskId: redirectTask.id,
            questionId: redirectTask.question._id,
            slug: redirectTask.question.leetcodeSlug,
            title: redirectTask.question.title,
          });
          // Replace current history entry with today's session so Back returns to the feedback prompt
          window.history.replaceState(null, '', `/session/${data.session.date}`);
          window.location.assign(targetUrl);
          return;
        }
      }

      navigate(`/session/${data.session.date}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingMin(null);
    }
  };

  return (
    <div className="space-y-5">
      <button
        onClick={() => navigate('/')}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent-600 dark:text-accent-400">
          <Clock className="w-3.5 h-3.5" />
          Daily check-in
        </div>
        <h1 className="text-2xl font-extrabold">How much time do you have today?</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Pick honestly — even 2 minutes counts toward your streak!
        </p>
      </div>

      {error && (
        <div className="rounded-2xl bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-300 p-3 text-sm font-medium">
          {error}
        </div>
      )}

      <div className="space-y-3">
        {OPTIONS.map((opt) => (
          <button
            key={opt.minutes}
            disabled={loadingMin !== null}
            onClick={() => pick(opt.minutes)}
            className="card w-full p-4 text-left hover:border-accent-500 active:scale-[0.99] transition-all flex items-center justify-between gap-4 disabled:opacity-60"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-16 h-14 rounded-2xl bg-accent-50 dark:bg-accent-600/15 text-accent-700 dark:text-accent-300 font-extrabold text-sm flex items-center justify-center shrink-0">
                {opt.label}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-sm">{opt.title}</span>
                  <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {opt.badge}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{opt.desc}</p>
              </div>
            </div>
            <Sparkles className="w-4 h-4 text-accent-600 dark:text-accent-400 shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}
