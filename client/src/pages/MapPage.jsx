import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Lock, ChevronRight, Sparkles } from 'lucide-react';
import { apiRequest } from '../api/client.js';
import { useSeason } from '../context/SeasonContext.jsx';
import { SEASON_ORDER, SEASONS } from '../theme/seasons.js';

export default function MapPage() {
  const navigate = useNavigate();
  const { setTopicsSnapshot, unlocks } = useSeason();
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest('/topics')
      .then((d) => {
        const list = d.topics || [];
        setTopics(list);
        setTopicsSnapshot(list);
      })
      .finally(() => setLoading(false));
  }, [setTopicsSnapshot]);

  if (loading) {
    return (
      <div
        className="py-12 text-center text-sm font-bold"
        style={{ color: 'var(--season-muted)' }}
      >
        Loading quest map...
      </div>
    );
  }

  return (
    <div className="space-y-6 font-nunito" style={{ color: 'var(--season-ink)' }}>
      <header className="space-y-1 border-b pb-4" style={{ borderColor: 'var(--season-border)' }}>
        <p
          className="text-xs font-extrabold uppercase tracking-wider"
          style={{ color: 'var(--season-heading)' }}
        >
          Full Learning Path
        </p>
        <h1
          className="text-2xl sm:text-3xl font-extrabold tracking-tight"
          style={{ color: 'var(--season-heading)' }}
        >
          Quest Map
        </h1>
        <p className="text-sm font-semibold" style={{ color: 'var(--season-muted)' }}>
          All 27 topics grouped by season — complete lesson, quiz (4/5+), 5 solves (2 no-hint), and 1 delayed revision to bloom each plant.
        </p>
      </header>

      {SEASON_ORDER.map((sid) => {
        const cfg = SEASONS[sid];
        const group = topics.filter((t) => cfg.stages.includes(t.stage));
        if (!group.length) return null;
        const seasonInfo = unlocks[sid];

        return (
          <section key={sid} className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full border"
                  style={{
                    backgroundColor: cfg.palette.accentSoft,
                    borderColor: cfg.palette.border,
                    color: cfg.palette.heading,
                  }}
                >
                  {cfg.name} · {cfg.levelLabel}
                </span>
                <span className="text-xs font-bold" style={{ color: 'var(--season-muted)' }}>
                  {group.length} topics
                </span>
              </div>
              {!seasonInfo?.unlocked && (
                <span
                  className="text-[11px] font-bold inline-flex items-center gap-1"
                  style={{ color: 'var(--season-muted)' }}
                >
                  <Lock className="w-3 h-3" />
                  {seasonInfo?.requirementText}
                </span>
              )}
            </div>

            <div
              className="relative pl-7 space-y-2.5 before:content-[''] before:absolute before:left-[12px] before:top-3 before:bottom-3 before:w-[3px] before:rounded-full"
              style={{ ['--tw-before-bg']: cfg.palette.path }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[12px] top-3 bottom-3 w-[3px] rounded-full"
                style={{ backgroundColor: cfg.palette.path }}
              />
              {group.map((t) => {
                const available = t.status === 'available';
                const covered = t.mastery?.covered;
                const checks = t.mastery?.completedChecks || 0;
                return (
                  <div key={t.slug} className="relative">
                    <div
                      className="absolute -left-7 top-4 w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-extrabold border-2 text-white shadow-sm"
                      style={{
                        backgroundColor: covered
                          ? cfg.palette.heading
                          : available
                            ? cfg.palette.accent
                            : cfg.palette.border,
                        borderColor: 'var(--season-bg)',
                      }}
                    >
                      {covered ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : available ? (
                        t.order
                      ) : (
                        <Lock className="w-3 h-3" />
                      )}
                    </div>

                    <button
                      onClick={() => navigate(`/topics/${t.slug}`)}
                      className="card w-full p-4 text-left transition-all flex items-center justify-between gap-3 hover:brightness-[0.985]"
                    >
                      <div className="min-w-0 space-y-1.5 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-extrabold text-sm" style={{ color: 'var(--season-ink)' }}>
                            {t.title}
                          </span>
                          {covered && (
                            <span
                              className="text-[10px] font-extrabold px-2 py-0.5 rounded-full inline-flex items-center gap-1"
                              style={{
                                backgroundColor: cfg.palette.accentSoft,
                                color: cfg.palette.heading,
                              }}
                            >
                              <Sparkles className="w-2.5 h-2.5" />
                              Covered
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-medium" style={{ color: 'var(--season-muted)' }}>
                          {t.shortTagline}
                        </p>
                        <div className="flex items-center gap-2">
                          <div
                            className="h-1.5 flex-1 max-w-[170px] rounded-full overflow-hidden"
                            style={{ backgroundColor: cfg.palette.surfaceSoft }}
                          >
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{
                                width: `${(checks / 4) * 100}%`,
                                backgroundColor: cfg.palette.heading,
                              }}
                            />
                          </div>
                          <span className="text-[11px] font-bold" style={{ color: 'var(--season-muted)' }}>
                            {checks}/4 mastery
                          </span>
                        </div>
                      </div>
                      <ChevronRight
                        className="w-5 h-5 shrink-0"
                        style={{ color: 'var(--season-muted)' }}
                      />
                    </button>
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
