import { useEffect, useState } from 'react';
import {
  Code2,
  Copy,
  Check,
  RotateCcw,
  Lightbulb,
  ExternalLink,
  X,
} from 'lucide-react';

const DRAFT_PREFIX = 'dsa_quest_editor_draft_';

const TOPIC_APPROACH_HINTS = {
  'language-basics': 'Break the problem into input -> loop/condition -> output. Check int vs long long before doing math.',
  complexity: 'Aim to replace any nested O(n²) loop with a single O(n) pass using running state or counts.',
  maths: 'Watch for integer overflow (use 1LL *), negative inputs, and √n / Euclid GCD shortcuts.',
  arrays: 'Try a single-pass running variable (min/max/sum) first. Check empty and single-element edge cases.',
  strings: 'Use freq[26] for lowercase letters, l/r pointers for palindromes, and += instead of s = s + c.',
  sorting: 'Sort first in O(n log n) so duplicates sit adjacent and ends hold min/max. Keep original indices in pairs if needed.',
  searching: 'Check if the array is sorted or has a monotonic yes/no boundary. Always use mid = l + (r - l) / 2.',
  hashing: 'As you scan, ask your unordered_map/unordered_set: "Have I already seen the complement I need?"',
  'two-pointers': 'Sort if needed, then move left/right inward (or read/write in place) so each index is visited once.',
  'sliding-window': 'Expand right to include items; use a while loop to shrink left whenever the window breaks the rule.',
  'prefix-sums': 'Build pref[n+1] for O(1) range sums. With negative numbers, combine running sum with a hash map seeded at {0: 1}.',
  recursion: 'Write the base case first, define what the smaller recursive call returns, then combine.',
  'linked-lists': 'Use a dummy head node for edge cases, save next before rewiring pointers, and check fast && fast->next.',
  stacks: 'Think LIFO: push unresolved indices/brackets and pop when a matching or greater item arrives.',
  queues: 'Snapshot q.size() before processing each BFS level. Read q.front() before calling q.pop().',
  trees: 'Start with if (!root). Ask what left subtree returns, what right returns, and combine at the current node.',
  bst: 'Use Left < Root < Right to prune half the tree. Pass (lo, hi) long long bounds for validation.',
  heaps: 'Default C++ priority_queue is a MAX-heap. Keep a size-k min-heap for k largest elements.',
  backtracking: 'Follow Choose -> Explore -> Undo (pop_back()). Sort and skip duplicate siblings to prune.',
  greedy: 'Sort by end time or best ratio, take the safe local choice, and test a 3-element counterexample.',
  intervals: 'Sort intervals by start (merge) or end (non-overlapping). Use max(prevEnd, curEnd) when merging.',
  graphs: 'Build an adjacency list and mark nodes visited WHEN pushing to the BFS queue, never when popping.',
  'union-find': 'Use path compression in find() and always unite find(a) with find(b), never raw a and b.',
  'dynamic-programming': 'State what dp[i] means in plain English, write base cases, try memoization first, then tabulate.',
  tries: 'Walk one edge per character c - \'a\'. Check isEnd in search(), skip it in startsWith().',
  'bit-manipulation': 'Remember a ^ a == 0, n & (n - 1) clears the lowest 1-bit, and wrap bitwise ops in parentheses.',
  'segment-fenwick-trees': 'Use 1-based indexing for Fenwick Tree so i += i & -i and i -= i & -i terminate cleanly.',
};

function getStarterTemplate(lang, title) {
  const safeTitle = title || 'Solution';
  if (lang === 'js') {
    return `// ${safeTitle}\nfunction solve(input) {\n  // Write your approach here\n  return null;\n}\n`;
  }
  if (lang === 'py') {
    return `# ${safeTitle}\ndef solve(nums):\n    # Write your approach here\n    pass\n`;
  }
  return `// ${safeTitle} (C++17)\n#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n  // Write your solution here\n};\n\nint main() {\n  ios::sync_with_stdio(false);\n  cin.tie(nullptr);\n  return 0;\n}\n`;
}

export default function InlineCodeEditor({ question, onClose }) {
  const [lang, setLang] = useState('cpp');
  const [code, setCode] = useState('');
  const [hintLevel, setHintLevel] = useState(0);
  const [copied, setCopied] = useState(false);

  const storageKey = `${DRAFT_PREFIX}${question._id}_${lang}`;

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      setCode(saved !== null ? saved : getStarterTemplate(lang, question.title));
    } catch {
      setCode(getStarterTemplate(lang, question.title));
    }
  }, [storageKey, lang, question.title]);

  const handleChange = (val) => {
    setCode(val);
    try {
      localStorage.setItem(storageKey, val);
    } catch {
      // ignore storage quota errors
    }
  };

  // Support Tab key inserting 2 spaces like VS Code
  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const next = code.slice(0, start) + '  ' + code.slice(end);
      handleChange(next);
      requestAnimationFrame(() => {
        e.target.selectionStart = e.target.selectionEnd = start + 2;
      });
    }
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  const handleReset = () => {
    const template = getStarterTemplate(lang, question.title);
    handleChange(template);
  };

  const lines = code.split('\n').length;
  const lineNumbers = Array.from({ length: Math.max(lines, 10) }, (_, i) => i + 1);
  const ext = lang === 'cpp' ? 'cpp' : lang === 'js' ? 'js' : 'py';
  const hint1 = question.hint || 'Start by writing down the brute-force approach and one small dry-run example.';
  const hint2 = TOPIC_APPROACH_HINTS[question.topicSlug] || 'Look for repeated work you can remove with sorting, hashing, or two pointers.';

  return (
    <div className="mt-3 rounded-2xl overflow-hidden border-2 border-[#3C3C3C] bg-[#1E1E1E] text-[#D4D4D4] shadow-md font-nunito">
      {/* VS Code-style title & tab bar */}
      <div className="bg-[#252526] border-b border-[#3C3C3C] px-3 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-t bg-[#1E1E1E] border border-b-0 border-[#3C3C3C] text-[11px] font-mono text-[#E6E6E6] truncate">
            <Code2 className="w-3.5 h-3.5 text-[#569CD6] shrink-0" />
            {question.leetcodeSlug || 'solution'}.{ext}
          </span>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            aria-label="Choose language"
            className="rounded bg-[#3C3C3C] text-[#EAEAEA] text-[11px] font-bold px-2 py-1 focus:outline-none"
          >
            <option value="cpp">C++17</option>
            <option value="js">JavaScript</option>
            <option value="py">Python</option>
          </select>

          <button
            type="button"
            onClick={handleReset}
            title="Reset starter template"
            className="inline-flex items-center gap-1 rounded bg-[#3C3C3C] hover:bg-[#4E4E4E] text-[#EAEAEA] text-[11px] font-bold px-2 py-1"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded bg-[#2D5A3D] hover:bg-[#38704C] text-white text-[11px] font-bold px-2.5 py-1"
          >
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            {copied ? 'Copied' : 'Copy'}
          </button>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close editor"
              className="p-1 rounded hover:bg-[#3C3C3C] text-[#AAAAAA] hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Editor body with line numbers gutter */}
      <div className="flex bg-[#1E1E1E] max-h-80 overflow-y-auto">
        <div
          aria-hidden="true"
          className="select-none py-3 px-2.5 text-right font-mono text-[12px] leading-[1.6] text-[#858585] bg-[#1E1E1E] border-r border-[#2D2D2D] shrink-0"
        >
          {lineNumbers.map((n) => (
            <div key={n}>{n}</div>
          ))}
        </div>
        <textarea
          value={code}
          onChange={(e) => handleChange(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          rows={Math.max(lines, 10)}
          aria-label={`Code editor for ${question.title}`}
          className="flex-1 w-full bg-[#1E1E1E] text-[#D4D4D4] font-mono text-[12.5px] leading-[1.6] p-3 focus:outline-none resize-y min-h-[210px]"
        />
      </div>

      {/* Progressive Hints + Action Footer */}
      <div className="bg-[#252526] border-t border-[#3C3C3C] px-3.5 py-2.5 space-y-2.5">
        {hintLevel >= 1 && (
          <div className="rounded-lg bg-[#2E2A1F] border border-[#5A4B2C] px-3 py-2 text-xs text-[#F5DF9D] space-y-1">
            <div className="font-extrabold text-[#F5C542]">Hint 1 · Specific nudge</div>
            <p className="font-medium leading-relaxed">{hint1}</p>
          </div>
        )}
        {hintLevel >= 2 && (
          <div className="rounded-lg bg-[#1F2D24] border border-[#365C43] px-3 py-2 text-xs text-[#C7EBD0] space-y-1">
            <div className="font-extrabold text-[#7CC28B]">Hint 2 · Topic pattern</div>
            <p className="font-medium leading-relaxed">{hint2}</p>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-2">
            {hintLevel < 2 ? (
              <button
                type="button"
                onClick={() => setHintLevel((lvl) => lvl + 1)}
                className="inline-flex items-center gap-1 rounded-lg bg-[#B84A24] hover:bg-[#9D3D1C] text-white font-extrabold px-3 py-1.5"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                {hintLevel === 0 ? 'Need a hint?' : 'Show pattern hint'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setHintLevel(0)}
                className="text-[#CCCCCC] hover:text-white font-bold"
              >
                Hide hints
              </button>
            )}
            <span className="text-[#9E9E9E] font-medium hidden sm:inline">
              Draft auto-saved locally · Tab inserts spaces
            </span>
          </div>

          <a
            href={question.leetcodeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-bold text-[#7CC4FA] hover:underline"
          >
            Copy &amp; run on LeetCode
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
