import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Flag,
  Save,
  CheckCircle2,
  Download,
  Printer,
  ExternalLink,
} from 'lucide-react';
import { apiRequest } from '../api/client.js';
import {
  getOfflineCardBySlug,
  saveCardsOffline,
  updateOfflineCardNote,
} from '../offline/cardStore.js';
import { useAuth } from '../context/AuthContext.jsx';
import ReportMistakeModal from '../components/ReportMistakeModal.jsx';
import {
  buildRevisionMarkdown,
  downloadMarkdownFile,
} from '../utils/exportRevisionCard.js';

function renderInlineCode(text) {
  if (!text) return null;
  const parts = String(text).split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={i}
          className="font-mono text-[0.86em] px-1.5 py-0.5 rounded bg-[#F4E7D5] text-[#2A2118] border border-[#E0CAAE]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-extrabold text-[#231A12]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export default function CardDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { setStreak, isOffline } = useAuth();
  const [card, setCard] = useState(null);
  const [note, setNote] = useState('');
  const [savingNote, setSavingNote] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const [revMsg, setRevMsg] = useState('');
  const [reportOpen, setReportOpen] = useState(false);

  useEffect(() => {
    (async () => {
      const cached = await getOfflineCardBySlug(slug);
      if (cached) {
        setCard(cached);
        setNote(cached.whatILearned || cached.revisionCard?.defaultTakeaway || '');
      }
      if (navigator.onLine) {
        try {
          const res = await apiRequest(`/topics/${slug}`);
          const normalized = {
            slug: res.topic.slug,
            title: res.topic.title,
            order: res.topic.order,
            stage: res.topic.stage,
            shortTagline: res.topic.shortTagline,
            revisionCard: res.topic.revisionCard,
            lesson: res.topic.lesson,
            questions: res.questions || [],
            whatILearned: res.whatILearned,
            revisionSolvedAfter3Days: res.mastery?.revisionDone,
          };
          setCard(normalized);
          setNote(res.whatILearned || res.topic.revisionCard?.defaultTakeaway || '');
          await saveCardsOffline([normalized]);
        } catch {
          // Offline fallback already loaded
        }
      }
    })();
  }, [slug]);

  if (!card) {
    return (
      <div className="py-12 text-center text-sm font-bold text-[#6B5340]">
        Loading complete revision edition...
      </div>
    );
  }

  const saveNote = async () => {
    setSavingNote(true);
    setSavedMsg('');
    try {
      await updateOfflineCardNote(slug, note);
      if (navigator.onLine) {
        await apiRequest(`/topics/${slug}/card`, {
          method: 'PATCH',
          body: JSON.stringify({ whatILearned: note }),
        });
      }
      setSavedMsg(isOffline ? 'Saved offline on this device!' : 'Saved!');
      setTimeout(() => setSavedMsg(''), 2500);
    } finally {
      setSavingNote(false);
    }
  };

  const markRevised = async () => {
    const res = await apiRequest(`/topics/${slug}/revision-done`, { method: 'POST' });
    setRevMsg(res.message);
    if (res.streak) setStreak(res.streak);
    if (res.qualifiedFor3DayRule) {
      setCard((prev) => ({ ...prev, revisionSolvedAfter3Days: true }));
    }
  };

  const handleDownloadMd = () => {
    const md = buildRevisionMarkdown(card, note);
    downloadMarkdownFile(`${card.slug}-complete-revision.md`, md);
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const rc = card.revisionCard || {};
  const sections = card.lesson?.sections || [];
  const questions = card.questions || [];
  const issueNo = String(card.order || 1).padStart(2, '0');

  return (
    <div className="space-y-4 font-nunito text-[#231A12]">
      {/* Top utility row (hidden when printing PDF) */}
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <button
          onClick={() => navigate('/cards')}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#5F4938] hover:text-[#231A12]"
        >
          <ArrowLeft className="w-4 h-4" />
          All Editions
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadMd}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#234D33] hover:bg-[#1B3D28] text-white text-xs font-extrabold px-3 py-2 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Download .md
          </button>
          <button
            type="button"
            onClick={handlePrintPdf}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F2E5D3] hover:bg-[#E7D4BA] border border-[#DAC1A2] text-[#231A12] text-xs font-extrabold px-3 py-2 transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            Print / Save PDF
          </button>
          <button
            onClick={() => navigate(`/flashcards/${slug}`)}
            className="text-xs font-extrabold text-[#B84A24] hover:underline px-1"
          >
            Seed cards
          </button>
          <button
            onClick={() => setReportOpen(true)}
            disabled={isOffline}
            className="text-xs font-bold text-[#5F4938] hover:text-[#B84A24] inline-flex items-center gap-1 disabled:opacity-40"
          >
            <Flag className="w-3.5 h-3.5" />
            Report
          </button>
        </div>
      </div>

      {/* Newspaper Complete Revision Edition */}
      <article className="bg-[#FFFDF9] border border-[#D9C7AE] shadow-sm rounded-sm px-5 sm:px-8 py-6 sm:py-8 space-y-8 print:shadow-none print:border-0 print:px-0">
        {/* Masthead */}
        <header className="text-center border-t-4 border-b-2 border-[#231A12] py-4 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#5F4938] border-b border-[#E6D5BE] pb-2">
            <span>Issue No. {issueNo}</span>
            <span>{card.stage} Shelf</span>
            <span>{isOffline ? 'Offline Copy' : 'Complete Edition'}</span>
          </div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#B84A24] pt-1">
            The DSA Gazette
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#231A12]">
            {card.title}
          </h1>
          {card.shortTagline && (
            <p className="text-xs font-semibold text-[#5F4938]">{card.shortTagline}</p>
          )}
        </header>

        {/* Page 1 Spread: 2-Column Core Revision Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-0">
          {/* Left Column */}
          <div className="space-y-6 md:pr-7 md:border-r md:border-[#D9C7AE]">
            <section className="space-y-1.5 pb-5 border-b border-[#E6D5BE]">
              <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#B84A24]">
                Key Idea
              </h2>
              <p className="text-[15px] leading-relaxed font-semibold text-[#231A12]">
                {renderInlineCode(rc.keyIdea)}
              </p>
            </section>

            <section className="space-y-1.5 pb-5 border-b border-[#E6D5BE]">
              <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#234D33]">
                Pattern to Spot
              </h2>
              <p className="text-[15px] leading-relaxed text-[#3B2F24]">
                {renderInlineCode(rc.patternToSpot)}
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#9D3D1C]">
                Common Mistakes &amp; Traps
              </h2>
              <ul className="list-disc pl-5 text-sm leading-relaxed space-y-1.5 text-[#3B2F24]">
                {(rc.commonMistakes || []).map((m) => (
                  <li key={m}>{renderInlineCode(m)}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right Column */}
          <div className="space-y-6 md:pl-7">
            {rc.cppExample && (
              <section className="space-y-2 pb-5 border-b border-[#E6D5BE]">
                <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#231A12]">
                  C++ Field Example
                </h2>
                <pre className="rounded bg-[#1E1A16] text-[#FAF4EB] p-4 text-[12.5px] leading-relaxed overflow-x-auto border border-[#3B332A]">
                  <code className="font-mono">{rc.cppExample}</code>
                </pre>
              </section>
            )}

            <section className="space-y-1.5 pb-5 border-b border-[#E6D5BE]">
              <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#234D33]">
                Why Am I Learning This?
              </h2>
              <p className="text-[15px] leading-relaxed italic text-[#3B2F24]">
                {renderInlineCode(rc.whyLearning)}
              </p>
            </section>

            <section className="space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#5F4938]">
                  Reader&apos;s Note · What I Learned
                </h2>
                {savedMsg && (
                  <span className="text-xs font-extrabold text-[#234D33]">{savedMsg}</span>
                )}
              </div>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Write one sentence in your own words..."
                className="w-full rounded border border-[#D9C7AE] bg-[#F7EFE2] p-3 text-sm text-[#231A12] focus:outline-none focus:ring-2 focus:ring-[#B84A24]"
              />
              <button
                onClick={saveNote}
                disabled={savingNote}
                className="btn-secondary text-xs py-2 print:hidden"
              >
                <Save className="w-3.5 h-3.5" />
                {savingNote ? 'Saving...' : 'Save note'}
              </button>
            </section>
          </div>
        </div>

        {/* Page 2 Spread: Complete Topic Notes & Subtopics (all sections!) */}
        {sections.length > 0 && (
          <section className="pt-6 border-t-2 border-[#231A12] space-y-5">
            <div className="text-center space-y-1">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#B84A24]">
                Full Reference Supplement
              </p>
              <h2 className="text-xl font-extrabold text-[#231A12]">
                Everything You Need to Know · {card.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {sections.map((sec, idx) => (
                <div
                  key={sec.heading + idx}
                  className="rounded border border-[#E0CCB2] bg-[#FAF5EC] p-4 space-y-2 break-inside-avoid"
                >
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#234D33] border-b border-[#E6D5BE] pb-1.5">
                    {sec.heading}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-[#2F241B] whitespace-pre-line font-medium">
                    {renderInlineCode(sec.body)}
                  </p>
                  {sec.codeCpp && (
                    <pre className="rounded bg-[#1E1A16] text-[#FAF4EB] p-3 text-[11.5px] leading-relaxed overflow-x-auto">
                      <code className="font-mono">{sec.codeCpp}</code>
                    </pre>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Page 3 Spread: Practice Index (all LeetCode questions for this topic!) */}
        {questions.length > 0 && (
          <section className="pt-6 border-t border-[#D9C7AE] space-y-3">
            <h2 className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#231A12]">
              Complete Practice Index ({questions.length} LeetCode Problems)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b-2 border-[#231A12] uppercase tracking-wider text-[#5F4938]">
                    <th className="py-2 pr-3">#</th>
                    <th className="py-2 pr-3">Problem</th>
                    <th className="py-2 pr-3">Difficulty</th>
                    <th className="py-2 pr-3">Acceptance</th>
                    <th className="py-2 print:hidden">Link</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE3D0]">
                  {questions.map((q, i) => (
                    <tr key={q._id || q.leetcodeSlug}>
                      <td className="py-2 pr-3 font-bold text-[#5F4938]">{i + 1}</td>
                      <td className="py-2 pr-3 font-extrabold text-[#231A12]">{q.title}</td>
                      <td className="py-2 pr-3 font-bold">{q.difficulty}</td>
                      <td className="py-2 pr-3 font-mono">{q.acceptanceRate}%</td>
                      <td className="py-2 print:hidden">
                        <a
                          href={q.leetcodeUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-[#234D33] hover:underline"
                        >
                          Open <ExternalLink className="w-3 h-3" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Footer Action Bar */}
        <footer className="pt-5 border-t-2 border-[#231A12] flex flex-col sm:flex-row sm:items-center justify-between gap-3 print:hidden">
          <div className="text-xs font-semibold text-[#5F4938]">
            {revMsg ||
              (card.revisionSolvedAfter3Days
                ? '3-day revision check complete for this edition.'
                : 'Mark revised once you have reviewed the full edition.')}
          </div>
          <button
            onClick={markRevised}
            disabled={isOffline}
            className="btn-primary text-sm py-3 px-6 shrink-0"
          >
            <CheckCircle2 className="w-4 h-4" />
            {card.revisionSolvedAfter3Days ? 'Revised again' : 'Mark revision done'}
          </button>
        </footer>
      </article>

      <ReportMistakeModal
        targetType="card"
        topicSlug={slug}
        open={reportOpen}
        onClose={() => setReportOpen(false)}
      />
    </div>
  );
}
