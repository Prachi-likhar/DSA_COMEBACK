import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  ExternalLink,
  Flag,
} from 'lucide-react';
import { apiRequest } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import ReportMistakeModal from '../components/ReportMistakeModal.jsx';
import SolveFeedbackModal from '../components/SolveFeedbackModal.jsx';
import GoogleReportedBadge from '../components/GoogleReportedBadge.jsx';
import LessonNotesView from '../components/LessonNotesView.jsx';
import InlineCodeEditor from '../components/InlineCodeEditor.jsx';
import { CompanyLogo, TOPIC_COMPANY_FOCUS } from '../components/CompanyLogos.jsx';
import { triggerRainBloom } from '../utils/rainEvent.js';

const STAGE_COLORS = {
  Beginner: '#0072CE',
  Explorer: '#00896F',
  Builder: '#B4409A',
  Challenger: '#D9480F',
};

function renderInlineCode(text) {
  if (!text) return null;
  const parts = String(text).split(/(`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={i}
          className="font-mono text-[0.88em] px-1.5 py-0.5 rounded bg-[#14213D]/[0.07] dark:bg-[#EEF2FA]/10"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

export default function TopicPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { setStreak } = useAuth();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeStopKey, setActiveStopKey] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizResult, setQuizResult] = useState(null);
  const [reportTarget, setReportTarget] = useState(null);
  const [solveQuestion, setSolveQuestion] = useState(null);
  const [openEditorId, setOpenEditorId] = useState(null);
  const [revisionMsg, setRevisionMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const pickCurrentStop = (mastery) => {
    if (!mastery?.lessonDone) return 'lesson';
    if (!mastery?.quizDone) return 'quiz';
    if (!mastery?.practiceDone) return 'questions';
    return 'revision';
  };

  const load = async (autoSelectCurrent = false) => {
    try {
      setError('');
      const res = await apiRequest(`/topics/${slug}`);
      setData(res);
      if (autoSelectCurrent || !activeStopKey) {
        setActiveStopKey(pickCurrentStop(res.mastery));
      }
    } catch (err) {
      setError(err.message || 'Could not load this topic.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    setActiveStopKey(null);
    setQuizAnswers({});
    setQuizResult(null);
    setRevisionMsg('');
    load(true);
  }, [slug]);

  if (loading) {
    return (
      <div className="py-16 text-left text-sm text-[#14213D]/60 dark:text-[#EEF2FA]/60">
        Loading route...
      </div>
    );
  }

  if (error || !data?.topic) {
    return (
      <div className="py-12 space-y-4 text-left">
        <p className="text-base font-bold text-[#14213D] dark:text-[#EEF2FA]">
          {error || 'Topic not found.'}
        </p>
        <button
          onClick={() => navigate('/map')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0072CE] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Quest Map
        </button>
      </div>
    );
  }

  const { topic, questions, mastery, whatILearned, canMarkDelayedRevision } = data;
  const lineColor = STAGE_COLORS[topic.stage] || STAGE_COLORS.Beginner;

  const stops = [
    {
      key: 'lesson',
      number: 1,
      label: 'Lesson',
      done: Boolean(mastery.lessonDone),
      statusText: mastery.lessonDone
        ? 'Read'
        : `~${topic.lesson?.estimatedMinutes || 8} min read`,
    },
    {
      key: 'quiz',
      number: 2,
      label: 'Quiz',
      done: Boolean(mastery.quizDone),
      statusText: `Best ${mastery.quizScore}/5 · need 4`,
    },
    {
      key: 'questions',
      number: 3,
      label: 'Questions',
      done: Boolean(mastery.practiceDone),
      statusText: `${mastery.solvedCount}/5 solved · ${mastery.solvedWithoutHintsCount}/2 no-hint`,
    },
    {
      key: 'revision',
      number: 4,
      label: 'Revision',
      done: Boolean(mastery.revisionDone),
      statusText: mastery.revisionDone
        ? '3-day check done'
        : canMarkDelayedRevision
          ? 'Ready to revise'
          : '1 revision after 3+ days',
    },
  ];

  const currentKey = activeStopKey || pickCurrentStop(mastery);
  const completedCount = stops.filter((s) => s.done).length;
  const stationCode = String(topic.order).padStart(2, '0');
  const nextUnsolvedQuestion = questions?.find((q) => !q.solved) || questions?.[0] || null;

  const advanceToNext = (updatedMastery) => {
    setActiveStopKey(pickCurrentStop(updatedMastery));
  };

  const markLessonRead = async () => {
    setBusy(true);
    try {
      const res = await apiRequest(`/topics/${slug}/lesson-read`, { method: 'POST' });
      setData((prev) => ({ ...prev, mastery: res.mastery }));
      if (res.streak) setStreak(res.streak);
      if (res.mastery.lessonDone) advanceToNext(res.mastery);
    } finally {
      setBusy(false);
    }
  };

  const submitQuiz = async () => {
    setBusy(true);
    try {
      const res = await apiRequest(`/topics/${slug}/quiz`, {
        method: 'POST',
        body: JSON.stringify({ answers: quizAnswers }),
      });
      setQuizResult(res);
      setData((prev) => ({ ...prev, mastery: res.mastery }));
      if (res.streak) setStreak(res.streak);
    } finally {
      setBusy(false);
    }
  };

  const submitSolve = async ({ feeling, usedHints, isRevision }) => {
    const res = await apiRequest(`/questions/${solveQuestion._id}/attempt`, {
      method: 'POST',
      body: JSON.stringify({ feeling, usedHints, isRevision }),
    });
    if (res.streak) setStreak(res.streak);
    triggerRainBloom({ topicSlug: slug, title: solveQuestion.title });
    await load(false);
    if (res.mastery?.practiceDone && currentKey === 'questions') {
      advanceToNext(res.mastery);
    }
  };

  const markRevisionDone = async () => {
    setBusy(true);
    setRevisionMsg('');
    try {
      const res = await apiRequest(`/topics/${slug}/revision-done`, { method: 'POST' });
      setRevisionMsg(res.message);
      setData((prev) => ({ ...prev, mastery: res.mastery }));
      if (res.streak) setStreak(res.streak);
    } finally {
      setBusy(false);
    }
  };

  const renderStopContent = (stopKey) => {
    if (stopKey === 'lesson') {
      return (
        <div className="space-y-6 text-left">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#2A2118]">
                {topic.lesson?.title}
              </h2>
              <p className="text-sm font-semibold text-[#6B5340] mt-0.5">
                Stop 1 · ~{topic.lesson?.estimatedMinutes || 12} min read · {topic.lesson?.sections?.length || 0} study sections
              </p>
            </div>
            <button
              type="button"
              onClick={() => setReportTarget('lesson')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6B5340] hover:text-[#C45B33] focus:outline-none focus:underline"
            >
              <Flag className="w-3.5 h-3.5" />
              Report a mistake
            </button>
          </div>

          <p className="text-base leading-relaxed font-semibold text-[#2A2118] bg-[#FFFDF9] border border-[#E6D5BE] border-l-4 border-l-[#C45B33] rounded-xl p-4">
            {renderInlineCode(topic.lesson?.introSummary)}
          </p>

          <LessonNotesView sections={topic.lesson?.sections || []} />

          <div className="pt-2">
            <button
              type="button"
              onClick={markLessonRead}
              disabled={busy || mastery.lessonDone}
              style={{ backgroundColor: mastery.lessonDone ? undefined : lineColor }}
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0072CE] dark:focus-visible:ring-offset-[#101A30] ${
                mastery.lessonDone
                  ? 'bg-[#14213D]/10 dark:bg-[#EEF2FA]/10 text-[#14213D]/70 dark:text-[#EEF2FA]/70 cursor-default'
                  : 'text-white hover:brightness-110 active:scale-[0.98]'
              }`}
            >
              {mastery.lessonDone ? (
                <>
                  <Check className="w-4 h-4" />
                  Lesson completed
                </>
              ) : busy ? (
                'Saving...'
              ) : (
                'Mark lesson read'
              )}
            </button>
          </div>
        </div>
      );
    }

    if (stopKey === 'quiz') {
      const totalQ = topic.quiz?.length || 0;
      const answeredAll = Object.keys(quizAnswers).length >= totalQ;

      return (
        <div className="space-y-6 text-left">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-[#14213D] dark:text-[#EEF2FA]">
              Mastery Quiz
            </h2>
            <p className="text-sm text-[#14213D]/65 dark:text-[#EEF2FA]/65 mt-0.5">
              Stop 2 · Best score: <strong>{mastery.quizScore}/5</strong> (need 4/5 or better)
            </p>
          </div>

          <ol className="divide-y divide-[#14213D]/10 dark:divide-[#EEF2FA]/10">
            {topic.quiz?.map((q, qi) => {
              const fb = quizResult?.feedback?.find((f) => f.questionId === q.questionId);
              return (
                <li key={q.questionId} className="py-5 first:pt-0 space-y-3">
                  <p className="text-[15px] font-bold text-[#14213D] dark:text-[#EEF2FA]">
                    {qi + 1}. {renderInlineCode(q.prompt)}
                  </p>
                  <div className="space-y-2">
                    {q.options.map((opt, oi) => {
                      const selected = quizAnswers[q.questionId] === oi;
                      let optionStyle =
                        'border-[#14213D]/15 dark:border-[#EEF2FA]/15 text-[#14213D] dark:text-[#EEF2FA] hover:border-[#14213D]/40 dark:hover:border-[#EEF2FA]/40';
                      if (selected && !fb) {
                        optionStyle = 'bg-[#14213D]/[0.06] dark:bg-[#EEF2FA]/10 text-[#14213D] dark:text-[#EEF2FA]';
                      }
                      if (fb) {
                        if (oi === fb.correctIndex) {
                          optionStyle =
                            'border-[#00896F] bg-[#00896F]/10 text-[#14213D] dark:text-[#EEF2FA]';
                        } else if (selected && !fb.isCorrect) {
                          optionStyle =
                            'border-[#D9480F] bg-[#D9480F]/10 text-[#14213D] dark:text-[#EEF2FA]';
                        }
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={Boolean(quizResult)}
                          onClick={() =>
                            setQuizAnswers((prev) => ({ ...prev, [q.questionId]: oi }))
                          }
                          style={selected && !fb ? { borderColor: lineColor } : undefined}
                          className={`w-full text-left rounded-xl border-2 px-4 py-2.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0072CE] ${optionStyle}`}
                        >
                          {renderInlineCode(opt)}
                        </button>
                      );
                    })}
                  </div>
                  {fb && (
                    <p
                      className={`text-sm font-medium ${
                        fb.isCorrect
                          ? 'text-[#00896F] dark:text-[#5FD1B8]'
                          : 'text-[#D9480F] dark:text-[#FF9566]'
                      }`}
                    >
                      {fb.isCorrect ? 'Correct — ' : 'Not quite — '}
                      {fb.explanation}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>

          {quizResult ? (
            <div className="space-y-4">
              <p className="text-base font-bold text-[#14213D] dark:text-[#EEF2FA]">
                You scored {quizResult.score} / {quizResult.total}
                {quizResult.score >= 4
                  ? ' — Stop cleared.'
                  : ' — Review the notes above and try again to hit 4/5.'}
              </p>
              {quizResult.score >= 4 ? (
                <button
                  type="button"
                  onClick={() => advanceToNext(quizResult.mastery)}
                  style={{ backgroundColor: lineColor }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white hover:brightness-110 active:scale-[0.98] transition-all"
                >
                  Continue to next stop
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setQuizAnswers({});
                    setQuizResult(null);
                  }}
                  style={{ backgroundColor: lineColor }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white hover:brightness-110 active:scale-[0.98] transition-all"
                >
                  Retake quiz
                </button>
              )}
            </div>
          ) : (
            <button
              type="button"
              disabled={busy || !answeredAll}
              onClick={submitQuiz}
              style={{ backgroundColor: lineColor }}
              className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {busy ? 'Checking...' : 'Submit quiz'}
            </button>
          )}
        </div>
      );
    }

    if (stopKey === 'questions') {
      return (
        <div className="space-y-5 text-left">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-[#231A12]">
              Practice Questions
            </h2>
            <p className="text-sm font-semibold text-[#5F4938] mt-0.5">
              Stop 3 · <strong>{mastery.solvedCount}/5</strong> solved ·{' '}
              <strong>{mastery.solvedWithoutHintsCount}/2</strong> without hints
            </p>
          </div>

          <ul className="divide-y divide-[#E6D5BE]">
            {questions?.map((q) => (
              <li key={q._id} className="py-3.5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <span
                      className="mt-1.5 w-3 h-3 rounded-full shrink-0 border-2"
                      style={
                        q.solved
                          ? { backgroundColor: lineColor, borderColor: lineColor }
                          : { borderColor: '#5F4938', opacity: 0.45 }
                      }
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <a
                          href={q.leetcodeUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-extrabold text-[15px] text-[#231A12] hover:underline inline-flex items-center gap-1.5"
                        >
                          <span>{q.title}</span>
                          <ExternalLink className="w-3.5 h-3.5 opacity-60 shrink-0" />
                        </a>
                        <GoogleReportedBadge googleReported={q.googleReported} compact />
                      </div>
                      <div className="text-xs font-semibold text-[#5F4938] mt-0.5">
                        {q.difficulty} · {q.acceptanceRate}% acceptance
                        {q.solved && q.lastAttempt
                          ? ` · Marked ${q.lastAttempt.feeling}${
                              q.lastAttempt.usedHints ? ' (with hints)' : ' (no hints)'
                            }`
                          : ''}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setOpenEditorId((id) => (id === q._id ? null : q._id))}
                      className="rounded-xl bg-[#252526] hover:bg-[#3A3A3D] text-white text-xs font-bold px-3 py-1.5"
                    >
                      {openEditorId === q._id ? 'Hide editor' : 'Code'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSolveQuestion(q)}
                      className="text-xs font-extrabold underline underline-offset-4 text-[#231A12] hover:opacity-100"
                      style={q.solved ? undefined : { color: lineColor }}
                    >
                      {q.solved ? 'Log again' : 'Mark solved'}
                    </button>
                  </div>
                </div>
                {openEditorId === q._id && (
                  <InlineCodeEditor
                    question={q}
                    onClose={() => setOpenEditorId(null)}
                  />
                )}
              </li>
            ))}
          </ul>

          {nextUnsolvedQuestion && (
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setSolveQuestion(nextUnsolvedQuestion)}
                style={{ backgroundColor: lineColor }}
                className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white hover:brightness-110 active:scale-[0.98] transition-all"
              >
                Log {nextUnsolvedQuestion.solved ? 'revision' : 'next solve'}:{' '}
                {nextUnsolvedQuestion.title}
              </button>
            </div>
          )}
        </div>
      );
    }

    // Revision stop
    const rc = topic.revisionCard || {};
    return (
      <div className="space-y-6 text-left">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-[#14213D] dark:text-[#EEF2FA]">
              Revision Card
            </h2>
            <p className="text-sm text-[#14213D]/65 dark:text-[#EEF2FA]/65 mt-0.5">
              Stop 4 · Complete 1 revision 3+ days after your first study
            </p>
          </div>
          <button
            type="button"
            onClick={() => setReportTarget('card')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14213D]/60 dark:text-[#EEF2FA]/60 hover:text-[#14213D] dark:hover:text-[#EEF2FA] focus:outline-none focus:underline"
          >
            <Flag className="w-3.5 h-3.5" />
            Report a mistake
          </button>
        </div>

        <dl className="space-y-5">
          <div>
            <dt className="text-xs font-extrabold uppercase tracking-wider text-[#14213D]/60 dark:text-[#EEF2FA]/60">
              Key idea
            </dt>
            <dd className="text-[15px] leading-relaxed mt-1">{rc.keyIdea}</dd>
          </div>
          <div>
            <dt className="text-xs font-extrabold uppercase tracking-wider text-[#14213D]/60 dark:text-[#EEF2FA]/60">
              Pattern to spot
            </dt>
            <dd className="text-[15px] leading-relaxed mt-1">{rc.patternToSpot}</dd>
          </div>
          {rc.cppExample && (
            <div>
              <dt className="text-xs font-extrabold uppercase tracking-wider text-[#14213D]/60 dark:text-[#EEF2FA]/60 mb-2">
                C++ example
              </dt>
              <dd>
                <pre className="font-mono text-[13px] leading-relaxed rounded-xl bg-[#101A30] text-[#EEF2FA] border border-[#14213D]/15 dark:border-[#EEF2FA]/15 p-4 overflow-x-auto">
                  <code className="font-mono">{rc.cppExample}</code>
                </pre>
              </dd>
            </div>
          )}
          <div>
            <dt className="text-xs font-extrabold uppercase tracking-wider text-[#14213D]/60 dark:text-[#EEF2FA]/60">
              Common mistakes
            </dt>
            <dd className="mt-1">
              <ul className="list-disc pl-5 space-y-1 text-[15px] text-[#14213D]/85 dark:text-[#EEF2FA]/85">
                {(rc.commonMistakes || []).map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-extrabold uppercase tracking-wider text-[#14213D]/60 dark:text-[#EEF2FA]/60">
              Why am I learning this?
            </dt>
            <dd className="text-[15px] leading-relaxed mt-1">{rc.whyLearning}</dd>
          </div>
          {whatILearned && (
            <div>
              <dt className="text-xs font-extrabold uppercase tracking-wider text-[#14213D]/60 dark:text-[#EEF2FA]/60">
                What I learned
              </dt>
              <dd className="text-[15px] leading-relaxed mt-1">{whatILearned}</dd>
            </div>
          )}
        </dl>

        {revisionMsg && (
          <p className="text-sm font-semibold" style={{ color: lineColor }}>
            {revisionMsg}
          </p>
        )}

        <div className="pt-1">
          <button
            type="button"
            disabled={busy}
            onClick={markRevisionDone}
            style={{ backgroundColor: lineColor }}
            className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {mastery.revisionDone ? (
              <>
                <Check className="w-4 h-4" />
                Revised again
              </>
            ) : busy ? (
              'Saving...'
            ) : (
              'Mark revision done'
            )}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 text-left">
      {/* Back link */}
      <div>
        <button
          type="button"
          onClick={() => navigate('/map')}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14213D]/65 dark:text-[#EEF2FA]/65 hover:text-[#14213D] dark:hover:text-[#EEF2FA] focus:outline-none focus:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Quest Map
        </button>
      </div>

      {/* Station Signage Header */}
      <header className="space-y-3 text-left">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            style={{ backgroundColor: lineColor }}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold tracking-wide text-white"
          >
            {topic.stage} Line · Station {stationCode}
          </span>
          <GoogleReportedBadge googleReported={topic.googleReported} />
          <span className="text-xs font-bold text-[#14213D]/65 dark:text-[#EEF2FA]/65">
            {mastery.covered
              ? 'Route complete'
              : `${completedCount} of 4 stops completed`}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14213D] dark:text-[#EEF2FA]">
          {topic.title}
        </h1>
        <p className="text-base text-[#5F4938] font-semibold max-w-xl">
          {topic.shortTagline}
        </p>

        {/* Highlighted Top MNC focus reminder */}
        {(TOPIC_COMPANY_FOCUS[topic.slug] || []).length > 0 && (
          <div className="inline-flex flex-wrap items-center gap-2.5 rounded-2xl bg-[#FFFDF9] border border-[#E0CCB2] px-3.5 py-2 shadow-sm">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#B84A24]">
              Common focus in
            </span>
            <div className="flex items-center gap-1.5">
              {TOPIC_COMPANY_FOCUS[topic.slug].map((cid) => (
                <button
                  key={cid}
                  type="button"
                  onClick={() => navigate('/companies')}
                  title={`Open ${cid} curated focus track`}
                  className="hover:scale-110 transition-transform"
                >
                  <CompanyLogo id={cid} className="w-7 h-7" />
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* DESKTOP: Horizontal Metro Route (thick line + round station markers) */}
      <nav aria-label={`${topic.title} route stops`} className="hidden md:block pt-2 pb-1">
        <ol className="flex items-start">
          {stops.map((stop, idx) => {
            const isActive = stop.key === currentKey;
            const hasNext = idx < stops.length - 1;
            const segmentFilled = stop.done;
            return (
              <li key={stop.key} className={`flex items-start ${hasNext ? 'flex-1' : 'shrink-0'}`}>
                <button
                  type="button"
                  onClick={() => setActiveStopKey(stop.key)}
                  aria-current={isActive ? 'step' : undefined}
                  aria-label={`Stop ${stop.number}: ${stop.label}, ${stop.done ? 'completed' : stop.statusText}`}
                  className="group flex flex-col items-start text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0072CE] rounded-lg pr-3"
                >
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 motion-reduce:transition-none ${
                      stop.done
                        ? 'text-white border-[4px]'
                        : isActive
                          ? 'bg-[#F3F6FB] dark:bg-[#101A30] border-[5px] scale-110'
                          : 'bg-[#F3F6FB] dark:bg-[#101A30] border-[4px] border-[#14213D]/25 dark:border-[#EEF2FA]/25 group-hover:border-[#14213D]/50 dark:group-hover:border-[#EEF2FA]/50'
                    }`}
                    style={
                      stop.done
                        ? { backgroundColor: lineColor, borderColor: lineColor }
                        : isActive
                          ? { borderColor: lineColor }
                          : undefined
                    }
                  >
                    {stop.done ? (
                      <Check className="w-4 h-4 stroke-[3]" />
                    ) : isActive ? (
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: lineColor }}
                      />
                    ) : (
                      <span className="text-xs font-extrabold text-[#14213D]/50 dark:text-[#EEF2FA]/50">
                        {stop.number}
                      </span>
                    )}
                  </span>

                  <span
                    className={`mt-3 text-sm font-extrabold leading-tight ${
                      isActive || stop.done
                        ? 'text-[#14213D] dark:text-[#EEF2FA]'
                        : 'text-[#14213D]/55 dark:text-[#EEF2FA]/55'
                    }`}
                  >
                    {stop.label}
                  </span>
                  <span className="mt-0.5 text-xs font-medium text-[#14213D]/60 dark:text-[#EEF2FA]/60 whitespace-nowrap">
                    {stop.statusText}
                  </span>
                </button>

                {hasNext && (
                  <div
                    className="flex-1 h-[6px] mt-[15px] mr-3 rounded-full bg-[#14213D]/15 dark:bg-[#EEF2FA]/15 overflow-hidden"
                    aria-hidden="true"
                  >
                    <div
                      className="h-full w-full origin-left transition-transform duration-700 ease-out motion-reduce:transition-none rounded-full"
                      style={{
                        backgroundColor: lineColor,
                        transform: segmentFilled ? 'scaleX(1)' : 'scaleX(0)',
                      }}
                    />
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      {/* DESKTOP: Only the current stop expanded below the route */}
      <section
        aria-live="polite"
        className="hidden md:block pt-2 pl-6 border-l-[6px]"
        style={{ borderColor: lineColor }}
      >
        {renderStopContent(currentKey)}
      </section>

      {/* MOBILE: Vertical Metro Route — only the current stop expanded inline */}
      <nav aria-label={`${topic.title} route stops`} className="md:hidden">
        <ol className="flex flex-col">
          {stops.map((stop, idx) => {
            const isActive = stop.key === currentKey;
            const hasNext = idx < stops.length - 1;
            const segmentFilled = stop.done;

            return (
              <li key={stop.key} className="flex items-stretch gap-4">
                {/* Left vertical track + round station marker */}
                <div className="flex flex-col items-center shrink-0 w-9">
                  <button
                    type="button"
                    onClick={() => setActiveStopKey(stop.key)}
                    aria-current={isActive ? 'step' : undefined}
                    aria-label={`Stop ${stop.number}: ${stop.label}, ${stop.done ? 'completed' : stop.statusText}`}
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0072CE] ${
                      stop.done
                        ? 'text-white border-[4px]'
                        : isActive
                          ? 'bg-[#F3F6FB] dark:bg-[#101A30] border-[5px] scale-105'
                          : 'bg-[#F3F6FB] dark:bg-[#101A30] border-[4px] border-[#14213D]/25 dark:border-[#EEF2FA]/25'
                    }`}
                    style={
                      stop.done
                        ? { backgroundColor: lineColor, borderColor: lineColor }
                        : isActive
                          ? { borderColor: lineColor }
                          : undefined
                    }
                  >
                    {stop.done ? (
                      <Check className="w-4 h-4 stroke-[3]" />
                    ) : isActive ? (
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: lineColor }}
                      />
                    ) : (
                      <span className="text-xs font-extrabold text-[#14213D]/50 dark:text-[#EEF2FA]/50">
                        {stop.number}
                      </span>
                    )}
                  </button>

                  {hasNext && (
                    <div
                      className="w-[6px] flex-1 min-h-[36px] my-1 rounded-full bg-[#14213D]/15 dark:bg-[#EEF2FA]/15 overflow-hidden"
                      aria-hidden="true"
                    >
                      <div
                        className="w-full h-full origin-top transition-transform duration-700 ease-out motion-reduce:transition-none rounded-full"
                        style={{
                          backgroundColor: lineColor,
                          transform: segmentFilled ? 'scaleY(1)' : 'scaleY(0)',
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* Right column: station header + expanded content only if current */}
                <div className="flex-1 min-w-0 pb-7 text-left">
                  <button
                    type="button"
                    onClick={() => setActiveStopKey(stop.key)}
                    className="text-left focus:outline-none focus-visible:underline"
                  >
                    <div
                      className={`text-base font-extrabold leading-tight ${
                        isActive || stop.done
                          ? 'text-[#14213D] dark:text-[#EEF2FA]'
                          : 'text-[#14213D]/55 dark:text-[#EEF2FA]/55'
                      }`}
                    >
                      {stop.label}
                    </div>
                    <div className="text-xs font-medium text-[#14213D]/60 dark:text-[#EEF2FA]/60 mt-0.5">
                      {stop.statusText}
                    </div>
                  </button>

                  {isActive && (
                    <div className="mt-5" aria-live="polite">
                      {renderStopContent(stop.key)}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </nav>

      <ReportMistakeModal
        targetType={reportTarget || 'lesson'}
        topicSlug={slug}
        open={Boolean(reportTarget)}
        onClose={() => setReportTarget(null)}
      />

      <SolveFeedbackModal
        question={solveQuestion}
        open={Boolean(solveQuestion)}
        onClose={() => setSolveQuestion(null)}
        onSubmit={submitSolve}
        allowRevision
      />
    </div>
  );
}
