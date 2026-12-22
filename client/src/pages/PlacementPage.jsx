import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Compass, ArrowRight, Trophy } from 'lucide-react';
import { apiRequest } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function PlacementPage() {
  const { user, submitPlacement } = useAuth();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    apiRequest('/account/placement-quiz')
      .then((d) => setQuestions(d.questions || []))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 text-slate-500">
        Loading quick check-in...
      </div>
    );
  }

  if (result) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-slate-50 dark:bg-slate-950">
        <div className="card w-full max-w-md p-6 text-center space-y-5 animate-pop-in">
          <div className="w-16 h-16 rounded-3xl bg-accent-100 dark:bg-accent-600/20 text-accent-600 dark:text-accent-400 flex items-center justify-center mx-auto">
            <Trophy className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Nice job, {user?.name}!
            </p>
            <h1 className="text-2xl font-extrabold">You’re at the {result.stage} stage</h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 pt-1">
              We’ll keep your path friendly and build momentum from here. Beginner topics are unlocked and ready to play!
            </p>
          </div>
          <button onClick={() => navigate('/')} className="btn-primary w-full py-3.5">
            Go to my quest home
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  const current = questions[index];
  const progress = questions.length ? ((index + 1) / questions.length) * 100 : 0;

  const choose = async (optionIdx) => {
    const updated = { ...answers, [current.id]: optionIdx };
    setAnswers(updated);
    if (index < questions.length - 1) {
      setTimeout(() => setIndex((i) => i + 1), 160);
    } else {
      setSubmitting(true);
      try {
        const res = await submitPlacement(updated);
        setResult(res);
      } finally {
        setSubmitting(false);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-50 dark:bg-slate-950">
      <div className="w-full max-w-md space-y-5 animate-pop-in">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span className="inline-flex items-center gap-1.5 text-accent-600 dark:text-accent-400">
              <Compass className="w-4 h-4" />
              Quick placement quiz
            </span>
            <span>
              {index + 1} / {questions.length}
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-accent-600 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="card p-6 space-y-4">
          <h2 className="text-lg font-bold leading-snug">{current?.prompt}</h2>
          <div className="space-y-2.5">
            {current?.options.map((opt, i) => (
              <button
                key={opt}
                disabled={submitting}
                onClick={() => choose(i)}
                className={`w-full text-left rounded-2xl border-2 px-4 py-3.5 text-sm font-medium transition-all ${
                  answers[current.id] === i
                    ? 'border-accent-600 bg-accent-50 dark:bg-accent-600/15 text-accent-700 dark:text-accent-200'
                    : 'border-slate-200 dark:border-slate-800 hover:border-accent-400 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
          {submitting && (
            <p className="text-center text-xs text-slate-500">Finding your starting stage...</p>
          )}
        </div>
      </div>
    </div>
  );
}
