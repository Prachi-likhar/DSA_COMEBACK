import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Clock, X, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const DISMISS_PREFIX = 'dsa_quest_morning_dismissed_';
const SNOOZE_KEY = 'dsa_quest_morning_snooze_until';
const NOTIFIED_PREFIX = 'dsa_quest_morning_os_notified_';
export const TEST_REMINDER_EVENT = 'dsa-quest-test-morning-reminder';

function getTodayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function isPastReminderTime(timeStr = '10:00') {
  const [hh, mm] = String(timeStr || '10:00').split(':').map(Number);
  const now = new Date();
  const target = new Date();
  target.setHours(Number.isFinite(hh) ? hh : 10, Number.isFinite(mm) ? mm : 0, 0, 0);
  return now.getTime() >= target.getTime();
}

export default function MorningReminder() {
  const { user, streak } = useAuth();
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);
  const [snoozeToast, setSnoozeToast] = useState('');

  const reminderTime = user?.preferences?.reminderTime || '10:00';
  const reminderEnabled = user?.preferences?.reminderEnabled !== false;

  const fireBrowserNotification = () => {
    try {
      if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
        new Notification('DSA Quest · Good morning!', {
          body: 'How much time do you have today to practice?',
          icon: '/icons/icon-192.svg',
        });
      }
    } catch {
      // ignore notification errors
    }
  };

  useEffect(() => {
    const check = () => {
      if (!reminderEnabled || streak?.activeToday) {
        setVisible(false);
        return;
      }

      const todayKey = getTodayKey();
      try {
        if (localStorage.getItem(`${DISMISS_PREFIX}${todayKey}`) === '1') {
          setVisible(false);
          return;
        }
        const snoozeUntil = Number(localStorage.getItem(SNOOZE_KEY) || 0);
        if (snoozeUntil && Date.now() < snoozeUntil) {
          setVisible(false);
          return;
        }
      } catch {
        // ignore storage errors
      }

      if (isPastReminderTime(reminderTime)) {
        setVisible(true);
        try {
          const osKey = `${NOTIFIED_PREFIX}${todayKey}`;
          if (localStorage.getItem(osKey) !== '1') {
            fireBrowserNotification();
            localStorage.setItem(osKey, '1');
          }
        } catch {
          // ignore
        }
      }
    };

    check();
    const interval = setInterval(check, 30000);

    const onTest = () => {
      setVisible(true);
      fireBrowserNotification();
    };
    window.addEventListener(TEST_REMINDER_EVENT, onTest);

    return () => {
      clearInterval(interval);
      window.removeEventListener(TEST_REMINDER_EVENT, onTest);
    };
  }, [reminderTime, reminderEnabled, streak?.activeToday]);

  const handleSnooze = (minutes, label) => {
    const until = Date.now() + minutes * 60 * 1000;
    try {
      localStorage.setItem(SNOOZE_KEY, String(until));
    } catch {
      // ignore
    }
    setVisible(false);
    setSnoozeToast(`Reminder snoozed for ${label}.`);
    setTimeout(() => setSnoozeToast(''), 3000);
  };

  const handleDismiss = () => {
    try {
      localStorage.setItem(`${DISMISS_PREFIX}${getTodayKey()}`, '1');
    } catch {
      // ignore
    }
    setVisible(false);
  };

  const handlePickTime = () => {
    setVisible(false);
    navigate('/checkin');
  };

  return (
    <>
      {visible && (
        <div
          role="dialog"
          aria-label="Daily practice reminder"
          className="fixed bottom-20 left-4 right-4 sm:left-auto sm:right-4 sm:w-96 z-50 rounded-2xl bg-[#FFFDF9] border-2 border-[#2D5A3D] shadow-xl overflow-hidden animate-pop-in font-nunito"
        >
          <div className="bg-[#ECF3E8] border-b border-[#D9E4D3] px-4 py-2.5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#2D5A3D]">
              <Bell className="w-3.5 h-3.5" />
              Morning Reminder · {reminderTime}
            </span>
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Dismiss reminder for today"
              className="p-0.5 rounded-lg text-[#4A6656] hover:text-[#1B3B2B]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3 text-left">
            <div className="space-y-1">
              <h3 className="text-base font-extrabold text-[#2A2118]">
                Good morning{user?.name ? `, ${user.name}` : ''}!
              </h3>
              <p className="text-sm font-semibold text-[#6B5340]">
                How much time do you have today to practice?
              </p>
            </div>

            <button
              type="button"
              onClick={handlePickTime}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#C45B33] hover:bg-[#A94A26] text-white font-extrabold text-sm py-2.5 transition-colors"
            >
              Pick today&apos;s time
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleSnooze(15, '15 min')}
                className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl bg-[#F4E7D5] hover:bg-[#EAD8C0] border border-[#E0CAAE] text-[#2A2118] font-bold text-xs py-2 transition-colors"
              >
                <Clock className="w-3.5 h-3.5" />
                Snooze 15m
              </button>
              <button
                type="button"
                onClick={() => handleSnooze(60, '1 hour')}
                className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl bg-[#F4E7D5] hover:bg-[#EAD8C0] border border-[#E0CAAE] text-[#2A2118] font-bold text-xs py-2 transition-colors"
              >
                <Clock className="w-3.5 h-3.5" />
                Snooze 1h
              </button>
            </div>
          </div>
        </div>
      )}

      {snoozeToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 right-4 z-50 rounded-xl bg-[#2A2118] text-white text-xs font-bold px-4 py-2.5 shadow-lg animate-pop-in"
        >
          {snoozeToast}
        </div>
      )}
    </>
  );
}
