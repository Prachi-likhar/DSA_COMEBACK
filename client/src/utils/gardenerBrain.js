/**
 * Structured, scored DSA Q&A engine for Sage the Gardener.
 * Scores exact phrases, multi-word concepts, comparisons, classic problems,
 * complexities, and all 27 DSA Quest topics so answers match what was asked.
 */

const QA_ENTRIES = [
  // --- Comparisons ("vs" / "difference between") ---
  {
    phrases: ['stack vs queue', 'queue vs stack', 'difference between stack and queue', 'stack and queue'],
    keywords: ['stack', 'queue', 'lifo', 'fifo', 'difference'],
    answer:
      'Stack is LIFO (Last In, First Out) — like a stack of plates; use it for undo, DFS, parentheses, and monotonic problems. Queue is FIFO (First In, First Out) — like a ticket line; use it for BFS, level-order traversal, and scheduling. Both have O(1) push, pop, and peek.',
    action: { label: 'Open Stacks', to: '/topics/stacks' },
  },
  {
    phrases: ['bfs vs dfs', 'dfs vs bfs', 'difference between bfs and dfs', 'bfs and dfs'],
    keywords: ['bfs', 'dfs', 'difference', 'graph', 'tree'],
    answer:
      'BFS explores level by level using a Queue and guarantees the shortest path in unweighted graphs. DFS goes as deep as possible using Recursion/Stack and is great for cycles, connected components, topological sort, and backtracking. Both take O(V + E) time.',
    action: { label: 'Open Graphs', to: '/topics/graphs' },
  },
  {
    phrases: ['array vs linked list', 'linked list vs array', 'difference between array and linked list'],
    keywords: ['array', 'linked', 'list', 'difference'],
    answer:
      'Arrays store elements contiguously: O(1) random access by index, great cache locality, but O(n) insert/delete in the middle. Linked Lists store nodes with pointers: O(1) insert/delete when you have the node pointer, but O(n) access by index and extra memory per pointer.',
    action: { label: 'Open Linked Lists', to: '/topics/linked-lists' },
  },
  {
    phrases: ['dp vs greedy', 'greedy vs dp', 'difference between dp and greedy', 'dynamic programming vs greedy'],
    keywords: ['dp', 'dynamic', 'greedy', 'difference'],
    answer:
      'Greedy makes the best local choice right now and never reconsiders — fast, O(n) or O(n log n), but only works when a proof guarantees optimality (e.g., Activity Selection). DP tries all choices and caches overlapping subproblems — slower than greedy but always exact when greedy fails (e.g., 0/1 Knapsack, Coin Change).',
    action: { label: 'Open Dynamic Programming', to: '/topics/dynamic-programming' },
  },
  {
    phrases: ['memoization vs tabulation', 'tabulation vs memoization', 'top down vs bottom up'],
    keywords: ['memoization', 'tabulation', 'top', 'bottom', 'dp'],
    answer:
      'Memoization is top-down DP: recursion + cache table, computes only needed states, easier to write first. Tabulation is bottom-up DP: iterative loops filling a table from base cases, avoids recursion stack overflow, and makes space optimization easier.',
    action: { label: 'Open Dynamic Programming', to: '/topics/dynamic-programming' },
  },
  {
    phrases: ['map vs unordered_map', 'unordered_map vs map', 'ordered vs unordered map', 'hash map vs tree map'],
    keywords: ['map', 'unordered_map', 'ordered', 'unordered', 'hash'],
    answer:
      'In C++, unordered_map uses a hash table: average O(1) lookup/insert, no sorted order. map uses a balanced BST (Red-Black Tree): guaranteed O(log n) lookup/insert and keeps keys sorted. Use unordered_map for speed; use map when you need sorted keys or guaranteed worst-case bounds.',
    action: { label: 'Open Hashing', to: '/topics/hashing' },
  },
  {
    phrases: ['merge sort vs quick sort', 'quick sort vs merge sort', 'difference between merge and quick sort'],
    keywords: ['merge', 'quick', 'sort', 'difference'],
    answer:
      'Merge Sort is always O(n log n) time, stable, and uses O(n) extra space (great for linked lists). Quick Sort averages O(n log n), runs in-place O(log n) stack space, and is cache-friendly, though its worst case is O(n²) without good pivot selection. It is not stable.',
    action: { label: 'Open Sorting', to: '/topics/sorting' },
  },
  {
    phrases: ['substring vs subsequence', 'subsequence vs substring', 'subarray vs subsequence'],
    keywords: ['substring', 'subsequence', 'subarray', 'difference'],
    answer:
      'A substring/subarray MUST be contiguous (adjacent characters/elements). A subsequence keeps the relative order but can skip elements. Example for "abc": "ab" is a substring and subsequence; "ac" is only a subsequence.',
    action: { label: 'Open Sliding Window', to: '/topics/sliding-window' },
  },
  {
    phrases: ['pass by value vs reference', 'value vs reference', 'pointer vs reference'],
    keywords: ['value', 'reference', 'pointer', 'cpp', 'c++'],
    answer:
      'Pass by value copies the variable (slow for big vectors/strings, changes do not affect the original). Pass by reference (&) sends an alias with zero copying — use `const vector<int>& arr` when reading so you stay fast and safe.',
    action: { label: 'Open Language Basics', to: '/topics/language-basics' },
  },
  {
    phrases: ['min heap vs max heap', 'max heap vs min heap', 'priority queue min heap'],
    keywords: ['heap', 'min', 'max', 'priority_queue', 'priority'],
    answer:
      'A max-heap returns the largest item in O(1) (default `priority_queue<int>` in C++). A min-heap returns the smallest item in O(1): write `priority_queue<int, vector<int>, greater<int>>`. Keep a min-heap of size k to find the k largest elements in O(n log k).',
    action: { label: 'Open Heaps', to: '/topics/heaps' },
  },

  // --- Classic Interview Problems ---
  {
    phrases: ['two sum', '2sum', 'pair sum'],
    keywords: ['two', 'sum', 'pair', 'hash'],
    answer:
      'Two Sum (Optimal): Walk through the array once with an unordered_map storing value -> index. For each x, check if (target - x) is already in the map; if yes, return both indices. Time: O(n), Space: O(n).',
    action: { label: 'Open Hashing', to: '/topics/hashing' },
  },
  {
    phrases: ['kadane', 'maximum subarray', 'max subarray'],
    keywords: ['kadane', 'subarray', 'maximum', 'sum'],
    answer:
      'Kadane’s Algorithm finds the maximum sum subarray in O(n) time, O(1) space: maintain `curr = max(x, curr + x)` and `best = max(best, curr)`. If extending the old sum makes it worse than starting fresh at x, restart at x.',
    action: { label: 'Open Arrays', to: '/topics/arrays' },
  },
  {
    phrases: ['reverse linked list', 'reverse a linked list'],
    keywords: ['reverse', 'linked', 'list', 'pointer'],
    answer:
      'Use 3 pointers: prev = nullptr, curr = head. Inside while (curr): save `next = curr->next`, flip `curr->next = prev`, advance `prev = curr` and `curr = next`. Return prev. Time: O(n), Space: O(1).',
    action: { label: 'Open Linked Lists', to: '/topics/linked-lists' },
  },
  {
    phrases: ['detect cycle', 'linked list cycle', 'floyd cycle', 'tortoise and hare'],
    keywords: ['cycle', 'floyd', 'slow', 'fast', 'linked'],
    answer:
      'Floyd’s Cycle Detection uses slow (1 step) and fast (2 steps) pointers. Always guard `while (fast && fast->next)`. If slow == fast, there is a cycle. Time: O(n), Space: O(1).',
    action: { label: 'Open Linked Lists', to: '/topics/linked-lists' },
  },
  {
    phrases: ['valid parentheses', 'balanced brackets', 'matching parentheses'],
    keywords: ['parentheses', 'brackets', 'valid', 'stack'],
    answer:
      'Push opening brackets onto a stack. When you see a closing bracket, check the stack is non-empty and its top matches the pair, then pop. At the end, the stack must be empty. Time: O(n), Space: O(n).',
    action: { label: 'Open Stacks', to: '/topics/stacks' },
  },
  {
    phrases: ['3sum', 'three sum', 'triplet sum'],
    keywords: ['3sum', 'three', 'sum', 'triplet'],
    answer:
      'Sort the array first in O(n log n). Fix one index i (skip duplicate values), then run two pointers left = i + 1 and right = n - 1 to match -nums[i]. Skip duplicates after finding a triplet. Time: O(n²).',
    action: { label: 'Open Two Pointers', to: '/topics/two-pointers' },
  },
  {
    phrases: ['trapping rain water', 'rain water'],
    keywords: ['trapping', 'rain', 'water', 'pointer'],
    answer:
      'Two Pointers approach (O(n) time, O(1) space): keep left, right, leftMax, and rightMax. Move the side with the smaller max height and add `maxHeight - height[i]` to your answer.',
    action: { label: 'Open Two Pointers', to: '/topics/two-pointers' },
  },
  {
    phrases: ['longest substring without repeating', 'unique substring'],
    keywords: ['longest', 'substring', 'repeating', 'window'],
    answer:
      'Use a variable Sliding Window with right expanding and a map/array storing last seen index. When a character repeats inside the window, jump left to `lastSeen[c] + 1` and update maxLen. Time: O(n).',
    action: { label: 'Open Sliding Window', to: '/topics/sliding-window' },
  },
  {
    phrases: ['coin change'],
    keywords: ['coin', 'change', 'dp'],
    answer:
      'Define `dp[a]` = minimum coins to make amount `a`. Set `dp[0] = 0`, others to `amount + 1`. For each amount 1..amount and each coin <= a: `dp[a] = min(dp[a], 1 + dp[a - coin])`. Time: O(amount * coins).',
    action: { label: 'Open Dynamic Programming', to: '/topics/dynamic-programming' },
  },
  {
    phrases: ['knapsack', '0/1 knapsack'],
    keywords: ['knapsack', 'weight', 'dp'],
    answer:
      '0/1 Knapsack: for each item you either skip it or take it if `wt <= cap`: `dp[i][w] = max(dp[i-1][w], val + dp[i-1][w-wt])`. In 1D space, loop capacity w backwards from W down to wt so each item is used only once.',
    action: { label: 'Open Dynamic Programming', to: '/topics/dynamic-programming' },
  },
  {
    phrases: ['climbing stairs', 'fibonacci dp'],
    keywords: ['climbing', 'stairs', 'fibonacci', 'dp'],
    answer:
      'To reach step n you come from step n-1 or n-2, so `ways(n) = ways(n-1) + ways(n-2)` with base cases ways(1)=1, ways(2)=2. Keep just two rolling variables for O(n) time and O(1) space.',
    action: { label: 'Open Dynamic Programming', to: '/topics/dynamic-programming' },
  },
  {
    phrases: ['dijkstra', 'shortest path weighted'],
    keywords: ['dijkstra', 'shortest', 'path', 'weighted', 'graph'],
    answer:
      'Dijkstra finds shortest paths from a source in graphs with NON-negative weights. Use a min-heap storing {dist, node}, relax edges when `d + w < dist[v]`, and skip stale entries (`if (d > dist[u]) continue`). Time: O((V + E) log V).',
    action: { label: 'Open Graphs', to: '/topics/graphs' },
  },
  {
    phrases: ['topological sort', 'kahn algorithm', 'topo sort', 'course schedule'],
    keywords: ['topological', 'topo', 'kahn', 'indegree', 'dag'],
    answer:
      'Kahn’s Algorithm (BFS) for DAGs: compute indegree of every node, push all 0-indegree nodes into a queue, pop and decrement neighbors’ indegrees, pushing any that hit 0. If processed count < V, there is a cycle!',
    action: { label: 'Open Graphs', to: '/topics/graphs' },
  },
  {
    phrases: ['number of islands', 'islands grid'],
    keywords: ['island', 'islands', 'grid', 'dfs', 'bfs'],
    answer:
      'Loop over every cell. When you hit unvisited land (`1`), increment count and run BFS/DFS marking all 4-directional connected land as visited (or `0`). Time: O(R × C).',
    action: { label: 'Open Graphs', to: '/topics/graphs' },
  },
  {
    phrases: ['merge intervals', 'overlapping intervals'],
    keywords: ['merge', 'interval', 'intervals', 'overlap'],
    answer:
      'Sort intervals by start time. If the next interval starts <= current end, merge using `end = max(end, next.end)` so nested intervals never shrink! Otherwise push as a new interval. Time: O(n log n).',
    action: { label: 'Open Intervals', to: '/topics/intervals' },
  },
  {
    phrases: ['lowest common ancestor', 'lca'],
    keywords: ['lca', 'ancestor', 'tree'],
    answer:
      'For a binary tree, if root is null, p, or q return root. Recurse left and right; if BOTH return non-null, current root is the LCA! Otherwise return whichever side is non-null. Time: O(n).',
    action: { label: 'Open Trees', to: '/topics/trees' },
  },
  {
    phrases: ['validate bst', 'valid bst'],
    keywords: ['validate', 'valid', 'bst'],
    answer:
      'Checking only immediate children is a trap! Pass `long long low, high` bounds down recursively: every node must satisfy `low < node->val < high`. Left gets `(low, node->val)`, right gets `(node->val, high)`.',
    action: { label: 'Open BST', to: '/topics/bst' },
  },

  // --- Time & Space Complexity questions ---
  {
    phrases: ['time complexity of merge sort', 'merge sort complexity'],
    keywords: ['merge', 'sort', 'complexity', 'time', 'space'],
    answer: 'Merge Sort always takes O(n log n) time (best, average, and worst) and O(n) extra space for merging.',
    action: { label: 'Open Complexity', to: '/topics/complexity' },
  },
  {
    phrases: ['time complexity of quick sort', 'quick sort complexity'],
    keywords: ['quick', 'sort', 'complexity', 'time', 'space'],
    answer: 'Quick Sort averages O(n log n) time with O(log n) stack space. Worst case is O(n²) when pivots are consistently extreme (avoid by picking a random or median pivot).',
    action: { label: 'Open Sorting', to: '/topics/sorting' },
  },
  {
    phrases: ['time complexity of binary search', 'binary search complexity'],
    keywords: ['binary', 'search', 'complexity', 'time'],
    answer: 'Binary Search takes O(log n) time and O(1) space iteratively (O(log n) stack space recursively). Each step cuts the search space in half!',
    action: { label: 'Open Searching', to: '/topics/searching' },
  },
  {
    phrases: ['big o rules', 'big-o', 'time limit', 'tle', 'constraints'],
    keywords: ['big', 'complexity', 'tle', 'limit', 'constraints'],
    answer:
      'Rough 1-second C++ rule (~10^8 ops): n ≤ 20 → O(2^n) backtracking; n ≤ 500 → O(n³); n ≤ 2,000 → O(n²); n ≤ 10^5 → O(n log n) or O(n); n > 10^7 → O(log n) or O(1).',
    action: { label: 'Open Complexity', to: '/topics/complexity' },
  },

  // --- Topic Explanations (all 27 topics) ---
  {
    phrases: ['language basics', 'data types', 'cin cout', 'getline'],
    keywords: ['language', 'basics', 'cin', 'cout', 'getline', 'int', 'long'],
    answer: 'Use `int` up to 2×10^9, `long long` up to 9×10^18, `double` for decimals, and `getline(cin >> ws, s)` for strings with spaces. Prefer `"\\n"` over `endl` for faster output.',
    action: { label: 'Open Language Basics', to: '/topics/language-basics' },
  },
  {
    phrases: ['binary search', 'how does binary search work', 'rotated array'],
    keywords: ['binary', 'search', 'mid', 'rotated', 'searching'],
    answer: 'On sorted arrays or any monotonic true/false boundary: keep `l = 0, r = n - 1`, check `mid = l + (r - l) / 2` (prevents overflow), and discard the half that cannot hold the answer. Time: O(log n).',
    action: { label: 'Open Searching', to: '/topics/searching' },
  },
  {
    phrases: ['sliding window'],
    keywords: ['sliding', 'window'],
    answer: 'Sliding Window tracks a contiguous range `[l..r]`: expand `r` to bring in new elements, and shrink `l` inside a `while` loop whenever the window breaks your condition. Usually O(n) total!',
    action: { label: 'Open Sliding Window', to: '/topics/sliding-window' },
  },
  {
    phrases: ['two pointers', 'two pointer'],
    keywords: ['two', 'pointers', 'pointer'],
    answer: 'Use two indices moving together or inward: opposite ends on sorted arrays (e.g., pair sum, palindrome) or slow/fast on the same array (remove duplicates in place). Time: O(n), Space: O(1).',
    action: { label: 'Open Two Pointers', to: '/topics/two-pointers' },
  },
  {
    phrases: ['prefix sum', 'prefix sums', 'range sum'],
    keywords: ['prefix', 'range', 'sum'],
    answer: 'Build `pref[i+1] = pref[i] + a[i]` of size `n + 1`. Any range sum `[l..r]` is `pref[r+1] - pref[l]` in O(1). Combine with a hash map seeded with `{0: 1}` to count subarrays with target sum k (even with negatives!).',
    action: { label: 'Open Prefix Sums', to: '/topics/prefix-sums' },
  },
  {
    phrases: ['recursion', 'base case'],
    keywords: ['recursion', 'recursive', 'base', 'case'],
    answer: 'Every recursive function needs: (1) a clear base case that stops the calls, (2) a smaller subproblem each step, and (3) trust the recursive return value. Pass large vectors by reference (`&`).',
    action: { label: 'Open Recursion', to: '/topics/recursion' },
  },
  {
    phrases: ['backtracking', 'n queens', 'subsets', 'permutations'],
    keywords: ['backtracking', 'backtrack', 'subset', 'subsets', 'permutation', 'queen'],
    answer: 'Backtracking follows 3 steps: CHOOSE an option, EXPLORE recursively, then UNDO (`pop_back`) before trying the next option. Prune invalid branches early to beat time limits.',
    action: { label: 'Open Backtracking', to: '/topics/backtracking' },
  },
  {
    phrases: ['union find', 'disjoint set', 'dsu'],
    keywords: ['union', 'find', 'dsu', 'disjoint'],
    answer: 'Union-Find (DSU) merges groups and checks connectivity in nearly O(1) amortized time using path compression (`parent[x] = find(parent[x])`) and union by rank/size. Always unite `find(a)` and `find(b)`.',
    action: { label: 'Open Union-Find', to: '/topics/union-find' },
  },
  {
    phrases: ['trie', 'prefix tree', 'autocomplete'],
    keywords: ['trie', 'autocomplete', 'word'],
    answer: 'A Trie stores strings character by character (edges indexed `c - \'a\'`). `insert`, `search`, and `startsWith` all run in O(L) where L is word length — great for autocomplete and prefix matching.',
    action: { label: 'Open Tries', to: '/topics/tries' },
  },
  {
    phrases: ['bit manipulation', 'xor trick', 'power of two'],
    keywords: ['bit', 'xor', 'bitwise', 'power'],
    answer: 'Handy tricks: `x ^ x = 0` (finds the single non-duplicate), `n & (n - 1)` clears the lowest set bit, and `n > 0 && (n & (n - 1)) == 0` checks power of two. Always wrap bitwise ops in parentheses!',
    action: { label: 'Open Bit Manipulation', to: '/topics/bit-manipulation' },
  },
  {
    phrases: ['segment tree', 'fenwick tree', 'binary indexed tree'],
    keywords: ['segment', 'fenwick', 'range', 'update'],
    answer: 'Use a Fenwick Tree (1-based) for compact O(log n) point updates + prefix/range sums. Use a Segment Tree when you also need range min/max or lazy propagation for range updates.',
    action: { label: 'Open Segment & Fenwick Trees', to: '/topics/segment-fenwick-trees' },
  },
  {
    phrases: ['gcd', 'prime', 'modulo', 'lcm', 'maths'],
    keywords: ['math', 'maths', 'gcd', 'lcm', 'prime', 'modulo'],
    answer: 'Euclid GCD: `gcd(a, b) = b == 0 ? a : gcd(b, a % b)` in O(log n). Check primes up to `i * i <= n`. For LCM, divide before multiplying (`a / gcd(a, b) * b`) to avoid overflow.',
    action: { label: 'Open Maths', to: '/topics/maths' },
  },
  {
    phrases: ['string', 'palindrome', 'anagram'],
    keywords: ['string', 'strings', 'palindrome', 'anagram'],
    answer: 'Use `int freq[26] = {}` for lowercase letter counts (anagrams), two pointers from both ends for palindromes, and `s.push_back(c)` instead of repeated `s = s + c`.',
    action: { label: 'Open Strings', to: '/topics/strings' },
  },
  {
    phrases: ['hashing', 'hash map', 'hash set', 'frequency map'],
    keywords: ['hash', 'hashing', 'hashmap', 'hashset', 'frequency'],
    answer: 'Hashing gives average O(1) lookup, insert, and counting. In C++, check `mp.count(key)` or `mp.find(key) != mp.end()` before reading `mp[key]` so you do not accidentally insert a zero.',
    action: { label: 'Open Hashing', to: '/topics/hashing' },
  },
  {
    phrases: ['sorting', 'comparator', 'custom sort'],
    keywords: ['sort', 'sorting', 'comparator'],
    answer: 'Sorting costs O(n log n) and brings duplicates side by side. Write a strict weak ordering comparator (`a < b`, never `a <= b`) or store `{value, index}` pairs when you need original indices.',
    action: { label: 'Open Sorting', to: '/topics/sorting' },
  },
  {
    phrases: ['arrays', 'array basics'],
    keywords: ['array', 'arrays'],
    answer: 'Start with a single pass tracking a running min/max/sum. If that fails, think Two Pointers, Sliding Window, Prefix Sum, or Sorting + Hashing.',
    action: { label: 'Open Arrays', to: '/topics/arrays' },
  },
  {
    phrases: ['trees', 'inorder', 'preorder', 'postorder', 'binary tree'],
    keywords: ['tree', 'trees', 'inorder', 'preorder', 'postorder'],
    answer: 'Always handle `if (!root)` first! In DFS ask: what does the left subtree return, what does the right return, and how do I combine them at the current node? Use a queue for level-order BFS.',
    action: { label: 'Open Trees', to: '/topics/trees' },
  },
  {
    phrases: ['bst', 'binary search tree'],
    keywords: ['bst'],
    answer: 'Inorder traversal of a valid BST produces strictly increasing sorted values. Search, insert, and delete take O(h) time (O(log n) when balanced, O(n) when skewed).',
    action: { label: 'Open BST', to: '/topics/bst' },
  },
  {
    phrases: ['heap', 'heaps', 'top k'],
    keywords: ['heap', 'heaps', 'kth', 'median'],
    answer: 'Use a heap whenever you repeatedly ask for the min/max or Top-K elements. Keeping a min-heap of size k beats sorting all n items: O(n log k) vs O(n log n).',
    action: { label: 'Open Heaps', to: '/topics/heaps' },
  },
  {
    phrases: ['greedy'],
    keywords: ['greedy'],
    answer: 'Greedy works when sorting + picking the best local choice gives a globally optimal answer (e.g., sort intervals by end time). Always test a tiny 3-element counterexample before trusting greedy!',
    action: { label: 'Open Greedy', to: '/topics/greedy' },
  },
  {
    phrases: ['dynamic programming', 'what is dp', 'explain dp'],
    keywords: ['dp', 'dynamic', 'programming'],
    answer: 'DP solves problems with overlapping subproblems + optimal substructure. Recipe: (1) define `dp[state]` in plain English, (2) write base cases, (3) write the transition, (4) memoize or tabulate.',
    action: { label: 'Open Dynamic Programming', to: '/topics/dynamic-programming' },
  },
  {
    phrases: ['graphs', 'what is a graph'],
    keywords: ['graph', 'graphs', 'node', 'edge'],
    answer: 'Store graphs as an adjacency list `vector<vector<int>> adj(n)`. Use BFS for shortest unweighted paths (mark visited on PUSH!), DFS for components/cycles, Dijkstra for non-negative weights.',
    action: { label: 'Open Graphs', to: '/topics/graphs' },
  },

  // --- App / Prep Help ---
  {
    phrases: ['google', 'microsoft', 'meta', 'adobe', 'amazon', 'uber', 'netflix', 'top mnc', 'company prep'],
    keywords: ['google', 'microsoft', 'meta', 'adobe', 'amazon', 'uber', 'netflix', 'mnc', 'company', 'interview', 'prep'],
    answer:
      'Open the Top MNCs Practice Hub for curated tracks across Google, Microsoft, Meta, Adobe, Amazon, Uber, and Netflix — each question includes an inline code editor and progressive hints.',
    action: { label: 'Open Top MNCs Hub', to: '/companies' },
  },
  {
    phrases: ['cheat sheet', 'stl', 'template', 'roadmap'],
    keywords: ['cheat', 'sheet', 'stl', 'template', 'roadmap'],
    answer:
      'The OA & Interview Cheat Sheet has constraint-to-complexity tables, 14 pattern cues, C++ STL complexities, 6 copy-ready C++17 templates, and a 12-week hiring roadmap.',
    action: { label: 'Open Cheat Sheet', to: '/cheatsheet' },
  },
  {
    phrases: ['streak', 'freeze', 'missed', 'comeback'],
    keywords: ['streak', 'freeze', 'freezes', 'missed', 'comeback'],
    answer:
      'Even a 2-minute summary keeps your streak alive. Short breaks use a streak freeze automatically, and after 3+ missed days Comeback Mode gives one easy win with zero backlog.',
    action: { label: 'Open Check-in', to: '/checkin' },
  },
  {
    phrases: ['season', 'spring', 'monsoon', 'autumn', 'unlock'],
    keywords: ['season', 'seasons', 'spring', 'monsoon', 'autumn', 'unlock'],
    answer:
      'Spring (Beginner) is open first. Cover all Spring topics to unlock Monsoon (Intermediate), and cover all Monsoon topics to unlock Autumn (Advanced). You can revisit any unlocked season anytime from the Season Switcher.',
    action: { label: 'Back to Garden', to: '/' },
  },
  {
    phrases: ['revision', 'flashcard', 'seed card', 'offline'],
    keywords: ['revision', 'card', 'cards', 'flashcard', 'flashcards', 'offline', 'download'],
    answer:
      'Your downloadable newspaper revision editions work offline anytime, and every pot on the garden path links to flip-style Seed Packet flashcards.',
    action: { label: 'Open Revision Cards', to: '/cards' },
  },
  {
    phrases: ['how do i start', 'where to start', 'help me start', 'hello', 'hi', 'hey'],
    keywords: ['start', 'hello', 'hi', 'hey', 'help'],
    answer:
      'Start by tapping Water / Feed / Plant on your garden page to pick how many minutes you have today. Then follow your winding Spring path pot by pot: Lesson → Quiz → Practice → Revision.',
    action: { label: 'Choose today’s time', to: '/checkin' },
  },
];

const STOP_WORDS = new Set([
  'what', 'is', 'are', 'the', 'a', 'an', 'how', 'do', 'does', 'to', 'in', 'of',
  'for', 'me', 'explain', 'tell', 'can', 'you', 'please', 'give', 'about', 'with',
  'on', 'and', 'or', 'my', 'i', 'we', 'it', 'that', 'this', 'be', 'from', 'by',
]);

function tokenize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9_+#\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w && !STOP_WORDS.has(w));
}

export function answerGardenerQuestion(input, userName) {
  const raw = String(input || '').trim();
  const text = raw.toLowerCase();
  const tokens = tokenize(text);

  if (!raw) {
    return {
      text: `Hi ${userName || 'gardener'}! Ask me any DSA question — like "stack vs queue", "time complexity of merge sort", "how does Two Sum work", or "explain DP".`,
      action: null,
    };
  }

  let bestEntry = null;
  let bestScore = 0;

  for (const entry of QA_ENTRIES) {
    let score = 0;

    // Strong boost for exact phrase matches
    for (const phrase of entry.phrases) {
      if (text.includes(phrase)) {
        score += 10 + phrase.split(' ').length * 2;
      }
    }

    // Score individual keyword matches
    for (const kw of entry.keywords) {
      if (tokens.includes(kw)) {
        score += 3;
      } else if (kw.length >= 4 && text.includes(kw)) {
        score += 1.5;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore >= 3) {
    return {
      text: bestEntry.answer,
      action: bestEntry.action || null,
    };
  }

  return {
    text: `I don't have an exact card for "${raw}" yet. Try asking about a specific topic, problem, or comparison — for example: "stack vs queue", "BFS vs DFS", "Two Sum", "Kadane", "time complexity of merge sort", or "Google prep".`,
    action: { label: 'Browse Quest Map', to: '/map' },
  };
}
