import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useSeason } from '../context/SeasonContext.jsx';
import PlantPotSvg from '../components/greenhouse/PlantPotSvg.jsx';

export default function WelcomePage() {
  const { startAccount } = useAuth();
  const { season } = useSeason();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [showEmail, setShowEmail] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (name.trim().length < 2) {
      setError('Please tell us your name so we can personalize your garden.');
      return;
    }
    setSubmitting(true);
    try {
      const user = await startAccount({
        name: name.trim(),
        email: email.trim() || undefined,
      });
      if (user.stage === 'unplaced') navigate('/placement');
      else navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-5 font-nunito"
      style={{ backgroundColor: 'var(--season-bg)', color: 'var(--season-ink)' }}
    >
      <div className="w-full max-w-md space-y-6 animate-pop-in motion-reduce:animate-none">
        <div className="text-center space-y-2">
          <div
            className="w-24 h-24 rounded-full border-2 shadow-sm flex items-center justify-center mx-auto"
            style={{
              backgroundColor: 'var(--season-surface)',
              borderColor: 'var(--season-border)',
            }}
          >
            <PlantPotSvg state="flower" className="w-20 h-20" />
          </div>
          <p
            className="text-[11px] font-extrabold uppercase tracking-[0.22em] pt-2"
            style={{ color: 'var(--season-heading)' }}
          >
            {season.gardenTitle} · DSA Quest
          </p>
          <h1
            className="text-4xl font-extrabold tracking-tight"
            style={{ color: 'var(--season-heading)' }}
          >
            DSA Quest
          </h1>
          <p
            className="font-semibold text-sm max-w-xs mx-auto leading-relaxed"
            style={{ color: 'var(--season-muted)' }}
          >
            Calm, daily DSA practice designed for college students — 27 full topics, 306 LeetCode links, and Top MNC prep tracks.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="card rounded-3xl p-6 sm:p-7 space-y-4 shadow-md"
        >
          <div>
            <label
              className="block text-sm font-extrabold mb-1.5"
              style={{ color: 'var(--season-ink)' }}
            >
              What should we call you?
            </label>
            <input
              type="text"
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Aarav"
              className="w-full rounded-2xl border px-4 py-3 text-base font-semibold focus:outline-none focus:ring-2"
              style={{
                backgroundColor: 'var(--season-bg)',
                borderColor: 'var(--season-border)',
                color: 'var(--season-ink)',
              }}
            />
          </div>

          {!showEmail ? (
            <button
              type="button"
              onClick={() => setShowEmail(true)}
              className="text-xs font-bold hover:underline"
              style={{ color: 'var(--season-heading)' }}
            >
              + Add an optional email to keep progress across devices
            </button>
          ) : (
            <div>
              <label
                className="block text-xs font-bold mb-1"
                style={{ color: 'var(--season-muted)' }}
              >
                Email (optional — to recognise your account on another device)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@college.edu"
                className="w-full rounded-2xl border px-4 py-2.5 text-sm font-medium focus:outline-none focus:ring-2"
                style={{
                  backgroundColor: 'var(--season-bg)',
                  borderColor: 'var(--season-border)',
                  color: 'var(--season-ink)',
                }}
              />
            </div>
          )}

          {error && (
            <p
              className="text-xs font-bold rounded-xl px-3 py-2 border"
              style={{
                backgroundColor: 'var(--season-accent-soft)',
                borderColor: 'var(--season-border)',
                color: 'var(--season-heading)',
              }}
            >
              {error}
            </p>
          )}

          <button type="submit" disabled={submitting} className="btn-primary w-full py-3.5 text-base">
            {submitting ? 'Preparing your garden...' : 'Enter my garden'}
            <ArrowRight className="w-4 h-4" />
          </button>

          <p
            className="text-[11px] font-semibold text-center"
            style={{ color: 'var(--season-muted)' }}
          >
            No passwords, no login hassle — your account stays saved on this device.
          </p>
        </form>
      </div>
    </div>
  );
}
