import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Gauge,
  Compass,
  Code2,
  AlertTriangle,
  MessageSquare,
  Copy,
  Check,
  CalendarDays,
} from 'lucide-react';

const CONSTRAINTS = [
  { n: 'n ≤ 10', max: 'O(n!)', typical: 'Permutations, N-Queens, brute backtracking' },
  { n: 'n ≤ 20', max: 'O(2ⁿ)', typical: 'Subsets, bitmask DP, recursion' },
  { n: 'n ≤ 400', max: 'O(n³)', typical: 'Floyd-Warshall, 3D DP, triple loop' },
  { n: 'n ≤ 2×10³', max: 'O(n²)', typical: 'Nested loops, 2D DP, simple pair checks' },
  { n: 'n ≤ 10⁵', max: 'O(n log n)', typical: 'Sorting, binary search, heap, segment tree, DSU' },
  { n: 'n ≤ 10⁶', max: 'O(n)', typical: 'Two pointers, sliding window, prefix sum, hashing' },
  { n: 'n > 10⁷', max: 'O(log n) / O(1)', typical: 'Binary search on answer, math formula, bit tricks' },
];

const STL_COMPLEXITY = [
  { container: 'vector', ops: 'index O(1) · push_back O(1) amort. · insert/erase mid O(n)' },
  { container: 'string', ops: 'push_back/+= O(1) amort. · substr O(k) · s = s + c in loop is O(n²)' },
  { container: 'unordered_map / set', ops: 'insert/find/erase O(1) avg · worst case O(n)' },
  { container: 'map / set (ordered)', ops: 'insert/find/erase/lower_bound O(log n) guaranteed' },
  { container: 'priority_queue', ops: 'top O(1) · push/pop O(log n) · default is MAX-heap' },
  { container: 'stack / queue / deque', ops: 'push/pop/front/top O(1)' },
  { container: 'std::sort', ops: 'O(n log n) worst-case (introsort) · O(log n) stack space' },
];

const PATTERN_GUIDE = [
  { cue: 'Sorted array, pair sum, or palindrome', pattern: 'Two Pointers / Binary Search' },
  { cue: 'Minimize max / maximize min feasible value', pattern: 'Binary Search on Answer' },
  { cue: 'Contiguous subarray/substring (non-negative)', pattern: 'Sliding Window' },
  { cue: 'Subarray sum = k (with negative numbers)', pattern: 'Prefix Sum + Hash Map' },
  { cue: 'Next greater/smaller element or brackets', pattern: 'Monotonic Stack' },
  { cue: 'Top-K, K-th largest, merge K sorted', pattern: 'Heap (size k)' },
  { cue: 'Shortest path in unweighted graph / grid', pattern: 'BFS (mark visited on push)' },
  { cue: 'Shortest path with non-negative weights', pattern: 'Dijkstra (min-heap)' },
  { cue: 'Course ordering / dependency graph', pattern: 'Topological Sort (Kahn BFS)' },
  { cue: 'Dynamic connectivity / cycle in undirected graph', pattern: 'Union-Find (DSU)' },
  { cue: 'All subsets, combinations, permutations', pattern: 'Backtracking (choose -> undo)' },
  { cue: 'Min/max cost or count ways with overlaps', pattern: 'Dynamic Programming' },
  { cue: 'Dictionary prefix lookup / autocomplete', pattern: 'Trie' },
  { cue: 'Frequent point updates + range sums', pattern: 'Fenwick (BIT) / Segment Tree' },
];

const OA_CHECKLIST = [
  'Check constraints for integer overflow: products > 2×10⁹ need long long (use 1LL * a * b).',
  'Test empty input, single element, all-negative numbers, and duplicate values.',
  'Always compute mid = l + (r - l) / 2 in binary search to prevent overflow.',
  'Check map.count(key) before reading map[key] so you do not silently insert 0.',
  'Mark graph nodes visited when pushing to the BFS queue, never when popping.',
  'Never write chained comparisons (a < b < c); use a < b && b < c.',
  'Pass large vectors/strings as const T& to helper functions to avoid O(n) copies.',
  'In large OAs (10⁵+ inputs), use "\\n" instead of endl and add ios::sync_with_stdio(false); cin.tie(nullptr);.',
];

const INTERVIEW_STEPS = [
  { step: '1. Clarify', detail: 'Confirm input size, value range, negatives, duplicates, empty case, and return type.' },
  { step: '2. Brute Force', detail: 'State the simplest correct solution first with exact time & space complexity.' },
  { step: '3. Optimize', detail: 'Identify repeated work — ask if sorting, hashing, two pointers, heap, or DP removes it.' },
  { step: '4. Dry Run', detail: 'Trace one small normal example and one edge case before writing code.' },
  { step: '5. Code & Verify', detail: 'Write clean modular C++ and double-check loop bounds, overflow, and base cases.' },
];

const CPP_TEMPLATES = [
  {
    name: 'Binary Search on Answer',
    code: `long long l = lo, r = hi;
while (l < r) {
  long long mid = l + (r - l) / 2;
  if (canDo(mid)) r = mid;
  else l = mid + 1;
}
return l;`,
  },
  {
    name: 'Variable Sliding Window',
    code: `int l = 0, best = 0;
for (int r = 0; r < (int)nums.size(); r++) {
  add(nums[r]);
  while (!isValid()) remove(nums[l++]);
  best = max(best, r - l + 1);
}`,
  },
  {
    name: 'Graph BFS (mark on push)',
    code: `vector<int> vis(n, 0);
queue<int> q;
q.push(src); vis[src] = 1;
while (!q.empty()) {
  int u = q.front(); q.pop();
  for (int v : adj[u]) {
    if (!vis[v]) { vis[v] = 1; q.push(v); }
  }
}`,
  },
  {
    name: 'Dijkstra (min-heap)',
    code: `const long long INF = 1e18;
vector<long long> dist(n, INF);
priority_queue<pair<long long,int>, vector<pair<long long,int>>, greater<>> pq;
dist[src] = 0; pq.push({0, src});
while (!pq.empty()) {
  auto [d, u] = pq.top(); pq.pop();
  if (d > dist[u]) continue;
  for (auto [v, w] : adj[u]) {
    if (d + w < dist[v]) { dist[v] = d + w; pq.push({dist[v], v}); }
  }
}`,
  },
  {
    name: 'Union-Find (DSU)',
    code: `vector<int> parent(n);
iota(parent.begin(), parent.end(), 0);
function<int(int)> find = [&](int x) {
  return parent[x] == x ? x : parent[x] = find(parent[x]);
};
auto unite = [&](int a, int b) {
  a = find(a); b = find(b);
  if (a == b) return false;
  parent[a] = b; return true;
};`,
  },
  {
    name: 'Fenwick Tree (BIT, 1-indexed)',
    code: `vector<long long> bit(n + 1, 0);
auto add = [&](int i, long long d) {
  for (; i <= n; i += i & -i) bit[i] += d;
};
auto sum = [&](int i) {
  long long s = 0;
  for (; i > 0; i -= i & -i) s += bit[i];
  return s;
};`,
  },
];

const ROADMAP_WEEKS = [
  { weeks: 'Weeks 1–2', focus: 'Language Basics, Complexity, Maths, Arrays & Strings' },
  { weeks: 'Weeks 3–4', focus: 'Sorting, Searching (incl. BS on Answer), Hashing & Prefix Sums' },
  { weeks: 'Weeks 5–6', focus: 'Two Pointers, Sliding Window, Linked Lists, Stacks & Queues' },
  { weeks: 'Weeks 7–8', focus: 'Recursion, Trees, BST, Heaps & Backtracking' },
  { weeks: 'Weeks 9–10', focus: 'Greedy, Intervals, Graphs (BFS/DFS/Dijkstra/Topo) & Union-Find' },
  { weeks: 'Weeks 11–12', focus: 'Dynamic Programming, Tries, Bit Manipulation, BIT + Top MNCs Tracks & Mock Interviews' },
];

function TemplateCard({ name, code }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="rounded-xl overflow-hidden border border-[#2F2821] bg-[#1E1A16]">
      <div className="px-3.5 py-2 bg-[#2A241E] border-b border-[#3D342B] flex items-center justify-between">
        <span className="text-xs font-bold text-[#E6D5BE]">{name}</span>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(code).then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 1600);
            });
          }}
          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#D9C7AE] hover:text-white"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-[#7CC28B]" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="p-3.5 text-[12px] leading-relaxed text-[#FAF4EB] overflow-x-auto">
        <code className="font-mono">{code}</code>
      </pre>
    </div>
  );
}

export default function CheatSheetPage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 font-nunito text-[#2A2118]">
      <button
        onClick={() => navigate('/')}
        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6B5340] hover:text-[#2A2118]"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Garden
      </button>

      <header className="space-y-1.5">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#C45B33]">
          Senior Engineer Reference
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#2A2118]">
          OA &amp; Interview Cheat Sheet
        </h1>
        <p className="text-sm font-semibold text-[#6B5340] max-w-2xl">
          Everything you need on one page to pick the right complexity, recognize patterns fast, avoid hidden test-case traps, and communicate clearly in interviews.
        </p>
      </header>

      {/* 1. Constraints -> Complexity */}
      <section className="card p-5 space-y-3">
        <h2 className="text-base font-extrabold flex items-center gap-2 text-[#2D5A3D]">
          <Gauge className="w-4 h-4" />
          1. Input Size (n) → Safe Time Complexity (~1 sec budget)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-[#E6D5BE] text-xs uppercase tracking-wider text-[#6B5340]">
                <th className="py-2 pr-4">Constraint</th>
                <th className="py-2 pr-4">Max Target</th>
                <th className="py-2">Common Approach</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE3D0]">
              {CONSTRAINTS.map((row) => (
                <tr key={row.n}>
                  <td className="py-2.5 pr-4 font-mono font-semibold text-xs whitespace-nowrap">{row.n}</td>
                  <td className="py-2.5 pr-4 whitespace-nowrap">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#E2EFE4] text-[#214D2E]">
                      {row.max}
                    </span>
                  </td>
                  <td className="py-2.5 text-[#3B2F24] font-medium">{row.typical}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 2. Pattern Recognition */}
      <section className="card p-5 space-y-3">
        <h2 className="text-base font-extrabold flex items-center gap-2 text-[#C45B33]">
          <Compass className="w-4 h-4" />
          2. Prompt Clue → Pattern to Spot
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {PATTERN_GUIDE.map((item) => (
            <div
              key={item.cue}
              className="rounded-xl bg-[#FBF4EA] border border-[#E6D5BE] px-3.5 py-2.5 flex flex-col gap-0.5"
            >
              <span className="text-xs font-semibold text-[#6B5340]">{item.cue}</span>
              <span className="text-sm font-extrabold text-[#2A2118]">{item.pattern}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. C++ STL Complexity */}
      <section className="card p-5 space-y-3">
        <h2 className="text-base font-extrabold flex items-center gap-2 text-[#2A2118]">
          <Code2 className="w-4 h-4 text-[#C45B33]" />
          3. C++ STL Time Complexities
        </h2>
        <ul className="divide-y divide-[#EFE3D0] text-sm">
          {STL_COMPLEXITY.map((item) => (
            <li key={item.container} className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <code className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#F4E7D5] border border-[#E0CAAE] w-fit">
                {item.container}
              </code>
              <span className="font-medium text-[#3B2F24] text-xs sm:text-sm">{item.ops}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Hidden Test Case Checklist */}
      <section className="rounded-2xl bg-[#FAF1ED] border border-[#E8C6B8] border-l-4 border-l-[#C45B33] p-5 space-y-3">
        <h2 className="text-base font-extrabold flex items-center gap-2 text-[#A83B1F]">
          <AlertTriangle className="w-4 h-4" />
          4. Pre-Submit OA Checklist (Avoid Hidden Test Failures)
        </h2>
        <ul className="list-disc pl-5 space-y-1.5 text-sm font-semibold text-[#2A2118]">
          {OA_CHECKLIST.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>

      {/* 5. Interview Framework */}
      <section className="card p-5 space-y-3">
        <h2 className="text-base font-extrabold flex items-center gap-2 text-[#2D5A3D]">
          <MessageSquare className="w-4 h-4" />
          5. 5-Step Live Interview Framework
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
          {INTERVIEW_STEPS.map((s) => (
            <div key={s.step} className="rounded-xl bg-[#EFF5EC] border border-[#C8D8C0] p-3 space-y-1">
              <div className="text-xs font-extrabold text-[#2D5A3D]">{s.step}</div>
              <p className="text-xs font-medium text-[#2A2118] leading-snug">{s.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Copy-Ready C++17 Templates */}
      <section className="card p-5 space-y-3">
        <h2 className="text-base font-extrabold flex items-center gap-2 text-[#2A2118]">
          <Code2 className="w-4 h-4 text-[#C45B33]" />
          6. Copy-Ready C++17 Core Templates
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {CPP_TEMPLATES.map((t) => (
            <TemplateCard key={t.name} name={t.name} code={t.code} />
          ))}
        </div>
      </section>

      {/* 7. 12-Week Hiring Roadmap */}
      <section className="card p-5 space-y-3">
        <h2 className="text-base font-extrabold flex items-center gap-2 text-[#C45B33]">
          <CalendarDays className="w-4 h-4" />
          7. 12-Week DSA Hiring Roadmap
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          {ROADMAP_WEEKS.map((w) => (
            <div key={w.weeks} className="rounded-xl bg-[#FBF4EA] border border-[#E6D5BE] p-3.5 space-y-1">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#C45B33]">
                {w.weeks}
              </div>
              <p className="text-xs font-bold text-[#2A2118] leading-snug">{w.focus}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
