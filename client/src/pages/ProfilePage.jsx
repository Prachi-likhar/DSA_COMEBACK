import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Flame, Snowflake, Moon, Sun, RefreshCw, Compass, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { apiRequest } from '../api/client.js';
import { saveCardsOffline } from '../offline/cardStore.js';

export default function ProfilePage() {
  const { user, streak, updateProfile, isOffline } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const [syncMsg, setSyncMsg] = useState('');

  const initial = (user?.name || 'D').charAt(0).toUpperCase();

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg('');
    try {
      await updateProfile({ name: name.trim(), email: email.trim() });
      setSavedMsg('Profile updated!');
      setTimeout(() => setSavedMsg(''), 2500);
    } finally {
      setSaving(false);
    }
  };

  const handleSyncCards = async () => {
    setSyncMsg('Syncing...');
    try {
      const res = await apiRequest('/topics/cards');
      await saveCardsOffline(res.cards || [], res.syncedAt);
      setSyncMsg(`All ${res.cards?.length || 0} revision cards saved offline!`);
    } catch {
      setSyncMsg('Could not sync right now.');
    }
  };

  return (
    <div className="space-y-5">
      {/* Identity Card — clearly shows "My Account" */}
      <div className="card p-5 flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-accent-600 text-white text-2xl font-extrabold flex items-center justify-center shrink-0 shadow-md">
          {initial}
        </div>
        <div className="min-w-0">
          <div className="text-[11px] font-bold uppercase tracking-wider text-accent-600 dark:text-accent-400">
            My Account · Auto-saved
          </div>
          <h1 className="text-xl font-extrabold truncate">{user?.name}</h1>
          <p className="text-xs text-slate-500">
            Stage: <strong className="text-slate-700 dark:text-slate-200">{user?.stage}</strong>
          </p>
        </div>
      </div>

      {/* Streak Summary */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card p-3.5 text-center">
          <Flame className="w-5 h-5 text-orange-500 fill-orange-500 mx-auto mb-1" />
          <div className="font-extrabold text-lg">{streak?.current || 0}</div>
          <div className="text-[10px] text-slate-500">Current</div>
        </div>
        <div className="card p-3.5 text-center">
          <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
          <div className="font-extrabold text-lg">{streak?.longest || 0}</div>
          <div className="text-[10px] text-slate-500">Best streak</div>
        </div>
        <div className="card p-3.5 text-center">
          <Snowflake className="w-5 h-5 text-sky-500 mx-auto mb-1" />
          <div className="font-extrabold text-lg">{streak?.freezesAvailable ?? 2}</div>
          <div className="text-[10px] text-slate-500">Freezes</div>
        </div>
      </div>

      {/* Edit Account Info */}
      <form onSubmit={handleSave} className="card p-5 space-y-3">
        <h2 className="font-bold text-sm">Personal details</h2>
        <div>
          <label className="text-xs font-medium text-slate-500 block mb-1">Display name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-slate-500 block mb-1">
            Optional email (to keep progress across devices)
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@college.edu"
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div className="flex items-center justify-between gap-2 pt-1">
          <button type="submit" disabled={saving || isOffline} className="btn-primary text-xs py-2.5">
            {saving ? 'Saving...' : 'Save changes'}
          </button>
          {savedMsg && <span className="text-xs font-semibold text-emerald-600">{savedMsg}</span>}
        </div>
      </form>

      {/* Preferences */}
      <div className="card p-4 space-y-2">
        <button
          onClick={toggleTheme}
          className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-medium"
        >
          <span className="inline-flex items-center gap-2.5">
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            Appearance: {theme === 'dark' ? 'Dark mode' : 'Light mode'}
          </span>
          <span className="text-xs text-accent-600 dark:text-accent-400 font-semibold">Switch</span>
        </button>

        <button
          onClick={() => navigate('/placement')}
          className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-medium"
        >
          <span className="inline-flex items-center gap-2.5">
            <Compass className="w-4 h-4 text-accent-600" />
            Retake placement quiz
          </span>
          <span className="text-xs text-slate-400">Open</span>
        </button>

        <button
          onClick={handleSyncCards}
          disabled={isOffline}
          className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-medium disabled:opacity-50"
        >
          <span className="inline-flex items-center gap-2.5">
            <RefreshCw className="w-4 h-4 text-sky-500" />
            Sync offline revision cards
          </span>
          <span className="text-xs text-slate-400">Now</span>
        </button>
        {syncMsg && <p className="text-xs text-emerald-600 px-2.5 pb-1">{syncMsg}</p>}

        <button
          onClick={() => navigate('/admin/google-focus')}
          className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-medium"
        >
          <span>Admin: Google Focus CSV import</span>
          <span className="text-xs text-slate-400">Open</span>
        </button>
      </div>
    </div>
  );
}
