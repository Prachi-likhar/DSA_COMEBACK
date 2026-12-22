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

export const moreQuestionsSeed = [
  // Two Pointers
  q('two-pointers', 'Move Zeroes', 'move-zeroes', 'Easy', 62.2, 'Use a write pointer for non-zero items.', { isVeryEasy: true }),
  q('two-pointers', 'Remove Duplicates from Sorted Array', 'remove-duplicates-from-sorted-array', 'Easy', 58.1, 'Read scans forward; write keeps unique values.'),
  q('two-pointers', 'Two Sum II - Input Array Is Sorted', 'two-sum-ii-input-array-is-sorted', 'Medium', 62.3, 'Move left/right inward based on sum.'),
  q('two-pointers', 'Container With Most Water', 'container-with-most-water', 'Medium', 56.5, 'Always move the shorter wall inward.'),
  q('two-pointers', '3Sum', '3sum', 'Medium', 35.7, 'Sort, fix i, then run two pointers skipping duplicates.', { isChallenge: true }),

  // Sliding Window
  q('sliding-window', 'Maximum Average Subarray I', 'maximum-average-subarray-i', 'Easy', 44.3, 'Maintain a fixed window sum of size k.'),
  q('sliding-window', 'Best Time to Buy and Sell Stock', 'best-time-to-buy-and-sell-stock', 'Easy', 54.3, 'Track lowest buy price seen so far.'),
  q('sliding-window', 'Longest Substring Without Repeating Characters', 'longest-substring-without-repeating-characters', 'Medium', 35.7, 'Expand right, shrink left when a duplicate enters.'),
  q('sliding-window', 'Minimum Size Subarray Sum', 'minimum-size-subarray-sum', 'Medium', 48.0, 'Shrink left inside a while loop while sum >= target.'),
  q('sliding-window', 'Minimum Window Substring', 'minimum-window-substring', 'Hard', 44.1, 'Track satisfied character count across need map.', { isChallenge: true }),

  // Prefix Sums
  q('prefix-sums', 'Find Pivot Index', 'find-pivot-index', 'Easy', 59.0, 'Right sum is total - leftSum - nums[i].'),
  q('prefix-sums', 'Find the Highest Altitude', 'find-the-highest-altitude', 'Easy', 83.7, 'Keep a running prefix sum starting from 0.'),
  q('prefix-sums', 'Range Sum Query - Immutable', 'range-sum-query-immutable', 'Easy', 66.2, 'Precompute pref[n + 1].'),
  q('prefix-sums', 'Product of Array Except Self', 'product-of-array-except-self', 'Medium', 66.8, 'Multiply prefix products by suffix products.'),
  q('prefix-sums', 'Subarray Sum Equals K', 'subarray-sum-equals-k', 'Medium', 44.4, 'Seed hash map with {0: 1} and count freq[cur - k].', { isChallenge: true }),

  // Recursion
  q('recursion', 'Fibonacci Number', 'fibonacci-number', 'Easy', 72.1, 'Base cases n == 0 and n == 1.'),
  q('recursion', 'Power of Two', 'power-of-two', 'Easy', 48.0, 'Halve n recursively while even.'),
  q('recursion', 'Power of Three', 'power-of-three', 'Easy', 47.4, 'Divide by 3 recursively until n == 1.'),
  q('recursion', 'Pow(x, n)', 'powx-n', 'Medium', 35.8, 'Binary exponentiation halves n each call.'),
  q('recursion', 'Generate Parentheses', 'generate-parentheses', 'Medium', 75.8, 'Track remaining open and close counts.', { isChallenge: true }),

  // Linked Lists
  q('linked-lists', 'Middle of the Linked List', 'middle-of-the-linked-list', 'Easy', 79.4, 'Fast moves 2 steps, slow moves 1.'),
  q('linked-lists', 'Reverse Linked List', 'reverse-linked-list', 'Easy', 78.0, 'Track prev, cur, and next.'),
  q('linked-lists', 'Merge Two Sorted Lists', 'merge-two-sorted-lists', 'Easy', 65.7, 'Use a dummy head node.'),
  q('linked-lists', 'Linked List Cycle', 'linked-list-cycle', 'Easy', 51.3, 'Fast/slow pointers meet if there is a cycle.'),
  q('linked-lists', 'Remove Nth Node From End of List', 'remove-nth-node-from-end-of-list', 'Medium', 47.1, 'Keep an n-node gap between fast and slow.', { isChallenge: true }),

  // Stacks
  q('stacks', 'Valid Parentheses', 'valid-parentheses', 'Easy', 41.4, 'Push openers, match top on closers.'),
  q('stacks', 'Baseball Game', 'baseball-game', 'Easy', 77.6, 'Simulate score history on a stack.'),
  q('stacks', 'Min Stack', 'min-stack', 'Medium', 55.3, 'Store {value, currentMin} pairs.'),
  q('stacks', 'Daily Temperatures', 'daily-temperatures', 'Medium', 66.5, 'Monotonic decreasing stack of indices.'),
  q('stacks', 'Largest Rectangle in Histogram', 'largest-rectangle-in-histogram', 'Hard', 45.8, 'Pop taller bars to compute their max width.', { isChallenge: true }),

  // Queues
  q('queues', 'Number of Recent Calls', 'number-of-recent-calls', 'Easy', 76.9, 'Pop timestamps older than t - 3000.'),
  q('queues', 'Implement Stack using Queues', 'implement-stack-using-queues', 'Easy', 65.8, 'Rotate previous elements after pushing.'),
  q('queues', 'Implement Queue using Stacks', 'implement-queue-using-stacks', 'Easy', 67.3, 'Transfer input stack to output stack lazily.'),
  q('queues', 'Design Circular Queue', 'design-circular-queue', 'Medium', 52.3, 'Use modulo % k for wrap-around.'),
  q('queues', 'Sliding Window Maximum', 'sliding-window-maximum', 'Hard', 46.9, 'Monotonic decreasing deque of indices.', { isChallenge: true }),

  // Trees
  q('trees', 'Maximum Depth of Binary Tree', 'maximum-depth-of-binary-tree', 'Easy', 76.3, '1 + max(leftDepth, rightDepth).'),
  q('trees', 'Invert Binary Tree', 'invert-binary-tree', 'Easy', 78.2, 'Swap left and right recursively.'),
  q('trees', 'Same Tree', 'same-tree', 'Easy', 63.6, 'Both null -> true; values equal & children equal.'),
  q('trees', 'Diameter of Binary Tree', 'diameter-of-binary-tree', 'Easy', 61.9, 'Track max(leftH + rightH) while returning height.'),
  q('trees', 'Binary Tree Level Order Traversal', 'binary-tree-level-order-traversal', 'Medium', 68.9, 'Snapshot q.size() each BFS level.', { isChallenge: true }),

  // BST
  q('bst', 'Search in a Binary Search Tree', 'search-in-a-binary-search-tree', 'Easy', 80.7, 'Go left if smaller, right if larger.'),
  q('bst', 'Lowest Common Ancestor of a Binary Search Tree', 'lowest-common-ancestor-of-a-binary-search-tree', 'Medium', 66.5, 'Return first node where p and q split.'),
  q('bst', 'Validate Binary Search Tree', 'validate-binary-search-tree', 'Medium', 33.6, 'Pass (lo, hi) long long bounds downward.'),
  q('bst', 'Kth Smallest Element in a BST', 'kth-smallest-element-in-a-bst', 'Medium', 74.1, 'Stop at the k-th node in inorder traversal.'),
  q('bst', 'Delete Node in a BST', 'delete-node-in-a-bst', 'Medium', 52.2, 'Replace with inorder successor when 2 children exist.', { isChallenge: true }),

  // Heaps
  q('heaps', 'Last Stone Weight', 'last-stone-weight', 'Easy', 65.4, 'Pop top two from a max-heap.'),
  q('heaps', 'Kth Largest Element in a Stream', 'kth-largest-element-in-a-stream', 'Easy', 59.3, 'Maintain a min-heap of size k.'),
  q('heaps', 'Kth Largest Element in an Array', 'kth-largest-element-in-an-array', 'Medium', 67.3, 'Min-heap of size k in O(n log k).'),
  q('heaps', 'Top K Frequent Elements', 'top-k-frequent-elements', 'Medium', 63.6, 'Count frequencies, then keep size-k min-heap.'),
  q('heaps', 'Find Median from Data Stream', 'find-median-from-data-stream', 'Hard', 52.5, 'Balance a max-heap (left) and min-heap (right).', { isChallenge: true }),

  // Backtracking
  q('backtracking', 'Subsets', 'subsets', 'Medium', 79.4, 'Choose include or exclude at each index.'),
  q('backtracking', 'Permutations', 'permutations', 'Medium', 79.4, 'Track used[] or swap in place.'),
  q('backtracking', 'Combinations', 'combinations', 'Medium', 71.7, 'Pick next starting index i + 1.'),
  q('backtracking', 'Combination Sum', 'combination-sum', 'Medium', 73.1, 'Reuse index i while target >= 0.'),
  q('backtracking', 'N-Queens', 'n-queens', 'Hard', 70.3, 'Track occupied cols and diagonals.', { isChallenge: true }),

  // Greedy
  q('greedy', 'Assign Cookies', 'assign-cookies', 'Easy', 53.1, 'Sort both arrays and match smallest first.'),
  q('greedy', 'Lemonade Change', 'lemonade-change', 'Easy', 57.6, 'Give $10 + $5 before three $5 bills.'),
  q('greedy', 'Jump Game', 'jump-game', 'Medium', 38.8, 'Track farthest reachable index.'),
  q('greedy', 'Jump Game II', 'jump-game-ii', 'Medium', 40.9, 'BFS-style jump ranges.'),
  q('greedy', 'Gas Station', 'gas-station', 'Medium', 45.7, 'Reset start whenever tank drops below 0.', { isChallenge: true }),

  // Intervals
  q('intervals', 'Merge Intervals', 'merge-intervals', 'Medium', 48.2, 'Sort by start and merge overlapping ends.'),
  q('intervals', 'Insert Interval', 'insert-interval', 'Medium', 42.4, 'Before, merge overlapping, then after.'),
  q('intervals', 'Non-overlapping Intervals', 'non-overlapping-intervals', 'Medium', 54.4, 'Sort by end time and count conflicts.'),
  q('intervals', 'Minimum Number of Arrows to Burst Balloons', 'minimum-number-of-arrows-to-burst-balloons', 'Medium', 59.3, 'Sort by end time and shoot at end.'),
  q('intervals', 'My Calendar I', 'my-calendar-i', 'Medium', 56.8, 'Check overlap condition s1 < e2 && s2 < e1.', { isChallenge: true }),

  // Graphs
  q('graphs', 'Find if Path Exists in Graph', 'find-if-path-exists-in-graph', 'Easy', 53.4, 'Run BFS or DFS from source.'),
  q('graphs', 'Flood Fill', 'flood-fill', 'Easy', 65.2, 'Guard against newColor == oldColor.'),
  q('graphs', 'Number of Islands', 'number-of-islands', 'Medium', 60.6, 'DFS/BFS each unvisited land cell.'),
  q('graphs', 'Rotting Oranges', 'rotting-oranges', 'Medium', 55.3, 'Multi-source BFS from all initial rotten cells.'),
  q('graphs', 'Course Schedule', 'course-schedule', 'Medium', 47.7, 'Detect cycle using Kahn’s topological BFS.', { isChallenge: true }),

  // Union-Find
  q('union-find', 'Number of Provinces', 'number-of-provinces', 'Medium', 67.4, 'Union connected cities and count roots.'),
  q('union-find', 'Redundant Connection', 'redundant-connection', 'Medium', 64.0, 'Return the first edge where find(a) == find(b).'),
  q('union-find', 'Accounts Merge', 'accounts-merge', 'Medium', 58.3, 'Union accounts sharing an email.'),
  q('union-find', 'Satisfiability of Equality Equations', 'satisfiability-of-equality-equations', 'Medium', 50.9, 'Process == first, then check != conflicts.'),
  q('union-find', 'Most Stones Removed with Same Row or Column', 'most-stones-removed-with-same-row-or-column', 'Medium', 62.1, 'Answer is stones minus connected components.', { isChallenge: true }),

  // Dynamic Programming
  q('dynamic-programming', 'Climbing Stairs', 'climbing-stairs', 'Easy', 53.1, 'dp[i] = dp[i-1] + dp[i-2].'),
  q('dynamic-programming', 'Min Cost Climbing Stairs', 'min-cost-climbing-stairs', 'Easy', 66.2, 'Take min of stepping from i-1 or i-2.'),
  q('dynamic-programming', 'House Robber', 'house-robber', 'Medium', 51.6, 'Either skip or rob + dp[i-2].'),
  q('dynamic-programming', 'Coin Change', 'coin-change', 'Medium', 45.1, 'Fill dp[amount] with min coins.'),
  q('dynamic-programming', 'Longest Increasing Subsequence', 'longest-increasing-subsequence', 'Medium', 56.5, 'O(n²) dp or O(n log n) patience tails.', { isChallenge: true }),

  // Tries
  q('tries', 'Implement Trie (Prefix Tree)', 'implement-trie-prefix-tree', 'Medium', 66.6, 'Array of 26 children + isEnd flag.'),
  q('tries', 'Design Add and Search Words Data Structure', 'design-add-and-search-words-data-structure', 'Medium', 46.2, 'Recurse across all children on dot wildcard.'),
  q('tries', 'Replace Words', 'replace-words', 'Medium', 68.1, 'Stop at first matching root prefix.'),
  q('tries', 'Longest Common Prefix', 'longest-common-prefix', 'Easy', 44.1, 'Walk shared prefix path.'),
  q('tries', 'Word Search II', 'word-search-ii', 'Hard', 36.8, 'Combine grid backtracking with a Trie.', { isChallenge: true }),

  // Bit Manipulation
  q('bit-manipulation', 'Single Number', 'single-number', 'Easy', 74.4, 'XOR all elements together.'),
  q('bit-manipulation', 'Number of 1 Bits', 'number-of-1-bits', 'Easy', 72.7, 'Repeat n &= (n - 1) and count.'),
  q('bit-manipulation', 'Counting Bits', 'counting-bits', 'Easy', 79.1, 'dp[i] = dp[i >> 1] + (i & 1).'),
  q('bit-manipulation', 'Reverse Bits', 'reverse-bits', 'Easy', 61.1, 'Shift res left and OR lowest bit of n.'),
  q('bit-manipulation', 'Sum of Two Integers', 'sum-of-two-integers', 'Medium', 52.8, 'XOR for sum without carry, (a & b) << 1 for carry.', { isChallenge: true }),

  // Segment & Fenwick Trees
  q('segment-fenwick-trees', 'Range Sum Query - Mutable', 'range-sum-query-mutable', 'Medium', 41.3, 'Classic Fenwick Tree / Segment Tree template.'),
  q('segment-fenwick-trees', 'Count of Smaller Numbers After Self', 'count-of-smaller-numbers-after-self', 'Hard', 42.6, 'Coordinate compress + Fenwick query from right.'),
  q('segment-fenwick-trees', 'Reverse Pairs', 'reverse-pairs', 'Hard', 31.3, 'Merge sort or BIT with coordinate compression.'),
  q('segment-fenwick-trees', 'Count of Range Sum', 'count-of-range-sum', 'Hard', 36.3, 'Prefix sums + merge sort or BIT.'),
  q('segment-fenwick-trees', 'Create Sorted Array through Instructions', 'create-sorted-array-through-instructions', 'Hard', 38.7, 'Track smaller and larger counts using BIT.', { isChallenge: true }),
];
