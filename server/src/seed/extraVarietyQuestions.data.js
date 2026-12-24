const q = (topicSlug, title, leetcodeSlug, difficulty, acceptanceRate, hint = '', extra = {}) => ({
  topicSlug,
  title,
  leetcodeSlug,
  leetcodeUrl: `https://leetcode.com/problems/${leetcodeSlug}/`,
  difficulty,
  difficultyRank: difficulty === 'Easy' ? 1 : difficulty === 'Medium' ? 2 : 3,
  acceptanceRate,
  isVeryEasy: Boolean(extra.isVeryEasy),
  isChallenge: Boolean(extra.isChallenge),
  hint,
});

export const extraVarietyQuestionsSeed = [
  // Language Basics (loops, digits, conditions, simulation)
  q('language-basics', 'Count the Number of Consistent Strings', 'count-the-number-of-consistent-strings', 'Easy', 88.2, 'Check each character of a word against allowed set.'),
  q('language-basics', 'Sum Multiples', 'sum-multiples', 'Easy', 85.1, 'Loop 1..n checking divisible by 3, 5, or 7.'),
  q('language-basics', 'Count Odd Numbers in an Interval Range', 'count-odd-numbers-in-an-interval-range', 'Easy', 50.8, 'Count odds in [low, high] using math formula in O(1).'),
  q('language-basics', 'Difference Between Element Sum and Digit Sum of an Array', 'difference-between-element-sum-and-digit-sum-of-an-array', 'Easy', 84.5, 'Use a helper function to sum digits of each number.'),

  // Complexity (O(1) math, O(n) single pass, avoiding nested loops)
  q('complexity', 'Squares of a Sorted Array', 'squares-of-a-sorted-array', 'Easy', 73.1, 'Compare ends in O(n) instead of sorting in O(n log n).'),
  q('complexity', 'Decompress Run-Length Encoded List', 'decompress-run-length-encoded-list', 'Easy', 85.9, 'Analyze output-sensitive complexity O(sum of freqs).'),
  q('complexity', 'Sum of All Odd Length Subarrays', 'sum-of-all-odd-length-subarrays', 'Easy', 83.2, 'Try O(n³), optimize to O(n²) with prefix sums, then O(n) contribution.'),
  q('complexity', 'Matrix Diagonal Sum', 'matrix-diagonal-sum', 'Easy', 83.1, 'Sum both diagonals in O(n) time, subtract center once if n is odd.'),

  // Maths (number theory, modular math, combinatorics, geometry)
  q('maths', 'Reverse Integer', 'reverse-integer', 'Medium', 29.5, 'Check INT_MAX/10 and INT_MIN/10 before multiplying by 10.'),
  q('maths', 'Factorial Trailing Zeroes', 'factorial-trailing-zeroes', 'Medium', 44.3, 'Count factors of 5: n/5 + n/25 + n/125 + ...'),
  q('maths', 'Ugly Number', 'ugly-number', 'Easy', 42.2, 'Repeatedly divide out factors 2, 3, and 5.'),
  q('maths', 'Sqrt(x)', 'sqrtx', 'Easy', 39.8, 'Binary search the integer square root safely with long long.'),
  q('maths', 'Excel Sheet Column Title', 'excel-sheet-column-title', 'Easy', 42.3, 'Decrement columnNumber by 1 before % 26.'),

  // Sorting (custom comparators, counting sort, bucket sort, cyclic sort)
  q('sorting', 'Relative Sort Array', 'relative-sort-array', 'Easy', 74.6, 'Use frequency counting or a custom rank comparator.'),
  q('sorting', 'Sort Array By Parity', 'sort-array-by-parity', 'Easy', 76.2, 'Partition evens before odds in one pass.'),
  q('sorting', 'H-Index', 'h-index', 'Medium', 39.7, 'Sort descending or use bucket counts.'),
  q('sorting', 'Custom Sort String', 'custom-sort-string', 'Medium', 71.1, 'Emit characters in order using frequency counts.'),
  q('sorting', 'First Missing Positive', 'first-missing-positive', 'Hard', 40.3, 'Cyclic sort: place each value x at index x - 1.', { isChallenge: true }),

  // Searching (binary search on answer, lower/upper bound, matrix)
  q('searching', 'Capacity To Ship Packages Within D Days', 'capacity-to-ship-packages-within-d-days', 'Medium', 70.9, 'Binary search capacity between max(weights) and sum(weights).'),
  q('searching', 'Split Array Largest Sum', 'split-array-largest-sum', 'Hard', 56.9, 'Binary search the maximum subarray sum allowed.', { isChallenge: true }),
  q('searching', 'Search a 2D Matrix II', 'search-a-2d-matrix-ii', 'Medium', 54.0, 'Start from top-right corner and eliminate a row or column each step.'),
  q('searching', 'Single Element in a Sorted Array', 'single-element-in-a-sorted-array', 'Medium', 59.1, 'Check index parity of pairs around mid.'),
  q('searching', 'Peak Index in a Mountain Array', 'peak-index-in-a-mountain-array', 'Medium', 68.1, 'Compare arr[mid] with arr[mid + 1].'),

  // Prefix Sums (2D prefix, difference array, product prefix)
  q('prefix-sums', 'Contiguous Array', 'contiguous-array', 'Medium', 49.0, 'Replace 0 with -1 and track earliest prefix sum index.'),
  q('prefix-sums', 'Continuous Subarray Sum', 'continuous-subarray-sum', 'Medium', 30.3, 'Store first index of each prefix sum mod k.'),
  q('prefix-sums', 'Range Sum Query 2D - Immutable', 'range-sum-query-2d-immutable', 'Medium', 55.7, 'Use inclusion-exclusion on 2D prefix sums.'),
  q('prefix-sums', 'Minimum Value to Get Positive Step by Step Sum', 'minimum-value-to-get-positive-step-by-step-sum', 'Easy', 64.9, 'Find minimum prefix sum and offset to stay >= 1.'),
  q('prefix-sums', 'Corporate Flight Bookings', 'corporate-flight-bookings', 'Medium', 62.9, 'Use a difference array for O(1) range additions.'),

  // Recursion (divide & conquer, helper design, memo intro)
  q('recursion', 'Swap Nodes in Pairs', 'swap-nodes-in-pairs', 'Medium', 65.8, 'Swap first two nodes and recurse on rest.'),
  q('recursion', 'K-th Symbol in Grammar', 'k-th-symbol-in-grammar', 'Medium', 46.7, 'Trace parent position in previous row.'),
  q('recursion', 'Different Ways to Add Parentheses', 'different-ways-to-add-parentheses', 'Medium', 72.1, 'Split at every operator and combine left/right results.'),
  q('recursion', 'Predict the Winner', 'predict-the-winner', 'Medium', 55.4, 'Minimax recursion tracking score difference of [l..r].'),

  // Stacks (expression parsing, monotonic, design)
  q('stacks', 'Remove All Adjacent Duplicates In String', 'remove-all-adjacent-duplicates-in-string', 'Easy', 70.6, 'Pop if current char equals back of result string.'),
  q('stacks', 'Simplify Path', 'simplify-path', 'Medium', 45.7, 'Split by /, skip ., pop on ..'),
  q('stacks', 'Basic Calculator II', 'basic-calculator-ii', 'Medium', 44.8, 'Evaluate * and / immediately using a stack.'),
  q('stacks', 'Remove K Digits', 'remove-k-digits', 'Medium', 34.1, 'Monotonic increasing stack of digits.'),
  q('stacks', 'Online Stock Span', 'online-stock-span', 'Medium', 66.8, 'Store {price, span} pairs on a monotonic stack.'),

  // Queues & Deques (simulation, BFS wave, monotonic deque)
  q('queues', 'Dota2 Senate', 'dota2-senate', 'Medium', 48.2, 'Two queues storing active indices for each party.'),
  q('queues', 'Design Front Middle Back Queue', 'design-front-middle-back-queue', 'Medium', 56.9, 'Balance two deques of equal size.'),
  q('queues', 'Jump Game VI', 'jump-game-vi', 'Medium', 45.8, 'DP optimized with a monotonic decreasing deque.'),
  q('queues', 'Reveal Cards In Increasing Order', 'reveal-cards-in-increasing-order', 'Medium', 82.9, 'Simulate index positions using a queue.'),

  // BST (construction, recovery, iterators, ranges)
  q('bst', 'Convert Sorted Array to Binary Search Tree', 'convert-sorted-array-to-binary-search-tree', 'Easy', 73.1, 'Pick mid as root and recurse on left and right halves.'),
  q('bst', 'Insert into a Binary Search Tree', 'insert-into-a-binary-search-tree', 'Medium', 73.5, 'Walk left/right until hitting a null child slot.'),
  q('bst', 'Range Sum of BST', 'range-sum-of-bst', 'Easy', 87.2, 'Prune subtrees completely outside [low, high].'),
  q('bst', 'Two Sum IV - Input is a BST', 'two-sum-iv-input-is-a-bst', 'Easy', 61.9, 'Inorder gives sorted array -> run two pointers or use a set.'),
  q('bst', 'Binary Search Tree Iterator', 'binary-search-tree-iterator', 'Medium', 73.8, 'Controlled inorder traversal using a stack of left nodes.'),

  // Heaps (merge k, k pairs, scheduling, greedy heap)
  q('heaps', 'Sort Characters By Frequency', 'sort-characters-by-frequency', 'Medium', 73.5, 'Count frequencies and pop from a max-heap.'),
  q('heaps', 'Find K Pairs with Smallest Sums', 'find-k-pairs-with-smallest-sums', 'Medium', 40.3, 'Use a min-heap seeded with (i, 0) pairs.'),
  q('heaps', 'IPO', 'ipo', 'Hard', 53.0, 'Sort by capital, pick highest profit from a max-heap.', { isChallenge: true }),
  q('heaps', 'Furthest Building You Can Reach', 'furthest-building-you-can-reach', 'Medium', 50.0, 'Use a min-heap for largest climbs covered by ladders.'),
  q('heaps', 'Single-Threaded CPU', 'single-threaded-cpu', 'Medium', 45.7, 'Sort by enqueue time, pick shortest duration from min-heap.'),

  // Backtracking (board, strings, duplicate skipping)
  q('backtracking', 'Combination Sum II', 'combination-sum-ii', 'Medium', 56.6, 'Sort and skip duplicates at the same recursion depth.'),
  q('backtracking', 'Permutations II', 'permutations-ii', 'Medium', 60.4, 'Sort and skip used duplicate siblings.'),
  q('backtracking', 'Restore IP Addresses', 'restore-ip-addresses', 'Medium', 51.6, 'Try 1–3 digit segments with no leading zeros and value <= 255.'),
  q('backtracking', 'Sudoku Solver', 'sudoku-solver', 'Hard', 63.3, 'Track row/col/box used arrays for fast pruning.', { isChallenge: true }),

  // Greedy (intervals, array jumps, sorting-based)
  q('greedy', 'Can Place Flowers', 'can-place-flowers', 'Easy', 28.9, 'Plant greedily whenever both neighbors are empty.'),
  q('greedy', 'Valid Parenthesis String', 'valid-parenthesis-string', 'Medium', 38.4, 'Track minOpen and maxOpen range of open brackets.'),
  q('greedy', 'Candy', 'candy', 'Hard', 44.1, 'Two passes: left-to-right then right-to-left.', { isChallenge: true }),
  q('greedy', 'Queue Reconstruction by Height', 'queue-reconstruction-by-height', 'Medium', 73.7, 'Sort tall-first, then insert at index k.'),

  // Intervals (merge, sweep line, overlap counting)
  q('intervals', 'Remove Covered Intervals', 'remove-covered-intervals', 'Medium', 56.4, 'Sort by start asc, end desc, and track maxEnd.'),
  q('intervals', 'Car Pooling', 'car-pooling', 'Medium', 56.2, 'Difference array across stop timestamps.'),
  q('intervals', 'Divide Intervals Into Minimum Number of Groups', 'divide-intervals-into-minimum-number-of-groups', 'Medium', 65.5, 'Sweep line or min-heap of active group end times.'),

  // Union-Find (DSU applications)
  q('union-find', 'Evaluate Division', 'evaluate-division', 'Medium', 62.6, 'DFS/BFS or weighted Union-Find over ratio graph.'),
  q('union-find', 'Swim in Rising Water', 'swim-in-rising-water', 'Hard', 62.2, 'Dijkstra or DSU sorting cells by elevation.', { isChallenge: true }),
  q('union-find', 'Regions Cut By Slashes', 'regions-cut-by-slashes', 'Medium', 76.7, 'Split each cell into 4 triangles and union adjacent edges.'),

  // Tries (XOR trie, autocomplete, dict)
  q('tries', 'Search Suggestions System', 'search-suggestions-system', 'Medium', 65.0, 'Sort products + prefix binary search or Trie.'),
  q('tries', 'Maximum XOR of Two Numbers in an Array', 'maximum-xor-of-two-numbers-in-an-array', 'Medium', 53.7, 'Bitwise Trie checking opposite bit from MSB to LSB.'),
  q('tries', 'Map Sum Pairs', 'map-sum-pairs', 'Medium', 56.9, 'Store running prefix sum inside each Trie node.'),

  // Bit Manipulation (masks, shifts, arithmetic)
  q('bit-manipulation', 'Power of Four', 'power-of-four', 'Easy', 48.7, 'Power of two AND single bit sits in an even position.'),
  q('bit-manipulation', 'Bitwise AND of Numbers Range', 'bitwise-and-of-numbers-range', 'Medium', 47.2, 'Find common binary prefix of left and right.'),
  q('bit-manipulation', 'Single Number III', 'single-number-iii', 'Medium', 70.6, 'XOR all, split by lowest differing set bit.'),
  q('bit-manipulation', 'Hamming Distance', 'hamming-distance', 'Easy', 75.8, 'Count 1-bits in x ^ y.'),

  // Segment & Fenwick Trees (range queries & updates)
  q('segment-fenwick-trees', 'My Calendar II', 'my-calendar-ii', 'Medium', 62.3, 'Track double bookings or use sweep-line map.'),
  q('segment-fenwick-trees', 'My Calendar III', 'my-calendar-iii', 'Hard', 71.7, 'Ordered map sweep-line for max k-booking.', { isChallenge: true }),
  q('segment-fenwick-trees', 'Queries on a Permutation With Key', 'queries-on-a-permutation-with-key', 'Medium', 84.5, 'Fenwick tree or simulation for small m.'),
];
