import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Lock, ChevronRight, Sparkles } from 'lucide-react';
import { apiRequest } from '../api/client.js';

const STAGE_LABELS = ['Beginner', 'Explorer', 'Builder', 'Challenger'];

export default function MapPage() {
  const navigate = useNavigate();
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest('/topics')
      .then((d) => setTopics(d.topics || []))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="py-12 text-center text-slate-500">Loading quest map...</div>;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-extrabold">Quest Map</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          All 27 topics in order. Beginner topics are fully ready — the rest are marked Coming soon.
        </p>
      </div>

      {STAGE_LABELS.map((stage) => {
        const group = topics.filter((t) => t.stage === stage);
        if (!group.length) return null;
        return (
          <section key={stage} className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-accent-50 dark:bg-accent-600/15 text-accent-700 dark:text-accent-300">
                {stage}
              </span>
              <span className="text-xs text-slate-400 font-medium">
                {group.length} topics
              </span>
            </div>

            <div className="relative pl-6 space-y-2.5 before:content-[''] before:absolute before:left-[11px] before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
              {group.map((t) => {
                const available = t.status === 'available';
                const covered = t.mastery?.covered;
                const checks = t.mastery?.completedChecks || 0;
                return (
                  <div key={t.slug} className="relative">
                    {/* Level Node */}
                    <div
                      className={`absolute -left-6 top-4 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border-2 ${
                        covered
                          ? 'bg-emerald-500 border-emerald-500 text-white'
                          : available
                            ? 'bg-accent-600 border-accent-600 text-white'
                            : 'bg-slate-200 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-500'
                      }`}
                    >
                      {covered ? <CheckCircle2 className="w-3.5 h-3.5" /> : available ? t.order : <Lock className="w-3 h-3" />}
                    </div>

                    {available ? (
                      <button
                        onClick={() => navigate(`/topics/${t.slug}`)}
                        className="card w-full p-4 text-left hover:border-accent-500 transition-all flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0 space-y-1.5 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-bold text-sm">{t.title}</span>
                            {covered && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 inline-flex items-center gap-1">
                                <Sparkles className="w-2.5 h-2.5" />
                                Covered
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{t.shortTagline}</p>
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 flex-1 max-w-[160px] rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all duration-500 ${
                                  covered ? 'bg-emerald-500' : 'bg-accent-600'
                                }`}
                                style={{ width: `${(checks / 4) * 100}%` }}
                              />
                            </div>
                            <span className="text-[11px] font-semibold text-slate-500">
                              {checks}/4 mastery
                            </span>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
                      </button>
                    ) : (
                      <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/40 p-3.5 flex items-center justify-between gap-3 opacity-80">
                        <div className="min-w-0">
                          <div className="font-semibold text-sm text-slate-600 dark:text-slate-300">
                            {t.order}. {t.title}
                          </div>
                          <p className="text-xs text-slate-400">{t.shortTagline}</p>
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-500 shrink-0">
                          Coming soon
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
