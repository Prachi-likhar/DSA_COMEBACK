/**
 * Original Brute -> Better -> Optimal interview notes for every DSA Quest topic.
 * Structured following classic progressive DSA study order (similar to A2Z sheets),
 * with all explanations written originally from scratch — no copied notes or guessed links.
 */
export const A2Z_NOTES_BY_SLUG = {
  'language-basics': {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal Habits',
    body: '• Stage 1 (Syntax fluency): Master I/O (`cin`/`cout`/`getline`), types (`int`, `long long`, `double`, `char`, `bool`, `string`), operators, `if/else`, `switch`, loops (`for`/`while`/`do-while`), and pass-by-reference functions.\n• Stage 2 (STL foundations): Before moving to arrays, get comfortable with `vector`, `pair`, `string`, `sort`, `min`/`max`, and `swap`.\n• Exclusive Checklist: Always check constraints before choosing `int` vs `long long`, prefer `"\\n"` over `endl`, and trace one small input by hand before compiling.',
  },
  complexity: {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Write the obvious nested loops (often O(n²)) and verify small test cases.\n• Better: Replace an inner linear scan with sorting (O(n log n)) or a hash map (O(n) time, O(n) space).\n• Optimal: Aim for O(n) time & O(1) space using two pointers, prefix sums, or math.\n• Exclusive Rule of Thumb (1-second budget ≈ 10⁸ ops): n ≤ 20 → O(2ⁿ), n ≤ 400 → O(n³), n ≤ 2×10³ → O(n²), n ≤ 10⁵ → O(n log n) or O(n), n ≤ 10⁷ → O(n) tight loop, n > 10⁷ → O(log n) or O(1).',
  },
  maths: {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Check divisors/primes from 1 to n (O(n)).\n• Better: Loop only up to √n (O(√n)) using `i * i <= n` because factors come in pairs.\n• Optimal: Euclid’s GCD runs in O(log min(a, b)); Sieve of Eratosthenes finds all primes ≤ n in O(n log log n); binary exponentiation computes `a^b` in O(log b).\n• Exclusive Checklist: Watch overflow in `a * b` (use `1LL *`), handle `n == 0` / negatives, and divide before multiplying in LCM.',
  },
  arrays: {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Try every subarray/pair with nested loops (O(n²) or O(n³)).\n• Better: Precompute prefix sums or sort/hash to shave off a loop (O(n log n) or O(n) with O(n) space).\n• Optimal: Single-pass invariants — Kadane’s algorithm for max subarray, Dutch National Flag for 0/1/2 sort, Moore’s Voting for majority element — O(n) time, O(1) space.\n• Exclusive Checklist: Always test empty array, single element, all negatives, and duplicate values.',
  },
  strings: {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Rebuild strings or compare every substring pair (O(n²)).\n• Better: Use `unordered_map<char, int>` for counts or sort strings for anagram checks (O(n log n)).\n• Optimal: Use fixed `int freq[26]` array, two pointers from ends, or sliding window (O(n) time, O(1) space).\n• Exclusive Checklist: Use `s.push_back(c)` / `s += c` (never `s = s + c` in a loop), and check case sensitivity & non-alphanumeric characters.',
  },
  sorting: {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Bubble / Selection / Insertion sort — O(n²), great to understand invariants (best-case Insertion sort is O(n) on nearly sorted data).\n• Better: Merge Sort & Quick Sort — O(n log n) divide-and-conquer (Merge Sort is stable; Quick Sort is in-place average O(n log n)).\n• Optimal: Counting sort for bounded small ranges (O(n + k)), or `std::sort` when general-purpose speed is needed.\n• Exclusive Checklist: Store `{val, originalIndex}` if original indices matter; comparators must be strict (`<`, never `<=`).',
  },
  searching: {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Linear scan left to right (O(n)).\n• Better: Jump/ternary search variants (rarely needed in interviews).\n• Optimal: Binary search on sorted arrays AND **Binary Search on Answer** (monotonic true/false boundary like Koko Eating Bananas or Ship Packages) — O(log range).\n• Exclusive Checklist: Always compute `mid = l + (r - l) / 2`, decide `[l, r]` vs `[l, r)` upfront, and verify termination when `r = l + 1`.',
  },
  hashing: {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Nested loop comparing every pair for duplicates or complements (O(n²)).\n• Better: Sort first and scan adjacent items (O(n log n), O(1) space).\n• Optimal: `unordered_map` / `unordered_set` for O(1) average lookup (O(n) time, O(n) space).\n• Exclusive Checklist: Check `map.count(k)` or `map.find(k) != map.end()` before reading `map[k]` so you do not accidentally insert zeros.',
  },
  'two-pointers': {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Test every pair `(i, j)` in O(n²).\n• Better: Sort + Binary Search for complement (O(n log n)), or use a hash map (O(n) space).\n• Optimal: Opposite-ends or read/write two pointers (O(n) time, O(1) space).\n• Exclusive Checklist: Skip duplicate values carefully in 3Sum/4Sum so your output never repeats triplets.',
  },
  'sliding-window': {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Recompute sum/frequency for every subarray `[i..j]` (O(n²)).\n• Better: Prefix sums for sum-based checks (O(n) time, O(n) space).\n• Optimal: Fixed or variable sliding window `[l..r]` (O(n) time, O(1)/O(alphabet) space). For "exactly k distinct", use `atMost(k) - atMost(k - 1)`!\n• Exclusive Checklist: Never use plain sliding window for variable-length negative-sum subarrays.',
  },
  'prefix-sums': {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Loop from `l` to `r` for every query (O(n) per query).\n• Better: Cache repeated identical queries.\n• Optimal: `pref[n + 1]` answers every range sum in O(1); combine with a hash map (`freq[cur - k]`) for subarray sum = k with negatives in O(n).\n• Exclusive Checklist: Seed `freq[0] = 1` for prefix+map problems, and use `long long` if array sums exceed 2×10⁹.',
  },
  recursion: {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Plain branching recursion (often exponential, e.g., naive Fibonacci O(2ⁿ)).\n• Better: Divide the input in half (e.g., binary exponentiation O(log n)) or pass index instead of copying subarrays.\n• Optimal: Cache overlapping subproblems (memoization) or convert to iteration when stack depth could be large.\n• Exclusive Checklist: Write the base case first, make sure every call shrinks toward it, and pass vectors by reference.',
  },
  'linked-lists': {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Copy node values into a vector, manipulate, rebuild (O(n) extra space).\n• Better: Recursive reversal / hash set for cycle detection (O(n) space).\n• Optimal: Iterative pointer rewiring (`prev/cur/next`), dummy head node, and Floyd’s fast/slow pointers (O(n) time, O(1) space).\n• Exclusive Checklist: Always check `head == nullptr` and `fast && fast->next` before reading `next->next`.',
  },
  stacks: {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: For every index, scan right/left to find next greater element (O(n²)).\n• Better: Maintain a helper structure or sorted set (O(n log n)).\n• Optimal: Monotonic increasing/decreasing stack storing indices — every element is pushed once and popped once (O(n) time, O(n) space).\n• Exclusive Checklist: Always check `!st.empty()` before `st.top()`/`st.pop()`, and verify leftover items at end.',
  },
  queues: {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Shift array elements left on every dequeue (O(n) per op).\n• Better: Two-stack amortized queue (amortized O(1)).\n• Optimal: `std::queue`, circular index `% k`, or monotonic `std::deque` for Sliding Window Maximum (O(n) total).\n• Exclusive Checklist: Always read `q.front()` before calling `q.pop()`, and snapshot `q.size()` for BFS levels.',
  },
  trees: {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Recompute subtree height separately at every node (O(n²) for diameter/balanced checks).\n• Better: Cache heights in a hash map (O(n) time, O(n) extra map space).\n• Optimal: Single postorder DFS returning height while updating the global answer (O(n) time, O(h) stack).\n• Exclusive Checklist: Check `if (!root)` first, and handle skewed trees where `h == n`.',
  },
  bst: {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Run full tree traversal ignoring BST ordering (O(n)).\n• Better: Collect inorder array (sorted) for k-th smallest/validation (O(n) time, O(n) space).\n• Optimal: Prune left/right using BST property (O(h) search/LCA) and pass `(lo, hi)` `long long` bounds for validation.\n• Exclusive Checklist: Never only compare a node with its direct children — validate against full ancestor range.',
  },
  heaps: {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Re-sort the entire array after every insertion (O(n² log n)).\n• Better: Sort once for static top-k (O(n log n)).\n• Optimal: Keep a heap of size `k` (min-heap for k largest, max-heap for k smallest) in O(n log k), or two balanced heaps for streaming median.\n• Exclusive Checklist: Remember C++ `priority_queue<int>` is a MAX-heap by default.',
  },
  backtracking: {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Generate every possible sequence and filter valid ones at the end.\n• Better: Prune invalid branches as soon as a constraint breaks.\n• Optimal: Track constraints in O(1) boolean arrays (e.g., cols/diagonals for N-Queens) and skip duplicate siblings after sorting.\n• Exclusive Checklist: Follow **Choose → Explore → Undo (`pop_back()`)** strictly on every branch.',
  },
  greedy: {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Explore all subsets/orders via recursion/DP (exponential or O(n²)).\n• Better: Sort by the right key (end time, ratio, value) and simulate cleanly.\n• Optimal: Single-pass greedy invariant (O(n) or O(n log n)).\n• Exclusive Checklist: Always try to break your greedy rule with a 3-element counterexample before trusting it.',
  },
  intervals: {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Compare every pair of intervals for overlap (O(n²)).\n• Better: Sweep-line events (`+1` at start, `-1` at end) sorted by time (O(n log n)).\n• Optimal: Sort by start time for merging, or sort by end time for max non-overlapping intervals (O(n log n)).\n• Exclusive Checklist: On merge, update `prev[1] = max(prev[1], cur[1])` so nested intervals do not shrink.',
  },
  graphs: {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Explore every path without tracking visited (can loop infinitely!).\n• Better: DFS/BFS with `visited` array (O(V + E)) for reachability and components.\n• Optimal: BFS for unweighted shortest paths, Kahn’s BFS / DFS for topological sort, Dijkstra (min-heap) for non-negative weights.\n• Exclusive Checklist: Mark visited **when pushing to the queue**, not when popping.',
  },
  'union-find': {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Run a fresh BFS/DFS after every added edge (O(E · (V + E))).\n• Better: Plain DSU without path compression (worst case O(n) per op).\n• Optimal: DSU with **path compression + union by rank/size** — effectively O(1) amortized per operation.\n• Exclusive Checklist: Always unite `find(a)` and `find(b)`, never raw `a` and `b`.',
  },
  'dynamic-programming': {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Plain recursion (exponential, e.g., O(2ⁿ)).\n• Better: Top-down **Memoization** (recursion + `dp[]` table) — fast to derive in interviews.\n• Optimal: Bottom-up **Tabulation**, then space-optimize (rolling 2 rows / 2 variables) to drop extra dimension!\n• Exclusive Checklist: Always write down (1) meaning of `dp[state]`, (2) base case, and (3) transition before coding.',
  },
  tries: {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Compare query against every word in the dictionary (O(N · L)).\n• Better: Hash set of all prefixes (high memory).\n• Optimal: Trie with shared prefix edges — `insert`, `search`, `startsWith` each run in O(L).\n• Exclusive Checklist: Always check `isEnd` in full-word `search()` (not in `startsWith()`).',
  },
  'bit-manipulation': {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Count bits or duplicates using loops/hash maps (O(n) space).\n• Better: Sort and compare adjacent elements (O(n log n)).\n• Optimal: XOR cancellation (`a ^ a == 0`), Kernighan’s trick (`n &= (n - 1)`), and `(n & 1)` parity in O(1) space.\n• Exclusive Checklist: Always wrap bitwise expressions in parentheses because `==` binds tighter than `&`, `|`, `^`.',
  },
  'segment-fenwick-trees': {
    heading: 'Exclusive Study Notes · Brute → Better → Optimal',
    body: '• Brute: Update element in O(1), recompute range sum by looping (O(n) per query).\n• Better: Prefix sums (O(1) query, but O(n) rebuild per update).\n• Optimal: **Fenwick Tree (BIT)** for compact range sums, or **Segment Tree** (with lazy propagation for range updates) — both O(log n) update & query.\n• Exclusive Checklist: Use 1-based indexing for Fenwick Trees so `i & -i` terminates cleanly at 0.',
  },
};
