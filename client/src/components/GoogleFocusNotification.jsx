import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, X, ExternalLink, ArrowRight } from 'lucide-react';

const DISMISS_PREFIX = 'dsa_quest_google_notif_dismissed_';

export default function GoogleFocusNotification({ reminder, date }) {
  const navigate = useNavigate();
  const storageKey = `${DISMISS_PREFIX}${date || new Date().toISOString().slice(0, 10)}`;

  const [dismissed, setDismissed] = useState(() => {
    try {
      return localStorage.getItem(storageKey) === '1';
    } catch {
      return false;
    }
  });
  const [browserNotifStatus, setBrowserNotifStatus] = useState(
    typeof Notification !== 'undefined' ? Notification.permission : 'unsupported'
  );

  const topics = reminder?.topics || [];
  if (topics.length === 0 || dismissed) return null;

  const first = topics[0];

  const handleDismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(storageKey, '1');
    } catch {
      // ignore
    }
  };

  const handleBrowserNotify = async () => {
    if (typeof Notification === 'undefined') return;
    let permission = Notification.permission;
    if (permission === 'default') {
      permission = await Notification.requestPermission();
      setBrowserNotifStatus(permission);
    }
    if (permission === 'granted') {
      new Notification('DSA Quest · Daily Reminder', {
        body: `Reported by candidates in your stage: ${topics.map((t) => t.title).join(', ')}.`,
        icon: '/icons/icon-192.svg',
      });
    }
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-16 right-4 left-4 sm:left-auto sm:w-96 z-40 rounded-2xl bg-[#FFFDF9] border-2 border-[#C45B33] shadow-lg overflow-hidden animate-pop-in font-nunito"
    >
      {/* Notification header strip */}
      <div className="bg-[#FAF1ED] border-b border-[#EBCFC3] px-4 py-2.5 flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#C45B33]">
          <Bell className="w-3.5 h-3.5" />
          Daily Reminder
        </div>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss reminder"
          className="p-0.5 rounded-lg text-[#6B5340] hover:text-[#2A2118] hover:bg-[#EBCFC3]/50"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Body */}
      <div className="p-4 space-y-3 text-left">
        <div className="space-y-1">
          <div className="text-sm font-extrabold text-[#2A2118]">
            Reported by candidates in your stage
          </div>
          <p className="text-xs font-semibold text-[#6B5340] leading-relaxed">
            {topics.map((t, i) => (
              <span key={t.slug}>
                {i > 0 && ', '}
                <a
                  href={t.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#2D5A3D] font-bold hover:underline inline-flex items-center gap-0.5"
                >
                  {t.title}
                  {t.year ? ` (${t.year})` : ''}
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </span>
            ))}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          <button
            type="button"
            onClick={() => {
              handleDismiss();
              navigate(`/topics/${first.slug}`);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#C45B33] hover:bg-[#A94A26] text-white font-extrabold text-xs px-3.5 py-2 transition-colors"
          >
            Open {first.title}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {browserNotifStatus !== 'unsupported' && browserNotifStatus !== 'denied' && (
            <button
              type="button"
              onClick={handleBrowserNotify}
              className="rounded-xl bg-[#F4E7D5] hover:bg-[#EAD8C0] text-[#2A2118] border border-[#E0CAAE] font-bold text-xs px-3 py-2 transition-colors"
            >
              {browserNotifStatus === 'granted' ? 'Send browser alert' : 'Notify me'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

