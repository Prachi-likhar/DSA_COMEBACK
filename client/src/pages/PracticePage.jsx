import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ExternalLink, Sparkles, CheckCircle2, Briefcase } from 'lucide-react';
import { apiRequest } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import SolveFeedbackModal from '../components/SolveFeedbackModal.jsx';
import GoogleReportedBadge from '../components/GoogleReportedBadge.jsx';
import InlineCodeEditor from '../components/InlineCodeEditor.jsx';
import { triggerRainBloom } from '../utils/rainEvent.js';

const PAGE_SIZE = 5;

export default function PracticePage() {
  const navigate = useNavigate();
  const { setStreak } = useAuth();
  const [data, setData] = useState(null);
  const [topicFilter, setTopicFilter] = useState('all');
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [loading, setLoading] = useState(true);
  const [activeQ, setActiveQ] = useState(null);
  const [openEditorId, setOpenEditorId] = useState(null);
  const [toast, setToast] = useState('');

  const load = async (topic = topicFilter, pageLimit = limit) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ limit: String(pageLimit) });
      if (topic && topic !== 'all') params.set('topic', topic);
      const res = await apiRequest(`/questions?${params.toString()}`);
      setData(res);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(topicFilter, limit);
  }, [topicFilter, limit]);

  const handleSolve = async ({ feeling, usedHints, isRevision }) => {
    const res = await apiRequest(`/questions/${activeQ._id}/attempt`, {
      method: 'POST',
      body: JSON.stringify({ feeling, usedHints, isRevision }),
    });
    if (res.streak) setStreak(res.streak);
    triggerRainBloom({ topicSlug: activeQ.topicSlug, title: activeQ.title });
    setToast(res.nextReason || 'Saved! Next pick updated.');
    setTimeout(() => setToast(''), 3500);
    await load(topicFilter);
  };

  const diffBadge = (diff) => {
    if (diff === 'Easy') return 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300';
    if (diff === 'Medium') return 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300';
    return 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300';
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold">Question Sorter</h1>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Unlocked topics for your stage — sorted by difficulty, then Reported by candidates first, then acceptance rate (highest first). Showing {data?.questions?.length || 0} of {data?.totalCount || 0}.
          </p>
        </div>
        <button
          onClick={() => navigate('/companies')}
          className="btn-secondary text-xs py-2 shrink-0"
        >
          <Briefcase className="w-3.5 h-3.5" />
          Top MNCs Tracks
        </button>
      </div>

      {toast && (
        <div className="rounded-2xl bg-accent-50 dark:bg-accent-600/15 border border-accent-200 dark:border-accent-700/40 px-4 py-2.5 text-xs font-semibold text-accent-700 dark:text-accent-300 flex items-center gap-2">
          <Sparkles className="w-4 h-4 shrink-0" />
          {toast}
        </div>
      )}

      {/* Adaptive "Up Next" Card */}
      {data?.recommended && (
        <div className="card p-5 border-accent-300 dark:border-accent-700/60 bg-accent-50/60 dark:bg-accent-600/10 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-accent-700 dark:text-accent-300">
              <Sparkles className="w-3.5 h-3.5" />
              Recommended next
            </span>
            <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${diffBadge(data.recommended.difficulty)}`}>
              {data.recommended.difficulty} · {data.recommended.acceptanceRate}%
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <div className="font-extrabold text-lg">{data.recommended.title}</div>
              <GoogleReportedBadge googleReported={data.recommended.googleReported} compact />
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{data.reason}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={data.recommended.leetcodeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary text-xs py-2.5"
            >
              Open LeetCode <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button onClick={() => setActiveQ(data.recommended)} className="btn-primary text-xs py-2.5">
              I solved it!
            </button>
          </div>
        </div>
      )}

      {/* Topic Filter Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => {
            setLimit(PAGE_SIZE);
            setTopicFilter('all');
          }}
          className={`px-3 py-1.5 rounded-full text-xs font-bold shrink-0 ${
            topicFilter === 'all'
              ? 'bg-accent-600 text-white'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          All unlocked
        </button>
        {data?.topics?.map((t) => (
          <button
            key={t.slug}
            onClick={() => {
              setLimit(PAGE_SIZE);
              setTopicFilter(t.slug);
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-bold shrink-0 ${
              topicFilter === t.slug
                ? 'bg-accent-600 text-white'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {t.title}
          </button>
        ))}
      </div>

      {/* Sorted List */}
      {loading ? (
        <div className="py-10 text-center text-slate-500 text-sm">Loading questions...</div>
      ) : (
        <div className="space-y-2.5">
          {data?.questions?.map((q) => (
            <div key={q._id} className="card p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <a
                      href={q.leetcodeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-bold text-sm hover:text-[#B84A24] inline-flex items-center gap-1"
                    >
                      {q.solved && <CheckCircle2 className="w-4 h-4 text-[#234D33] shrink-0" />}
                      <span>{q.title}</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-60 shrink-0" />
                    </a>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap text-xs">
                    <span className={`font-bold px-2 py-0.5 rounded-full text-[10px] ${diffBadge(q.difficulty)}`}>
                      {q.difficulty}
                    </span>
                    <span className="text-[#5F4938] font-medium">{q.acceptanceRate}% acceptance</span>
                    <span className="text-[#8C7560] capitalize">{q.topicSlug.replace(/-/g, ' ')}</span>
                    <GoogleReportedBadge googleReported={q.googleReported} compact />
                    {q.lastAttempt && (
                      <span className="text-[10px] font-semibold text-[#234D33]">
                        Last: {q.lastAttempt.feeling}
                        {q.lastAttempt.usedHints ? ' (hints)' : ' (no hints)'}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setOpenEditorId((id) => (id === q._id ? null : q._id))}
                    className="rounded-xl bg-[#252526] hover:bg-[#3A3A3D] text-white text-xs font-bold px-3 py-2"
                  >
                    {openEditorId === q._id ? 'Hide editor' : 'Code'}
                  </button>
                  <button
                    onClick={() => setActiveQ(q)}
                    className="btn-secondary text-xs px-3 py-2"
                  >
                    {q.solved ? 'Update' : 'Solved'}
                  </button>
                </div>
              </div>
              {openEditorId === q._id && (
                <InlineCodeEditor
                  question={q}
                  onClose={() => setOpenEditorId(null)}
                />
              )}
            </div>
          ))}
          {data?.hasMore && (
            <button
              onClick={() => setLimit((prev) => prev + PAGE_SIZE)}
              className="btn-secondary w-full text-xs py-2.5"
            >
              Show more ({data.totalCount - data.questions.length} remaining)
            </button>
          )}
        </div>
      )}

      <SolveFeedbackModal
        question={activeQ}
        open={Boolean(activeQ)}
        onClose={() => setActiveQ(null)}
        onSubmit={handleSolve}
        allowRevision
      />
    </div>
  );
}
