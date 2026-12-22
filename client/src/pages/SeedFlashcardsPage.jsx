import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, RotateCcw, Check } from 'lucide-react';
import { apiRequest } from '../api/client.js';
import { getOfflineCardBySlug } from '../offline/cardStore.js';

function buildSeedCardsFromTopic(topic, whatILearned = '') {
  const rc = topic?.revisionCard;
  if (!rc) return [];
  const cards = [];

  if (rc.keyIdea) {
    cards.push({
      id: `${topic.slug}-key-idea`,
      variety: 'Key Idea',
      question: `What is the key idea behind ${topic.title}?`,
      answer: rc.keyIdea,
    });
  }
  if (rc.patternToSpot) {
    cards.push({
      id: `${topic.slug}-pattern`,
      variety: 'Pattern',
      question: `What pattern should you spot for ${topic.title} problems?`,
      answer: rc.patternToSpot,
    });
  }
  if (Array.isArray(rc.commonMistakes)) {
    rc.commonMistakes.forEach((mistake, idx) => {
      cards.push({
        id: `${topic.slug}-mistake-${idx}`,
        variety: 'Common Mistake',
        question: `Watch out: what is common mistake #${idx + 1} in ${topic.title}?`,
        answer: mistake,
      });
    });
  }
  if (rc.whyLearning) {
    cards.push({
      id: `${topic.slug}-why`,
      variety: 'Why It Matters',
      question: `Why am I learning ${topic.title}?`,
      answer: rc.whyLearning,
    });
  }
  if (whatILearned) {
    cards.push({
      id: `${topic.slug}-learned`,
      variety: 'My Note',
      question: `What was your own takeaway for ${topic.title}?`,
      answer: whatILearned,
    });
  }

  return cards;
}

export default function SeedFlashcardsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [topicTitle, setTopicTitle] = useState('');
  const [queue, setQueue] = useState([]);
  const [masteredCount, setMasteredCount] = useState(0);
  const [totalCards, setTotalCards] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const cached = await getOfflineCardBySlug(slug);
      if (cached && !cancelled) {
        setTopicTitle(cached.title);
        const built = buildSeedCardsFromTopic(cached, cached.whatILearned);
        setQueue(built);
        setTotalCards(built.length);
      }

      if (navigator.onLine) {
        try {
          const res = await apiRequest(`/topics/${slug}`);
          if (cancelled) return;
          setTopicTitle(res.topic.title);
          const built = buildSeedCardsFromTopic(res.topic, res.whatILearned);
          setQueue(built);
          setTotalCards(built.length);
        } catch {
          // Keep offline copy if loaded
        }
      }
      if (!cancelled) setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const current = queue[0] || null;

  const handleFlip = () => setFlipped((f) => !f);

  const handleKeyDown = (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      handleFlip();
    }
  };

  const handleGotIt = () => {
    setFlipped(false);
    setMasteredCount((c) => c + 1);
    setQueue((prev) => prev.slice(1));
  };

  const handleReviseAgain = () => {
    setFlipped(false);
    setQueue((prev) => {
      if (prev.length <= 1) return prev;
      const [head, ...rest] = prev;
      // Missed cards return sooner (2 positions ahead)
      const insertAt = Math.min(2, rest.length);
      const next = [...rest];
      next.splice(insertAt, 0, head);
      return next;
    });
  };

  const restart = () => {
    window.location.reload();
  };

  return (
    <div className="max-w-lg mx-auto space-y-6 font-nunito text-[#1B3B2B]">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#4A6656] hover:text-[#1B3B2B]"
        >
          <ArrowLeft className="w-4 h-4" />
          Greenhouse
        </button>
        <button
          type="button"
          onClick={() => navigate(`/cards/${slug}`)}
          className="text-xs font-extrabold text-[#B35B3A] hover:underline"
        >
          Open revision page
        </button>
      </div>

      <header className="space-y-1">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#3E7C4D]">
          Seed Packet Flashcards
        </p>
        <h1 className="text-2xl font-extrabold">{topicTitle || slug}</h1>
        <p className="text-xs font-bold text-[#4A6656]">
          {masteredCount} of {totalCards} packets sorted · Tap card or press Space/Enter to flip
        </p>
      </header>

      {loading ? (
        <p className="text-sm font-semibold text-[#4A6656] py-10">Opening seed packets...</p>
      ) : !current ? (
        <div className="rounded-2xl bg-[#FFFFFF] border-2 border-[#D9E4D3] p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#3E7C4D] text-white flex items-center justify-center mx-auto">
            <Check className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-extrabold">All seed packets reviewed</h2>
          <p className="text-sm text-[#4A6656]">
            Nice work — every card for {topicTitle} is sorted.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={restart}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#C8D8C0] bg-[#ECF3E8] px-4 py-2.5 text-sm font-extrabold text-[#1B3B2B]"
            >
              <RotateCcw className="w-4 h-4" />
              Go again
            </button>
            <button
              type="button"
              onClick={() => navigate(`/topics/${slug}`)}
              className="rounded-xl bg-[#3E7C4D] text-white px-5 py-2.5 text-sm font-extrabold"
            >
              Back to topic
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Seed Packet Card */}
          <div
            role="button"
            tabIndex={0}
            aria-pressed={flipped}
            aria-label={flipped ? 'Seed packet answer. Press to show question.' : 'Seed packet question. Press to flip for answer.'}
            onClick={handleFlip}
            onKeyDown={handleKeyDown}
            className="w-full cursor-pointer select-none rounded-2xl bg-[#FFFFFF] border-2 border-[#C86D4B] p-3 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#3E7C4D]/40 transition-transform duration-200 motion-reduce:transition-none active:scale-[0.99]"
          >
            {/* Dashed inner packet frame */}
            <div className="rounded-xl border-2 border-dashed border-[#D8C3A5] overflow-hidden min-h-[270px] flex flex-col">
              {/* Top flat packet band */}
              <div
                className={`px-4 py-3 flex items-center justify-between text-white ${
                  flipped ? 'bg-[#3E7C4D]' : 'bg-[#C86D4B]'
                }`}
              >
                <span className="text-xs font-extrabold uppercase tracking-wider">
                  {flipped ? 'Answer' : 'Question'} · {current.variety}
                </span>
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
                  <path
                    d="M12 20V11M12 13C8 13 6 9 7 6C10 6 12 9 12 13ZM12 12C16 12 18 8 17 5C14 5 12 8 12 12Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Card Body */}
              <div className="flex-1 flex flex-col justify-center p-6 text-center space-y-3 bg-[#FCFDFB]">
                <p className="text-lg font-extrabold leading-relaxed text-[#1B3B2B]">
                  {flipped ? current.answer : current.question}
                </p>
                <p className="text-xs font-bold text-[#4A6656]">
                  {flipped ? 'Tap or press Space to see question' : 'Tap or press Space to reveal answer'}
                </p>
              </div>
            </div>
          </div>

          {/* Actions appear cleanly after flipping */}
          {flipped && (
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleReviseAgain}
                className="rounded-xl border-2 border-[#C86D4B] bg-[#FFFFFF] text-[#B35B3A] font-extrabold text-sm py-3 hover:bg-[#FAF1ED] transition-colors"
              >
                Revise again
              </button>
              <button
                type="button"
                onClick={handleGotIt}
                className="rounded-xl bg-[#3E7C4D] hover:bg-[#32673F] text-white font-extrabold text-sm py-3 transition-colors"
              >
                Got it
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
