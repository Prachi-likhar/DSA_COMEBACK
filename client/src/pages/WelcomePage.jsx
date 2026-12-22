import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function WelcomePage() {
  const { startAccount } = useAuth();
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
      setError('Please tell us your name so we can personalize your quest.');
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
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-50 dark:bg-slate-950">
      <div className="w-full max-w-md space-y-6 animate-pop-in">
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-3xl bg-accent-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-accent-600/25">
            <Sparkles className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">DSA Quest</h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xs mx-auto">
            Friendly daily DSA practice built for college students. No passwords, no stress — just pick your time and keep going.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="card p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-1.5">What should we call you?</label>
            <input
              type="text"
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Aarav"
              className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-accent-500"
            />
          </div>

          {!showEmail ? (
            <button
              type="button"
              onClick={() => setShowEmail(true)}
              className="text-xs font-medium text-accent-600 dark:text-accent-400 hover:underline"
            >
              + Add an optional email to keep your progress across devices
            </button>
          ) : (
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                Email (optional — just to recognise your account on another device)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@college.edu"
                className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500"
              />
            </div>
          )}

          {error && <p className="text-xs text-rose-500 font-medium">{error}</p>}

          <button type="submit" disabled={submitting} className="btn-primary w-full py-3.5 text-base">
            {submitting ? 'Setting up your quest...' : 'Start my quest'}
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="text-[11px] text-center text-slate-500 dark:text-slate-400">
            Your account stays signed in automatically on this device.
          </p>
        </form>
      </div>
    </div>
  );
}
