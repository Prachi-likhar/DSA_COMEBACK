import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Flame, Snowflake, RefreshCw, Compass, CheckCircle2, Bell, Shield, BookOpen } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { apiRequest } from '../api/client.js';
import { saveCardsOffline } from '../offline/cardStore.js';
import { TEST_REMINDER_EVENT } from '../components/MorningReminder.jsx';

export default function ProfilePage() {
  const { user, streak, updateProfile, isOffline } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [reminderTime, setReminderTime] = useState(user?.preferences?.reminderTime || '10:00');
  const [reminderEnabled, setReminderEnabled] = useState(
    user?.preferences?.reminderEnabled !== false
  );
  const [reminderMsg, setReminderMsg] = useState('');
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
      setSyncMsg(`All ${res.cards?.length || 0} revision editions saved offline!`);
    } catch {
      setSyncMsg('Could not sync right now.');
    }
  };

  return (
    <div className="space-y-5 font-nunito" style={{ color: 'var(--season-ink)' }}>
      {/* Identity Banner */}
      <div
        className="card p-5 flex items-center gap-4 border-l-4"
        style={{ borderLeftColor: 'var(--season-heading)' }}
      >
        <div
          className="w-16 h-16 rounded-full text-white text-2xl font-extrabold flex items-center justify-center shrink-0 shadow-sm"
          style={{ backgroundColor: 'var(--season-heading)' }}
        >
          {initial}
        </div>
        <div className="min-w-0">
          <div
            className="text-[11px] font-extrabold uppercase tracking-wider"
            style={{ color: 'var(--season-heading)' }}
          >
            My Account · Auto-saved
          </div>
          <h1 className="text-xl font-extrabold truncate" style={{ color: 'var(--season-ink)' }}>
            {user?.name}
          </h1>
          <p className="text-xs font-semibold" style={{ color: 'var(--season-muted)' }}>
            Stage: <strong style={{ color: 'var(--season-ink)' }}>{user?.stage}</strong>
          </p>
        </div>
      </div>

      {/* Streak Summary */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card p-4 text-center">
          <Flame className="w-5 h-5 mx-auto mb-1" style={{ color: 'var(--season-heading)' }} />
          <div className="font-extrabold text-xl">{streak?.current || 0}</div>
          <div className="text-[11px] font-bold" style={{ color: 'var(--season-muted)' }}>Current</div>
        </div>
        <div className="card p-4 text-center">
          <CheckCircle2 className="w-5 h-5 mx-auto mb-1" style={{ color: 'var(--season-heading)' }} />
          <div className="font-extrabold text-xl">{streak?.longest || 0}</div>
          <div className="text-[11px] font-bold" style={{ color: 'var(--season-muted)' }}>Best streak</div>
        </div>
        <div className="card p-4 text-center">
          <Snowflake className="w-5 h-5 mx-auto mb-1" style={{ color: 'var(--season-heading)' }} />
          <div className="font-extrabold text-xl">{streak?.freezesAvailable ?? 2}</div>
          <div className="text-[11px] font-bold" style={{ color: 'var(--season-muted)' }}>Freezes</div>
        </div>
      </div>

      {/* Edit Account Info */}
      <form onSubmit={handleSave} className="card p-5 space-y-3">
        <h2 className="font-extrabold text-sm text-[#2A2118]">Personal details</h2>
        <div>
          <label className="text-xs font-bold text-[#6B5340] block mb-1">Display name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-[#D9C7AE] bg-[#FBF4EA] px-3.5 py-2.5 text-sm font-semibold text-[#2A2118] focus:outline-none focus:ring-2 focus:ring-[#C45B33]"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-[#6B5340] block mb-1">
            Optional email (to keep progress across devices)
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@college.edu"
            className="w-full rounded-xl border border-[#D9C7AE] bg-[#FBF4EA] px-3.5 py-2.5 text-sm font-medium text-[#2A2118] focus:outline-none focus:ring-2 focus:ring-[#C45B33]"
          />
        </div>
        <div className="flex items-center justify-between gap-2 pt-1">
          <button type="submit" disabled={saving || isOffline} className="btn-primary text-xs py-2.5">
            {saving ? 'Saving...' : 'Save changes'}
          </button>
          {savedMsg && <span className="text-xs font-extrabold text-[#2D5A3D]">{savedMsg}</span>}
        </div>
      </form>

      {/* Daily Morning Reminder */}
      <div className="card p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-extrabold text-sm text-[#2A2118]">
            <Bell className="w-4 h-4 text-[#C45B33]" />
            Daily Morning Reminder
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-bold text-[#6B5340] cursor-pointer">
            <input
              type="checkbox"
              checked={reminderEnabled}
              onChange={(e) => setReminderEnabled(e.target.checked)}
              className="w-4 h-4 accent-[#C45B33]"
            />
            {reminderEnabled ? 'On' : 'Off'}
          </label>
        </div>

        <p className="text-xs font-medium text-[#6B5340]">
          Asks &ldquo;How much time do you have today to practice?&rdquo; with Snooze (15m / 1h) options.
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="time"
            value={reminderTime}
            onChange={(e) => setReminderTime(e.target.value)}
            className="rounded-xl border border-[#D9C7AE] bg-[#FBF4EA] px-3 py-2 text-sm font-bold text-[#2A2118]"
          />
          <button
            type="button"
            disabled={isOffline}
            onClick={async () => {
              await updateProfile({ reminderTime, reminderEnabled });
              setReminderMsg('Reminder saved!');
              setTimeout(() => setReminderMsg(''), 2500);
            }}
            className="btn-primary text-xs py-2"
          >
            Save time
          </button>
          <button
            type="button"
            onClick={async () => {
              if (typeof Notification !== 'undefined' && Notification.permission === 'default') {
                await Notification.requestPermission();
              }
              window.dispatchEvent(new Event(TEST_REMINDER_EVENT));
            }}
            className="btn-secondary text-xs py-2"
          >
            Test reminder
          </button>
        </div>
        {reminderMsg && <p className="text-xs font-extrabold text-[#2D5A3D]">{reminderMsg}</p>}
      </div>

      {/* Quick Tools */}
      <div className="card p-3 divide-y divide-[#EFE3D0]">
        <button
          onClick={() => navigate('/cheatsheet')}
          className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-[#FBF4EA] text-sm font-bold text-[#2A2118]"
        >
          <span className="inline-flex items-center gap-2.5">
            <BookOpen className="w-4 h-4 text-[#2D5A3D]" />
            OA &amp; Interview Cheat Sheet
          </span>
          <span className="text-xs font-bold text-[#6B5340]">Open</span>
        </button>

        <button
          onClick={() => navigate('/placement')}
          className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-[#FBF4EA] text-sm font-bold text-[#2A2118]"
        >
          <span className="inline-flex items-center gap-2.5">
            <Compass className="w-4 h-4 text-[#C45B33]" />
            Retake placement quiz
          </span>
          <span className="text-xs font-bold text-[#6B5340]">Open</span>
        </button>

        <button
          onClick={handleSyncCards}
          disabled={isOffline}
          className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-[#FBF4EA] text-sm font-bold text-[#2A2118] disabled:opacity-50"
        >
          <span className="inline-flex items-center gap-2.5">
            <RefreshCw className="w-4 h-4 text-[#3E6B89]" />
            Sync offline revision editions
          </span>
          <span className="text-xs font-bold text-[#6B5340]">Now</span>
        </button>
        {syncMsg && <p className="text-xs font-bold text-[#2D5A3D] px-3 py-2">{syncMsg}</p>}

        <button
          onClick={() => navigate('/admin/google-focus')}
          className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-[#FBF4EA] text-sm font-bold text-[#2A2118]"
        >
          <span className="inline-flex items-center gap-2.5">
            <Shield className="w-4 h-4 text-[#6B5340]" />
            Admin: Google Focus CSV import
          </span>
          <span className="text-xs font-bold text-[#6B5340]">Open</span>
        </button>
      </div>
    </div>
  );
}
