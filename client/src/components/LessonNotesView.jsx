import { useState } from 'react';
import {
  Lightbulb,
  AlertTriangle,
  Gauge,
  Code2,
  Copy,
  Check,
  Sparkles,
  ListOrdered,
  BookOpen,
} from 'lucide-react';

function highlightRichText(text) {
  if (!text) return null;
  // Split inline `code`, **bold**, and Big-O tokens like O(n log n)
  const tokens = String(text).split(/(`[^`]+`|\*\*[^*]+\*\*|O\([^)]+\))/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith('`') && tok.endsWith('`')) {
      return (
        <code
          key={i}
          className="font-mono text-[0.86em] font-medium px-1.5 py-0.5 rounded-md bg-[#F4E7D5] text-[#2A2118] border border-[#E0CAAE]"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    if (tok.startsWith('**') && tok.endsWith('**')) {
      return (
        <strong key={i} className="font-extrabold text-[#2A2118]">
          {tok.slice(2, -2)}
        </strong>
      );
    }
    if (tok.startsWith('O(') && tok.endsWith(')')) {
      return (
        <span
          key={i}
          className="font-mono text-[0.84em] font-semibold px-1.5 py-0.5 rounded-md bg-[#E2EFE4] text-[#214D2E] border border-[#C3DEC7]"
        >
          {tok}
        </span>
      );
    }
    return tok;
  });
}

function CopyableCode({ code }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div className="rounded-2xl overflow-hidden border border-[#2F2821] bg-[#1E1A16] shadow-sm">
      <div className="px-4 py-2 bg-[#2A241E] border-b border-[#3D342B] flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#E6D5BE]">
          <Code2 className="w-3.5 h-3.5 text-[#D98245]" />
          C++17
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#D9C7AE] hover:text-white transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-[#7CC28B]" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="p-4 text-[13px] leading-relaxed text-[#FAF4EB] overflow-x-auto">
        <code className="font-mono">{code}</code>
      </pre>
    </div>
  );
}

function classifySection(heading = '') {
  const h = heading.toLowerCase();
  if (h.includes('brute') || h.includes('exclusive study notes')) return 'a2z';
  if (h.includes('why it matters')) return 'why';
  if (h.includes('dry-run') || h.includes('dry run')) return 'dryrun';
  if (h.includes('common mistake') || h.includes('edge case')) return 'mistake';
  if (h.includes('complexity')) return 'complexity';
  if (h.includes('practice problem')) return 'practice';
  if (h.includes('revision summary')) return 'summary';
  return 'default';
}

function parseA2ZLines(body = '') {
  const lines = String(body)
    .split('\n')
    .map((l) => l.replace(/^[•\-*]\s*/, '').trim())
    .filter(Boolean);

  const cards = [];
  const extras = [];

  for (const line of lines) {
    if (/^brute:/i.test(line)) {
      cards.push({ tier: 'Brute', tone: 'amber', text: line.replace(/^brute:\s*/i, '') });
    } else if (/^better:/i.test(line)) {
      cards.push({ tier: 'Better', tone: 'terracotta', text: line.replace(/^better:\s*/i, '') });
    } else if (/^optimal:/i.test(line)) {
      cards.push({ tier: 'Optimal', tone: 'sage', text: line.replace(/^optimal:\s*/i, '') });
    } else {
      extras.push(line);
    }
  }
  return { cards, extras };
}

export default function LessonNotesView({ sections = [] }) {
  if (!sections.length) return null;

  const scrollToSection = (idx) => {
    const el = document.getElementById(`lesson-sec-${idx}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-5 font-nunito">
      {/* Quick-jump study index */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {sections.map((sec, idx) => {
          const shortTitle = sec.heading
            .replace(/^Subtopic\s+\d+\s*·\s*/i, '')
            .replace(/^\d+[A-Z]?\.\s*/, '')
            .split('—')[0]
            .split('(')[0]
            .trim();
          return (
            <button
              key={sec.heading + idx}
              type="button"
              onClick={() => scrollToSection(idx)}
              className="shrink-0 px-3 py-1.5 rounded-full text-[11px] font-extrabold bg-[#F4E7D5] hover:bg-[#EAD8C0] text-[#2A2118] border border-[#E0CAAE] transition-colors"
            >
              {shortTitle}
            </button>
          );
        })}
      </div>

      {/* Styled Study Cards */}
      <div className="space-y-4">
        {sections.map((sec, idx) => {
          const kind = classifySection(sec.heading);

          if (kind === 'a2z') {
            const { cards, extras } = parseA2ZLines(sec.body);
            const tierStyle = {
              amber: 'bg-[#FBF3E0] border-[#E4C98C] text-[#6E4D12]',
              terracotta: 'bg-[#FAF0EA] border-[#E5BFB0] text-[#8A3B1E]',
              sage: 'bg-[#E9F3EB] border-[#BBD6BF] text-[#1F4B2B]',
            };
            const badgeStyle = {
              amber: 'bg-[#D49B2A] text-white',
              terracotta: 'bg-[#C45B33] text-white',
              sage: 'bg-[#2D5A3D] text-white',
            };

            return (
              <section
                key={sec.heading + idx}
                id={`lesson-sec-${idx}`}
                className="rounded-2xl bg-[#FFFDF9] border-2 border-[#D8C3A5] p-5 space-y-4 scroll-mt-20"
              >
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#2D5A3D] text-white flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </span>
                  <h3 className="text-base font-extrabold text-[#2A2118]">{sec.heading}</h3>
                </div>

                {cards.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {cards.map((c) => (
                      <div
                        key={c.tier}
                        className={`rounded-xl border p-3.5 space-y-1.5 ${tierStyle[c.tone]}`}
                      >
                        <span
                          className={`inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full ${badgeStyle[c.tone]}`}
                        >
                          {c.tier}
                        </span>
                        <p className="text-[13px] leading-relaxed font-semibold text-[#2A2118]">
                          {highlightRichText(c.text)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {extras.length > 0 && (
                  <div className="rounded-xl bg-[#FBF4EA] border border-[#E6D5BE] p-3.5 space-y-1.5">
                    {extras.map((line, i) => (
                      <p key={i} className="text-[13.5px] leading-relaxed font-semibold text-[#2A2118]">
                        {highlightRichText(line)}
                      </p>
                    ))}
                  </div>
                )}
              </section>
            );
          }

          if (kind === 'why') {
            return (
              <section
                key={sec.heading + idx}
                id={`lesson-sec-${idx}`}
                className="rounded-2xl bg-[#EFF5EC] border border-[#C8D8C0] border-l-4 border-l-[#2D5A3D] p-5 space-y-2 scroll-mt-20"
              >
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#2D5A3D] flex items-center gap-2">
                  <Lightbulb className="w-4 h-4" />
                  {sec.heading}
                </h3>
                <p className="text-[15px] leading-relaxed font-semibold text-[#2A2118]">
                  {highlightRichText(sec.body)}
                </p>
              </section>
            );
          }

          if (kind === 'dryrun') {
            return (
              <section
                key={sec.heading + idx}
                id={`lesson-sec-${idx}`}
                className="rounded-2xl bg-[#FDF6E7] border border-[#E6CE9E] border-l-4 border-l-[#D49B2A] p-5 space-y-2.5 scroll-mt-20"
              >
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#8C6112] flex items-center gap-2">
                  <ListOrdered className="w-4 h-4" />
                  {sec.heading}
                </h3>
                <div className="rounded-xl bg-[#FFFDF9] border border-[#EAD8B5] p-3.5 font-mono text-[12.5px] leading-relaxed text-[#2A2118] whitespace-pre-line overflow-x-auto">
                  {sec.body}
                </div>
              </section>
            );
          }

          if (kind === 'mistake') {
            return (
              <section
                key={sec.heading + idx}
                id={`lesson-sec-${idx}`}
                className="rounded-2xl bg-[#FAF1ED] border border-[#E8C6B8] border-l-4 border-l-[#C45B33] p-5 space-y-2 scroll-mt-20"
              >
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#A83B1F] flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  {sec.heading}
                </h3>
                <p className="text-[14.5px] leading-relaxed font-semibold text-[#2A2118] whitespace-pre-line">
                  {highlightRichText(sec.body)}
                </p>
              </section>
            );
          }

          if (kind === 'complexity') {
            return (
              <section
                key={sec.heading + idx}
                id={`lesson-sec-${idx}`}
                className="rounded-2xl bg-[#FFFDF9] border-2 border-[#2D5A3D]/35 p-5 space-y-2 scroll-mt-20"
              >
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#2D5A3D] flex items-center gap-2">
                  <Gauge className="w-4 h-4" />
                  {sec.heading}
                </h3>
                <p className="text-[14.5px] leading-relaxed font-semibold text-[#2A2118] whitespace-pre-line">
                  {highlightRichText(sec.body)}
                </p>
              </section>
            );
          }

          if (kind === 'summary') {
            return (
              <section
                key={sec.heading + idx}
                id={`lesson-sec-${idx}`}
                className="rounded-2xl bg-[#F4E7D5] border border-[#DEC4A4] p-5 space-y-2 scroll-mt-20"
              >
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#6B4423] flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  {sec.heading}
                </h3>
                <p className="text-[14.5px] leading-relaxed font-bold text-[#2A2118] whitespace-pre-line">
                  {highlightRichText(sec.body)}
                </p>
              </section>
            );
          }

          return (
            <section
              key={sec.heading + idx}
              id={`lesson-sec-${idx}`}
              className="rounded-2xl bg-[#FFFDF9] border border-[#E6D5BE] p-5 space-y-3 scroll-mt-20"
            >
              <h3 className="text-base font-extrabold text-[#2A2118]">{sec.heading}</h3>
              <p className="text-[15px] leading-relaxed font-medium text-[#3B2F24] whitespace-pre-line">
                {highlightRichText(sec.body)}
              </p>
              {sec.codeCpp && <CopyableCode code={sec.codeCpp} />}
            </section>
          );
        })}
      </div>
    </div>
  );
}
