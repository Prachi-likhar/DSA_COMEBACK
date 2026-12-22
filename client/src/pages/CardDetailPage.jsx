import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Flag, Save, CheckCircle2 } from 'lucide-react';
import { apiRequest } from '../api/client.js';
import {
  getOfflineCardBySlug,
  saveCardsOffline,
  updateOfflineCardNote,
} from '../offline/cardStore.js';
import { useAuth } from '../context/AuthContext.jsx';
import ReportMistakeModal from '../components/ReportMistakeModal.jsx';

function renderInlineCode(text) {
  if (!text) return null;
  const parts = String(text).split(/(`[^`]+`)/g);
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
            revisionCard: res.topic.revisionCard,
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
        Loading revision edition...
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

  const rc = card.revisionCard || {};
  const issueNo = String(card.order || 1).padStart(2, '0');

  return (
    <div className="space-y-4 font-nunito text-[#2A2118]">
      {/* Top utility row */}
      <div className="flex items-center justify-between gap-2">
        <button
          onClick={() => navigate('/cards')}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6B5340] hover:text-[#2A2118]"
        >
          <ArrowLeft className="w-4 h-4" />
          All Cards
        </button>
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(`/flashcards/${slug}`)}
            className="text-xs font-extrabold text-[#C45B33] hover:underline"
          >
            Seed flashcards
          </button>
          <button
            onClick={() => setReportOpen(true)}
            disabled={isOffline}
            className="text-xs font-bold text-[#6B5340] hover:text-[#C45B33] inline-flex items-center gap-1 disabled:opacity-40"
          >
            <Flag className="w-3.5 h-3.5" />
            Report a mistake
          </button>
        </div>
      </div>

      {/* Newspaper Revision Sheet */}
      <article className="bg-[#FFFDF9] border border-[#D9C7AE] shadow-sm rounded-sm px-5 sm:px-8 py-6 sm:py-8 space-y-6">
        {/* Masthead */}
        <header className="text-center border-t-4 border-b-2 border-[#2A2118] py-4 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#6B5340] border-b border-[#E6D5BE] pb-2">
            <span>Issue No. {issueNo}</span>
            <span>{card.stage} Shelf</span>
            <span>{isOffline ? 'Offline Copy' : 'Revision Edition'}</span>
          </div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#C45B33] pt-1">
            The DSA Gazette
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#2A2118]">
            {card.title}
          </h1>
        </header>

        {/* Two-column newspaper body on desktop, single column on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-0">
          {/* Left Column */}
          <div className="space-y-6 md:pr-7 md:border-r md:border-[#D9C7AE]">
            <section className="space-y-1.5 pb-5 border-b border-[#E6D5BE]">
              <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#C45B33]">
                Key Idea
              </h2>
              <p className="text-[15px] leading-relaxed font-semibold text-[#2A2118]">
                {renderInlineCode(rc.keyIdea)}
              </p>
            </section>

            <section className="space-y-1.5 pb-5 border-b border-[#E6D5BE]">
              <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#2D5A3D]">
                Pattern to Spot
              </h2>
              <p className="text-[15px] leading-relaxed text-[#3B2F24]">
                {renderInlineCode(rc.patternToSpot)}
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#B83D1F]">
                Common Mistakes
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
                <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#2A2118]">
                  C++ Field Example
                </h2>
                <pre className="rounded bg-[#1E1A16] text-[#FAF4EB] p-4 text-[12.5px] leading-relaxed overflow-x-auto border border-[#3B332A]">
                  <code className="font-mono">{rc.cppExample}</code>
                </pre>
              </section>
            )}

            <section className="space-y-1.5 pb-5 border-b border-[#E6D5BE]">
              <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#2D5A3D]">
                Why Am I Learning This?
              </h2>
              <p className="text-[15px] leading-relaxed italic text-[#3B2F24]">
                {renderInlineCode(rc.whyLearning)}
              </p>
            </section>

            <section className="space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#6B5340]">
                  Reader&apos;s Note · What I Learned
                </h2>
                {savedMsg && (
                  <span className="text-xs font-extrabold text-[#2D5A3D]">{savedMsg}</span>
                )}
              </div>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Write one sentence in your own words..."
                className="w-full rounded border border-[#D9C7AE] bg-[#FBF4EA] p-3 text-sm text-[#2A2118] focus:outline-none focus:ring-2 focus:ring-[#C45B33]"
              />
              <button
                onClick={saveNote}
                disabled={savingNote}
                className="btn-secondary text-xs py-2"
              >
                <Save className="w-3.5 h-3.5" />
                {savingNote ? 'Saving...' : 'Save note'}
              </button>
            </section>
          </div>
        </div>

        {/* Footer Action Bar */}
        <footer className="pt-5 border-t-2 border-[#2A2118] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs font-semibold text-[#6B5340]">
            {revMsg ||
              (card.revisionSolvedAfter3Days
                ? '3-day revision check complete for this edition.'
                : 'Mark revised once you have reviewed both columns.')}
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
