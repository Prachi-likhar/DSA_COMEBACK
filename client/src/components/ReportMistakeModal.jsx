import { useState } from 'react';
import { Flag, X, CheckCircle2 } from 'lucide-react';
import { apiRequest } from '../api/client.js';

export default function ReportMistakeModal({ targetType, topicSlug, open, onClose }) {
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (message.trim().length < 5) {
      setError('Please share a quick note about what looks wrong.');
      return;
    }
    setSending(true);
    try {
      await apiRequest('/reports', {
        method: 'POST',
        body: JSON.stringify({ targetType, topicSlug, message }),
      });
      setSent(true);
      setMessage('');
      setTimeout(() => {
        setSent(false);
        onClose();
      }, 1200);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/50 p-4">
      <div className="card w-full max-w-md p-5 animate-pop-in">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-base flex items-center gap-2">
            <Flag className="w-4 h-4 text-accent-600" />
            Report a mistake
          </h3>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        {sent ? (
          <div className="py-6 text-center space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
            <p className="font-semibold">Thanks! Report saved.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Spotted a typo, confusing explanation, or bug in this {targetType}? Let us know!
            </p>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g., In the C++ example, line 3 should use <= instead of <"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500"
            />
            {error && <p className="text-xs text-rose-500 font-medium">{error}</p>}
            <div className="flex justify-end gap-2">
              <button type="button" onClick={onClose} className="btn-secondary">
                Cancel
              </button>
              <button type="submit" disabled={sending} className="btn-primary">
                {sending ? 'Sending...' : 'Send report'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
