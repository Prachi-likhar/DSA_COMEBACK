import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Flag,
  Lightbulb,
  Compass,
  Code2,
  AlertTriangle,
  Sparkles,
  Award,
} from 'lucide-react';
import { apiRequest } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import SolveFeedbackModal from '../components/SolveFeedbackModal.jsx';
import ReportMistakeModal from '../components/ReportMistakeModal.jsx';
import {
  getRedirectRecord,
  markRedirectFeedbackDone,
} from '../utils/leetcodeRedirect.js';
import { triggerRainBloom } from '../utils/rainEvent.js';

function renderFormattedText(text) {
  if (!text) return null;
  const parts = String(text).split(/(`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={i}
          className="font-mono text-[0.86em] font-medium px-1.5 py-0.5 rounded-md bg-[#E8F0E3] text-[#1B3B2B] border border-[#CFE0C8]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

function CodeBlock({ code, label = 'C++ example' }) {
  return (
    <div className="rounded-2xl overflow-hidden border border-[#233A2E] bg-[#16261E]">
      <div className="px-4 py-2 bg-[#1D3127] border-b border-[#2A4437] flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#B6D4BE]">
        <Code2 className="w-3.5 h-3.5 text-[#7CC28B]" />
        <span>{label}</span>
      </div>
      <pre className="p-4 text-[13px] leading-relaxed text-[#F2F7F3] overflow-x-auto">
        <code className="font-mono">{code}</code>
      </pre>
    </div>
  );
}

export default function SessionPage() {
  const navigate = useNavigate();
  const { setStreak } = useAuth();
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTaskIdx, setActiveTaskIdx] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizResult, setQuizResult] = useState(null);
  const [feedbackModal, setFeedbackModal] = useState(null);
  const [nextPickNotice, setNextPickNotice] = useState('');
  const [reportTarget, setReportTarget] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = async () => {
    try {
      const d = await apiRequest('/checkin/today');
      setSession(d.session);
      if (d.streak) setStreak(d.streak);
      if (d.session?.tasks) {
        const firstOpen = d.session.tasks.findIndex((t) => !t.completed);
        setActiveTaskIdx(firstOpen >= 0 ? firstOpen : 0);

        const rec = getRedirectRecord(d.session.date);
        if (rec && !rec.feedbackDone) {
          const redirectedTask = d.session.tasks.find(
            (t) => t.id === rec.taskId && !t.completed && t.question
          );
          if (redirectedTask) {
            setFeedbackModal(redirectedTask);
          }
        }
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    const onPageShow = (event) => {
      if (event.persisted) load();
    };
    window.addEventListener('pageshow', onPageShow);
    return () => window.removeEventListener('pageshow', onPageShow);
  }, []);

  if (loading) {
    return (
      <div className="py-12 text-center text-sm font-bold text-[#4A6656]">
        Loading your session...
      </div>
    );
  }

  if (!session) {
    return (
      <div className="card p-7 text-center space-y-4">
        <p className="font-extrabold text-lg text-[#1B3B2B]">No session picked for today yet.</p>
        <button onClick={() => navigate('/checkin')} className="btn-primary">
          Choose today&apos;s time
        </button>
      </div>
    );
  }

  const completeTask = async (taskId) => {
    setBusy(true);
    try {
      const d = await apiRequest(`/checkin/task/${taskId}/complete`, { method: 'POST' });
      setSession(d.session);
      if (d.streak) setStreak(d.streak);
      setQuizResult(null);
      setQuizAnswers({});
      const nextOpen = d.session.tasks.findIndex((t) => !t.completed);
      if (nextOpen >= 0) setActiveTaskIdx(nextOpen);
    } finally {
      setBusy(false);
    }
  };

  const handleLessonDone = async (task) => {
    setBusy(true);
    try {
      await apiRequest(`/topics/${task.topicSlug}/lesson-read`, { method: 'POST' });
      await completeTask(task.id);
    } finally {
      setBusy(false);
    }
  };

  const handleQuizSubmit = async (task) => {
    setBusy(true);
    try {
      const ids = task.content.questions.map((q) => q.questionId);
      const res = await apiRequest(`/topics/${task.topicSlug}/quiz`, {
        method: 'POST',
        body: JSON.stringify({ answers: quizAnswers, questionIds: ids }),
      });
      setQuizResult(res);
      if (res.streak) setStreak(res.streak);
    } finally {
      setBusy(false);
    }
  };

  const handleQuestionFeedback = async ({ feeling, usedHints, isRevision }) => {
    const task = feedbackModal;
    const res = await apiRequest(`/questions/${task.question._id}/attempt`, {
      method: 'POST',
      body: JSON.stringify({ feeling, usedHints, isRevision }),
    });
    if (session?.date) {
      markRedirectFeedbackDone(session.date);
    }
    triggerRainBloom({ topicSlug: task.topicSlug, title: task.question.title });
    if (res.nextRecommended) {
      setNextPickNotice(
        `Next up: ${res.nextRecommended.title} (${res.nextRecommended.difficulty}) — ${res.nextReason}`
      );
    }
    await completeTask(task.id);
  };

  const task = session.tasks[activeTaskIdx];
  const isWarmAccent = task?.type === 'summary' || task?.type === 'revision';

  return (
    <div className="max-w-3xl mx-auto space-y-5 font-nunito text-[#1B3B2B]">
      {/* Top nav row */}
      <div className="flex items-center justify-between gap-2">
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#4A6656] hover:text-[#1B3B2B]"
        >
          <ArrowLeft className="w-4 h-4" />
          Greenhouse
        </button>
        <button
          onClick={() => navigate('/checkin')}
          className="text-xs font-extrabold text-[#B35B3A] hover:underline"
        >
          Change time
        </button>
      </div>

      {/* Step tracker */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {session.tasks.map((t, i) => (
          <button
            key={t.id}
            onClick={() => setActiveTaskIdx(i)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold shrink-0 inline-flex items-center gap-1.5 border transition-colors ${
              i === activeTaskIdx
                ? 'bg-[#3E7C4D] border-[#3E7C4D] text-white'
                : t.completed
                  ? 'bg-[#E2EFE4] border-[#BBD6BF] text-[#285934]'
                  : 'bg-[#FFFFFF] border-[#D9E4D3] text-[#4A6656]'
            }`}
          >
            {t.completed && <CheckCircle2 className="w-3.5 h-3.5" />}
            Step {i + 1}
          </button>
        ))}
      </div>

      {nextPickNotice && (
        <div className="rounded-xl bg-[#ECF3E8] border border-[#C8D8C0] px-4 py-3 text-xs font-bold text-[#1B3B2B]">
          {nextPickNotice}
        </div>
      )}

      {session.completed ? (
        <div className="card p-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-[#3E7C4D] text-white flex items-center justify-center mx-auto">
            <Award className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-extrabold text-[#1B3B2B]">Today&apos;s quest complete</h2>
          <p className="text-sm font-semibold text-[#4A6656] max-w-sm mx-auto">
            Your streak is safe and your progress is saved. Come back tomorrow to keep growing.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button onClick={() => navigate('/practice')} className="btn-secondary">
              Extra practice
            </button>
            <button onClick={() => navigate('/')} className="btn-primary">
              Back to greenhouse
            </button>
          </div>
        </div>
      ) : task ? (
        <article className="card overflow-hidden">
          {/* Crisp flat accent header band */}
          <div
            className={`px-6 py-5 border-b border-[#E7EFE3] ${
              isWarmAccent ? 'bg-[#FAF1ED]' : 'bg-[#EFF5EC]'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <span
                  className={`inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white ${
                    isWarmAccent ? 'bg-[#C86D4B]' : 'bg-[#3E7C4D]'
                  }`}
                >
                  {session.isComeback ? 'Comeback win' : task.type}
                </span>
                <h1 className="text-2xl font-extrabold text-[#1B3B2B] leading-snug">
                  {task.title}
                </h1>
                <p className="text-sm font-semibold text-[#4A6656]">{task.subtitle}</p>
              </div>
              {(task.type === 'lesson' || task.type === 'summary' || task.type === 'revision') && (
                <button
                  onClick={() =>
                    setReportTarget({
                      targetType: task.type === 'lesson' ? 'lesson' : 'card',
                      topicSlug: task.topicSlug,
                    })
                  }
                  className="text-xs font-bold text-[#4A6656] hover:text-[#B35B3A] inline-flex items-center gap-1 shrink-0 mt-1"
                >
                  <Flag className="w-3.5 h-3.5" />
                  Report
                </button>
              )}
            </div>
          </div>

          <div className="p-6 space-y-5">
            {task.type === 'intro' && (
              <div className="space-y-4">
                <p className="text-[15px] leading-relaxed font-medium text-[#1B3B2B]">
                  {renderFormattedText(task.content?.summary)}
                </p>
                <div className="rounded-2xl bg-[#F4F8F2] border border-[#D9E4D3] p-4 space-y-1">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#3E7C4D] flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4" />
                    Why am I learning this?
                  </div>
                  <p className="text-sm font-medium text-[#2F4F3E] leading-relaxed">
                    {renderFormattedText(task.content?.whyLearning)}
                  </p>
                </div>
                <button
                  disabled={busy}
                  onClick={() => completeTask(task.id)}
                  className="btn-primary w-full py-3.5 text-base"
                >
                  Done — keep my streak
                </button>
              </div>
            )}

            {(task.type === 'summary' || task.type === 'revision') && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-[#F4F8F2] border border-[#D9E4D3] p-4 space-y-1.5">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#3E7C4D] flex items-center gap-1.5">
                      <Lightbulb className="w-4 h-4" />
                      Key idea
                    </div>
                    <p className="text-[15px] leading-relaxed font-semibold text-[#1B3B2B]">
                      {renderFormattedText(task.content?.keyIdea)}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#FCF6F3] border border-[#EBCFC3] p-4 space-y-1.5">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#B35B3A] flex items-center gap-1.5">
                      <Compass className="w-4 h-4" />
                      Pattern to spot
                    </div>
                    <p className="text-[15px] leading-relaxed font-semibold text-[#1B3B2B]">
                      {renderFormattedText(task.content?.patternToSpot)}
                    </p>
                  </div>
                </div>

                {task.content?.cppExample && (
                  <CodeBlock code={task.content.cppExample} label="C++ quick example" />
                )}

                {task.content?.commonMistakes?.length > 0 && (
                  <div className="rounded-2xl bg-[#FCFBF7] border border-[#E5DEC9] p-4 space-y-2">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#8A6D2B] flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4" />
                      Watch out for
                    </div>
                    <ul className="list-disc pl-5 space-y-1 text-sm font-medium text-[#2F4F3E]">
                      {task.content.commonMistakes.map((m) => (
                        <li key={m}>{renderFormattedText(m)}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <button
                  disabled={busy}
                  onClick={() => completeTask(task.id)}
                  className="btn-primary w-full py-3.5 text-base"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  Got it — mark done!
                </button>
              </div>
            )}

            {task.type === 'lesson' && (
              <div className="space-y-5">
                {task.content?.sections?.map((sec) => (
                  <div key={sec.heading} className="space-y-2">
                    <h3 className="font-extrabold text-base text-[#1B3B2B]">{sec.heading}</h3>
                    <p className="text-[15px] text-[#2F4F3E] font-medium leading-relaxed whitespace-pre-line">
                      {renderFormattedText(sec.body)}
                    </p>
                    {sec.codeCpp && <CodeBlock code={sec.codeCpp} />}
                  </div>
                ))}
                <button
                  disabled={busy}
                  onClick={() => handleLessonDone(task)}
                  className="btn-primary w-full py-3.5 text-base"
                >
                  Mark lesson read & continue
                </button>
              </div>
            )}

            {task.type === 'quiz' && (
              <div className="space-y-4">
                {task.content?.questions?.map((q, qi) => {
                  const fb = quizResult?.feedback?.find((f) => f.questionId === q.questionId);
                  return (
                    <div
                      key={q.questionId}
                      className="space-y-2.5 pb-4 border-b border-[#E7EFE3] last:border-0"
                    >
                      <p className="text-[15px] font-extrabold text-[#1B3B2B]">
                        {qi + 1}. {renderFormattedText(q.prompt)}
                      </p>
                      <div className="space-y-2">
                        {q.options.map((opt, oi) => {
                          const selected = quizAnswers[q.questionId] === oi;
                          let style = selected
                            ? 'border-[#3E7C4D] bg-[#EFF5EC] text-[#1B3B2B]'
                            : 'border-[#D9E4D3] bg-[#FFFFFF] text-[#1B3B2B] hover:border-[#3E7C4D]/60';
                          if (fb) {
                            if (oi === fb.correctIndex) {
                              style = 'border-[#3E7C4D] bg-[#E2EFE4] text-[#1B3B2B]';
                            } else if (selected && !fb.isCorrect) {
                              style = 'border-[#C86D4B] bg-[#FAF1ED] text-[#1B3B2B]';
                            }
                          }
                          return (
                            <button
                              key={opt}
                              disabled={Boolean(quizResult)}
                              onClick={() =>
                                setQuizAnswers((p) => ({ ...p, [q.questionId]: oi }))
                              }
                              className={`w-full text-left rounded-xl border-2 px-4 py-2.5 text-sm font-semibold transition-colors ${style}`}
                            >
                              {renderFormattedText(opt)}
                            </button>
                          );
                        })}
                      </div>
                      {fb && (
                        <p className="text-xs font-bold text-[#2F4F3E]">
                          {fb.isCorrect ? 'Correct: ' : 'Not quite: '}
                          {fb.explanation}
                        </p>
                      )}
                    </div>
                  );
                })}

                {quizResult ? (
                  <div className="space-y-3">
                    <div className="rounded-2xl bg-[#EFF5EC] border border-[#C8D8C0] p-3.5 text-center font-extrabold text-sm text-[#1B3B2B]">
                      Score: {quizResult.score} / {quizResult.total}
                    </div>
                    <button
                      disabled={busy}
                      onClick={() => completeTask(task.id)}
                      className="btn-primary w-full py-3.5"
                    >
                      Continue
                    </button>
                  </div>
                ) : (
                  <button
                    disabled={
                      busy ||
                      Object.keys(quizAnswers).length < (task.content?.questions?.length || 0)
                    }
                    onClick={() => handleQuizSubmit(task)}
                    className="btn-primary w-full py-3.5"
                  >
                    Check answers
                  </button>
                )}
              </div>
            )}

            {(task.type === 'question' || task.type === 'challenge') && task.question && (
              <div className="space-y-4">
                <div className="rounded-2xl bg-[#F4F8F2] border border-[#D9E4D3] p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#E2EFE4] text-[#285934]">
                      {task.question.difficulty}
                    </span>
                    <span className="text-xs font-bold text-[#4A6656]">
                      {task.question.acceptanceRate}% acceptance
                    </span>
                  </div>
                  {task.question.hint && (
                    <p className="text-sm font-medium text-[#2F4F3E] inline-flex items-start gap-1.5 pt-1">
                      <Sparkles className="w-4 h-4 text-[#C86D4B] shrink-0 mt-0.5" />
                      <span>
                        <strong>Hint:</strong> {task.question.hint}
                      </span>
                    </p>
                  )}
                </div>

                <a
                  href={task.question.leetcodeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary w-full py-3.5"
                >
                  Open on LeetCode
                  <ExternalLink className="w-4 h-4" />
                </a>

                <button
                  onClick={() => setFeedbackModal(task)}
                  className="btn-primary w-full py-3.5"
                >
                  I solved it!
                </button>
              </div>
            )}
          </div>
        </article>
      ) : null}

      <SolveFeedbackModal
        question={feedbackModal?.question}
        open={Boolean(feedbackModal)}
        onClose={() => setFeedbackModal(null)}
        onSubmit={handleQuestionFeedback}
      />

      <ReportMistakeModal
        targetType={reportTarget?.targetType || 'lesson'}
        topicSlug={reportTarget?.topicSlug || ''}
        open={Boolean(reportTarget)}
        onClose={() => setReportTarget(null)}
      />
    </div>
  );
}
