import { useState } from 'react';
import { X, Smile, Meh, Frown } from 'lucide-react';

const FEELINGS = [
  { key: 'Easy', label: 'Easy', sub: 'Felt smooth!', icon: Smile, tone: 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300' },
  { key: 'Okay', label: 'Okay', sub: 'Took some thought', icon: Meh, tone: 'border-amber-500 bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300' },
  { key: 'Struggled', label: 'Struggled', sub: 'I need a gentler pick next', icon: Frown, tone: 'border-rose-500 bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300' },
];

export default function SolveFeedbackModal({ question, open, onClose, onSubmit, allowRevision = false }) {
  const [feeling, setFeeling] = useState('Okay');
  const [usedHints, setUsedHints] = useState(false);
  const [isRevision, setIsRevision] = useState(allowRevision);
  const [saving, setSaving] = useState(false);

  if (!open || !question) return null;

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSubmit({ feeling, usedHints, isRevision });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/50 p-4">
      <div className="card w-full max-w-md p-5 animate-pop-in space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-accent-600 dark:text-accent-400">Nice work!</p>
            <h3 className="font-bold text-base leading-snug">{question.title}</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">How did it feel?</p>
          <div className="grid grid-cols-3 gap-2">
            {FEELINGS.map(({ key, label, sub, icon: Icon, tone }) => {
              const active = feeling === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFeeling(key)}
                  className={`rounded-2xl border-2 p-3 text-center transition-all ${
                    active ? tone : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                  }`}
                >
                  <Icon className="w-6 h-6 mx-auto mb-1" />
                  <div className="text-sm font-bold">{label}</div>
                  <div className="text-[10px] opacity-80 mt-0.5 leading-tight">{sub}</div>
                </button>
              );
            })}
          </div>
        </div>

        <label className="flex items-center justify-between gap-3 rounded-xl bg-slate-100 dark:bg-slate-800 p-3 cursor-pointer">
          <div>
            <div className="text-sm font-semibold">Used hints or looked at a solution?</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Be honest — your next pick adapts to help you learn.</div>
          </div>
          <input
            type="checkbox"
            checked={usedHints}
            onChange={(e) => setUsedHints(e.target.checked)}
            className="w-5 h-5 accent-accent-600"
          />
        </label>

        {allowRevision && (
          <label className="flex items-center justify-between gap-3 rounded-xl bg-slate-100 dark:bg-slate-800 p-3 cursor-pointer">
            <span className="text-sm font-medium">Count this as a revision solve</span>
            <input
              type="checkbox"
              checked={isRevision}
              onChange={(e) => setIsRevision(e.target.checked)}
              className="w-5 h-5 accent-accent-600"
            />
          </label>
        )}

        <button onClick={handleSave} disabled={saving} className="btn-primary w-full py-3.5">
          {saving ? 'Saving...' : 'Save & adapt my next pick'}
        </button>
      </div>
    </div>
  );
}
