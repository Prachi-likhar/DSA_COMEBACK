import { A2Z_NOTES_BY_SLUG } from './a2zNotes.data.js';

/**
 * Adds complete, beginner-friendly structured sections to every topic
 * (skipping 'language-basics' core rewrite, which already has its compiled lessons).
 * Uses the existing Topic schema: { heading, body, codeCpp }.
 */
const FULL_SECTIONS_BY_SLUG = {
  complexity: {
    why: 'Suppose you search for a friend’s roll number in a sheet of 100 students vs 100,000 students. Scanning line by line feels instant at 100, but drags at 100,000. Big-O predicts that growth before you even run your code.',
    dryRun: 'For n = 1,000,000:\n- O(1): 1 step\n- O(log n): ~20 steps\n- O(n): 1,000,000 steps\n- O(n log n): ~20,000,000 steps (passes in < 1s)\n- O(n²): 1,000,000,000,000 steps (times out!)',
    complexity: 'Time rules: single loop = O(n), nested loops = O(n²), halving loop = O(log n), sort = O(n log n). Space counts only extra memory you allocate (vectors, maps, recursion stack). Remember: roughly 10⁸ simple C++ ops run per second.',
  },
  maths: {
    why: 'Splitting a bill evenly, finding repeating bus schedules (LCM), or checking whether a coupon number is prime are all everyday math patterns that show up directly in coding rounds.',
    dryRun: 'Euclid GCD dry run for (48, 18):\n- 48 % 18 = 12 -> (18, 12)\n- 18 % 12 = 6 -> (12, 6)\n- 12 % 6 = 0 -> answer is 6!',
    complexity: 'Euclid GCD runs in O(log min(a, b)) time and O(1) space. Trial prime check runs in O(√n) time. Sieve of Eratosthenes finds all primes up to n in O(n log log n) time and O(n) space.',
  },
  arrays: {
    why: 'A row of numbered hostel lockers lets you jump straight to locker #14 without opening #1..#13. That instant numbered access is exactly how arrays and C++ vectors work in memory.',
    dryRun: 'Kadane dry run on [-2, 1, -3, 4, -1, 2, 1]:\n- i=0: cur=-2, best=-2\n- i=1: cur=max(1, -1)=1, best=1\n- i=2: cur=-2, best=1\n- i=3: cur=4, best=4\n- i=4: cur=3, best=4\n- i=5: cur=5, best=5\n- i=6: cur=6, best=6 -> answer is 6.',
    complexity: 'Read/update by index: O(1). Push back: amortized O(1). Insert/erase in middle: O(n). Single-pass scan (sum/max/Kadane): O(n) time, O(1) extra space.',
  },
  strings: {
    why: 'Usernames, search bars, spell-checkers, and OTP validation all manipulate strings. Knowing character math and efficient building keeps text processing fast.',
    dryRun: 'Frequency array on "abba":\n- \'a\': idx 0 -> 1\n- \'b\': idx 1 -> 1\n- \'b\': idx 1 -> 2\n- \'a\': idx 0 -> 2\nResult: a=2, b=2 in one pass.',
    complexity: 'Reversing / palindrome check: O(n) time, O(1) space. Frequency array `int cnt[26]`: O(n) time, O(1) space. Appending with `push_back`/`+=`: amortized O(1) per char (`s = s + c` is O(n²) overall!).',
  },
  sorting: {
    why: 'Imagine grading 200 exam papers and finding the median score or duplicates. Sorting them first makes every follow-up question effortless.',
    dryRun: 'Original: [4, 2, 4, 1, 3]\nAfter sort: [1, 2, 3, 4, 4]\nNow duplicates sit together (4, 4), min is front (1), max is back (4).',
    complexity: 'C++ `std::sort` runs in O(n log n) time and O(log n) stack space. Counting sort runs in O(n + range) when values are small bounded integers.',
  },
  searching: {
    why: 'When you look up a word in a dictionary, you never start on page 1. You open near the middle and throw away the wrong half every single time — that is binary search.',
    dryRun: 'Search 7 in [1, 3, 5, 7, 9, 11]:\n- l=0, r=5 -> mid=2 (5 < 7) -> l=3\n- l=3, r=5 -> mid=4 (9 > 7) -> r=3\n- l=3, r=3 -> mid=3 (7 == 7) -> found at index 3!',
    complexity: 'Binary search: O(log n) time, O(1) iterative space (vs O(n) for linear search). Works on any sorted array or monotonic yes/no predicate.',
  },
  hashing: {
    why: 'A phone contact book lets you jump straight to "Riya" instead of scrolling through every name. Hash maps and sets give that instant lookup for numbers, strings, and pairs.',
    dryRun: 'Two Sum on [2, 7, 11, 15], target=9:\n- i=0 (2): need 7 -> not seen -> store seen[2]=0\n- i=1 (7): need 2 -> FOUND at 0! Return {0, 1}.',
    complexity: 'Average insert/lookup/delete for `unordered_map` and `unordered_set`: O(1) time, O(n) space. Worst case (rare hash collisions): O(n).',
  },
  'two-pointers': {
    why: 'To check if two train seats or two prices in a sorted catalog match your budget, start from the cheapest and most expensive ends and step inward instead of trying every pair.',
    dryRun: 'Sorted [1, 3, 4, 6, 8], target=10:\n- l=0 (1), r=4 (8) -> sum=9 < 10 -> l=1\n- l=1 (3), r=4 (8) -> sum=11 > 10 -> r=3\n- l=1 (3), r=3 (6) -> sum=9 < 10 -> l=2\n- l=2 (4), r=3 (6) -> sum=10 -> FOUND!',
    complexity: 'Time: O(n) once sorted (O(n log n) if you must sort first). Extra space: O(1).',
  },
  'sliding-window': {
    why: 'Tracking your average screen time over the last 7 days doesn’t re-add all 7 days from scratch — you just add today and subtract 8 days ago.',
    dryRun: 'Max sum of k=3 in [2, 1, 5, 1, 3, 2]:\n- [2,1,5]=8 -> drop 2\n- [1,5,1]=7 -> drop 1\n- [5,1,3]=9 (best!) -> drop 5\n- [1,3,2]=6 -> answer is 9.',
    complexity: 'Time: O(n) because both `l` and `r` only move forward. Space: O(1) for sums, or O(k) / O(alphabet) for frequency maps.',
  },
  'prefix-sums': {
    why: 'Bank statements show a running balance so you can tell what you spent between day 5 and day 12 by subtracting two balances instead of adding every receipt.',
    dryRun: 'nums = [3, 1, 4, 2] -> pref = [0, 3, 4, 8, 10]\nSum of [1..3] = pref[4] - pref[1] = 10 - 3 = 7 (1+4+2).',
    complexity: 'Build: O(n) time, O(n) space. Each range sum query: O(1) time. With hash map (subarray sum k): O(n) time, O(n) space.',
  },
  recursion: {
    why: 'Opening nested Russian dolls or searching nested folders on your laptop follows one exact rule repeated on smaller pieces until there is nothing left to open.',
    dryRun: 'fact(4) = 4 * fact(3)\n  fact(3) = 3 * fact(2)\n    fact(2) = 2 * fact(1)\n      fact(1) = 1 (base case)\nUnwinds: 1 -> 2 -> 6 -> 24.',
    complexity: 'Time depends on branching × work per call. Space equals max recursion depth (call stack).',
  },
  'linked-lists': {
    why: 'Think of a treasure hunt where each clue only points to the next location — you can splice in a new clue cheaply without moving every other clue.',
    dryRun: 'Reverse 1 -> 2 -> 3 -> null:\n- prev=null, cur=1 -> 1->null, prev=1, cur=2\n- 2->1, prev=2, cur=3\n- 3->2, prev=3, cur=null -> return 3.',
    complexity: 'Access by index: O(n). Insert/delete given node: O(1). Reversal & cycle check: O(n) time, O(1) extra space.',
  },
  stacks: {
    why: 'Your browser Back button and Ctrl+Z Undo always undo the most recent action first — pure Last-In, First-Out (LIFO).',
    dryRun: 'Valid Parentheses on "{[]}":\n- push { -> [{]\n- push [ -> [{, []\n- see ] matches [ -> pop -> [{]\n- see } matches { -> pop -> [] -> valid!',
    complexity: 'Push, pop, top: O(1). Bracket match & monotonic stack: O(n) time, O(n) space.',
  },
  queues: {
    why: 'A canteen line serves the first student who arrived first (FIFO) — fair, ordered, and identical to how BFS explores closest neighbors before distant ones.',
    dryRun: 'Push 10, 20, 30 -> front is 10.\nPop -> queue is [20, 30], front is 20.',
    complexity: 'Push, pop, front: O(1). BFS level order on n nodes: O(n) time, O(w) space where w is max level width.',
  },
  trees: {
    why: 'Your computer’s folder hierarchy and HTML DOM are both trees. Solving one subtree cleanly solves the whole structure.',
    dryRun: 'maxDepth of root(1) with left(2 -> 4) and right(3):\n- depth(4)=1 -> depth(2)=2\n- depth(3)=1\n- depth(1)=1 + max(2, 1) = 3.',
    complexity: 'DFS & BFS visit each node once: O(n) time. Space: O(h) recursion stack for DFS, O(w) queue for BFS.',
  },
  bst: {
    why: 'A BST keeps data sorted dynamically while still letting you search, insert, and find closest values faster than scanning a list.',
    dryRun: 'Search 14 in root(10) -> right(15) -> left(14):\n- 14 > 10 go right\n- 14 < 15 go left\n- 14 == 14 found!',
    complexity: 'Search/insert/delete: O(h) time — O(log n) when balanced, O(n) when skewed.',
  },
  heaps: {
    why: 'An ER waiting room always treats the highest-priority patient next, even as new patients keep arriving — that is a priority queue.',
    dryRun: 'Top 2 largest in [3, 1, 5, 2] using min-heap of size 2:\n- push 3 -> [3]\n- push 1 -> [1, 3]\n- push 5 -> [1, 3, 5] -> pop 1 -> [3, 5]\n- push 2 -> [2, 3, 5] -> pop 2 -> [3, 5]\nTop is 3 (2nd largest).',
    complexity: 'Top: O(1). Push/pop: O(log k). Top-k over n items: O(n log k) time, O(k) space.',
  },
  backtracking: {
    why: 'Solving a Sudoku or maze works by trying one valid digit/turn, walking forward, and erasing it when you hit a dead end.',
    dryRun: 'Subsets of [1, 2]:\n[] -> [1] -> [1, 2] -> backtrack -> [1] -> backtrack -> [] -> [2].',
    complexity: 'Subsets: O(n · 2ⁿ). Permutations: O(n · n!). Space: O(n) recursion depth (excluding output).',
  },
  greedy: {
    why: 'A cashier giving the fewest currency notes picks the biggest coin that fits — fast and optimal for standard denominations.',
    dryRun: 'Jump Game on [2, 3, 1, 1, 4]:\n- i=0: reach=2\n- i=1: reach=max(2, 4)=4 >= last index -> true!',
    complexity: 'Usually O(n log n) when sorting is required, or O(n) time and O(1) space for a single greedy scan.',
  },
  intervals: {
    why: 'Checking if your college lectures clash or merging booked study slots in Google Calendar is pure interval merging.',
    dryRun: 'Merge [[1,3],[2,6],[8,10]]:\n- Start with [1,3]\n- [2,6] overlaps (2 <= 3) -> [1,6]\n- [8,10] does not (8 > 6) -> push [8,10].',
    complexity: 'Time: O(n log n) due to sorting. Space: O(n) for the merged output list.',
  },
  graphs: {
    why: 'Metro maps, social networks, and web links are all graphs. BFS finds the fewest stops between two stations instantly.',
    dryRun: 'BFS from A on A-B, A-C, B-D:\n- Queue [A], vis={A}\n- Pop A -> push B, C\n- Pop B -> push D\n- Order: A, B, C, D.',
    complexity: 'BFS/DFS: O(V + E) time, O(V) space for visited array and queue/stack.',
  },
  'union-find': {
    why: 'Tracking friend circles where groups keep merging is instant with Union-Find — you just connect group leaders instead of relabeling everyone.',
    dryRun: 'n=4, unite(0,1), unite(2,3), unite(1,2):\n- {0,1} and {2,3} merge into one root -> 1 connected component.',
    complexity: 'With path compression + union by rank: O(α(n)) amortized per operation (effectively O(1)), O(n) space.',
  },
  'dynamic-programming': {
    why: 'Remembering the answer to `1+1+1+1+1` instead of recounting from scratch whenever a `+1` is added is the exact soul of Dynamic Programming.',
    dryRun: 'Climbing Stairs n=4:\n- dp[0]=1, dp[1]=1\n- dp[2]=2, dp[3]=3, dp[4]=5 ways.',
    complexity: 'Time: (number of states) × (transition cost). Space: table size, often optimizable to O(1) or O(n).',
  },
  tries: {
    why: 'Phone autocomplete suggests matching words as soon as you type "alg" by walking just 3 edges in a Trie instead of scanning the whole dictionary.',
    dryRun: 'Insert "cat", "car":\nroot -> c -> a -> t (end) & r (end). Shared prefix "ca" is stored once!',
    complexity: 'Insert/search/startsWith: O(L) time where L is word length. Space: O(total characters × alphabet).',
  },
  'bit-manipulation': {
    why: 'Computers store everything as 0s and 1s. Using XOR and bitmasks lets you toggle flags or cancel duplicates with zero extra arrays.',
    dryRun: 'Single Number on [4, 1, 2, 1, 2]:\n0^4^1^2^1^2 = 4^(1^1)^(2^2) = 4^0^0 = 4.',
    complexity: 'Bit tricks run in O(1) per operation and O(1) extra space.',
  },
  'segment-fenwick-trees': {
    why: 'Imagine a live scoreboard where scores update every second AND viewers ask "total points of ranks 5..20?" — Fenwick/Segment Trees answer both fast.',
    dryRun: 'Fenwick add(3, +5) with n=8:\n- i=3 (011) -> update bit[3], i += 1 -> 4\n- i=4 (100) -> update bit[4], i += 4 -> 8\n- i=8 (1000) -> update bit[8], stop!',
    complexity: 'Build: O(n) / O(n log n). Point update & range query: O(log n) time. Space: O(n).',
  },
};

export function enrichTopicsWithFullContent(topics) {
  return topics.map((topic) => {
    const a2zNote = A2Z_NOTES_BY_SLUG[topic.slug];
    if (topic.slug === 'language-basics') {
      if (!a2zNote) return topic;
      return {
        ...topic,
        lesson: {
          ...topic.lesson,
          sections: [
            ...(topic.lesson?.sections || []),
            { heading: a2zNote.heading, body: a2zNote.body, codeCpp: '' },
          ],
        },
      };
    }
    const extra = FULL_SECTIONS_BY_SLUG[topic.slug];
    if (!extra) return topic;

    const existing = topic.lesson?.sections || [];
    const codeSnippet = topic.revisionCard?.cppExample || '';

    const fullSections = [
      {
        heading: '1. Why It Matters (Real-Life Example)',
        body: extra.why,
        codeCpp: '',
      },
      ...existing.map((sec, idx) => ({
        heading: sec.heading.startsWith('1.') || sec.heading.startsWith('2.') || sec.heading.startsWith('3.')
          ? `2.${idx + 1} ${sec.heading.replace(/^\d+\.\s*/, '')}`
          : sec.heading,
        body: sec.body,
        codeCpp: sec.codeCpp || '',
      })),
      {
        heading: '3. Step-by-Step Dry Run',
        body: extra.dryRun,
        codeCpp: '',
      },
      ...(codeSnippet
        ? [
            {
              heading: '4. Core C++ Pattern Template',
              body: `Keep this reusable template handy whenever you spot: ${topic.revisionCard?.patternToSpot || topic.shortTagline}`,
              codeCpp: codeSnippet,
            },
          ]
        : []),
      {
        heading: '5. Common Mistakes & Edge Cases',
        body: (topic.revisionCard?.commonMistakes || []).map((m, i) => `${i + 1}. ${m}`).join('\n') || 'Double-check empty inputs and index bounds.',
        codeCpp: '',
      },
      {
        heading: '6. Time & Space Complexity + Quick Summary',
        body: `${extra.complexity}\n\nTakeaway: ${topic.revisionCard?.keyIdea || topic.shortTagline}`,
        codeCpp: '',
      },
      ...(a2zNote
        ? [{ heading: `7. ${a2zNote.heading}`, body: a2zNote.body, codeCpp: '' }]
        : []),
    ];

    return {
      ...topic,
      lesson: {
        ...topic.lesson,
        estimatedMinutes: Math.max(topic.lesson?.estimatedMinutes || 10, 12),
        sections: fullSections,
      },
    };
  });
}
