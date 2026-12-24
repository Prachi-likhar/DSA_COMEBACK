import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Compass, ArrowRight, Award } from 'lucide-react';
import { apiRequest } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import { getSeasonIdForStage, SEASONS } from '../theme/seasons.js';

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
      <div
        className="min-h-screen flex items-center justify-center p-6 font-bold text-sm"
        style={{ backgroundColor: 'var(--season-bg)', color: 'var(--season-muted)' }}
      >
        Loading quick check-in...
      </div>
    );
  }

  if (result) {
    const matchedSeason = SEASONS[getSeasonIdForStage(result.stage)];
    return (
      <div
        className="min-h-screen flex items-center justify-center p-5 font-nunito"
        style={{ backgroundColor: 'var(--season-bg)', color: 'var(--season-ink)' }}
      >
        <div className="card rounded-3xl w-full max-w-md p-7 text-center space-y-5 shadow-md animate-pop-in motion-reduce:animate-none">
          <div
            className="w-16 h-16 rounded-full border-2 flex items-center justify-center mx-auto"
            style={{
              backgroundColor: 'var(--season-accent-soft)',
              borderColor: 'var(--season-border)',
              color: 'var(--season-heading)',
            }}
          >
            <Award className="w-8 h-8" />
          </div>
          <div className="space-y-1.5">
            <p
              className="text-xs font-extrabold uppercase tracking-wider"
              style={{ color: 'var(--season-heading)' }}
            >
              Nice job, {user?.name}
            </p>
            <h1 className="text-2xl font-extrabold" style={{ color: 'var(--season-heading)' }}>
              Your starting season: {matchedSeason.name}
            </h1>
            <p
              className="text-sm font-semibold leading-relaxed"
              style={{ color: 'var(--season-muted)' }}
            >
              You are placed in {result.stage} ({matchedSeason.gardenTitle}). Start small, stay consistent, and unlock new seasons as your plants bloom.
            </p>
          </div>
          <button onClick={() => navigate('/')} className="btn-primary w-full py-3.5 text-base">
            Go to my garden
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
    <div
      className="min-h-screen flex items-center justify-center p-5 font-nunito"
      style={{ backgroundColor: 'var(--season-bg)', color: 'var(--season-ink)' }}
    >
      <div className="w-full max-w-md space-y-5 animate-pop-in motion-reduce:animate-none">
        <div className="space-y-2">
          <div
            className="flex items-center justify-between text-xs font-extrabold"
            style={{ color: 'var(--season-muted)' }}
          >
            <span
              className="inline-flex items-center gap-1.5 uppercase tracking-wider"
              style={{ color: 'var(--season-heading)' }}
            >
              <Compass className="w-4 h-4" />
              Quick placement check
            </span>
            <span>
              {index + 1} / {questions.length}
            </span>
          </div>
          <div
            className="h-2.5 rounded-full border overflow-hidden"
            style={{
              backgroundColor: 'var(--season-surface-soft)',
              borderColor: 'var(--season-border)',
            }}
          >
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${progress}%`,
                backgroundColor: 'var(--season-heading)',
              }}
            />
          </div>
        </div>

        <div className="card rounded-3xl p-6 space-y-4 shadow-md">
          <h2
            className="text-lg font-extrabold leading-snug"
            style={{ color: 'var(--season-ink)' }}
          >
            {current?.prompt}
          </h2>
          <div className="space-y-2.5">
            {current?.options.map((opt, i) => {
              const selected = answers[current.id] === i;
              return (
                <button
                  key={opt}
                  disabled={submitting}
                  onClick={() => choose(i)}
                  className="w-full text-left rounded-2xl border-2 px-4 py-3.5 text-sm font-bold transition-all"
                  style={{
                    borderColor: selected ? 'var(--season-heading)' : 'var(--season-border)',
                    backgroundColor: selected ? 'var(--season-accent-soft)' : 'var(--season-bg)',
                    color: 'var(--season-ink)',
                  }}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {submitting && (
            <p className="text-center text-xs font-bold" style={{ color: 'var(--season-muted)' }}>
              Finding your starting season...
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
