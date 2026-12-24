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

export const interviewQuestionsSeed = [
  // Arrays (high-yield interview classics)
  q('arrays', 'Rotate Array', 'rotate-array', 'Medium', 41.8, 'Reverse whole array, then first k, then remaining n-k.'),
  q('arrays', 'Majority Element', 'majority-element', 'Easy', 65.4, 'Boyer-Moore voting cancels non-majority pairs in O(1) space.'),
  q('arrays', 'Majority Element II', 'majority-element-ii', 'Medium', 53.0, 'At most two elements can appear more than n/3 times.'),
  q('arrays', 'Set Matrix Zeroes', 'set-matrix-zeroes', 'Medium', 57.6, 'Use first row and column as in-place markers.'),
  q('arrays', 'Spiral Matrix', 'spiral-matrix', 'Medium', 51.6, 'Shrink four boundaries: top, bottom, left, right.'),
  q('arrays', 'Rotate Image', 'rotate-image', 'Medium', 76.2, 'Transpose the matrix, then reverse each row.'),
  q('arrays', 'Pascal\'s Triangle', 'pascals-triangle', 'Easy', 75.5, 'Each inner element is the sum of two elements above it.'),
  q('arrays', 'Next Permutation', 'next-permutation', 'Medium', 41.5, 'Find rightmost dip, swap with next larger on right, reverse suffix.', { isChallenge: true }),
  q('arrays', 'Maximum Product Subarray', 'maximum-product-subarray', 'Medium', 34.1, 'Track both current max and current min because negatives flip signs.'),

  // Strings
  q('strings', 'Longest Palindromic Substring', 'longest-palindromic-substring', 'Medium', 34.8, 'Expand around every center (odd and even lengths).'),
  q('strings', 'Reverse Words in a String', 'reverse-words-in-a-string', 'Medium', 47.4, 'Trim extra spaces, split/collect words, reverse order.'),
  q('strings', 'Isomorphic Strings', 'isomorphic-strings', 'Easy', 45.8, 'Maintain two-way character mapping.'),
  q('strings', 'Rotate String', 'rotate-string', 'Easy', 63.0, 'Same length and goal is substring of s + s.'),
  q('strings', 'String to Integer (atoi)', 'string-to-integer-atoi', 'Medium', 18.2, 'Skip spaces, read sign, guard overflow before multiplying by 10.'),
  q('strings', 'Roman to Integer', 'roman-to-integer', 'Easy', 63.2, 'Subtract if current symbol is smaller than next symbol.'),
  q('strings', 'Palindromic Substrings', 'palindromic-substrings', 'Medium', 70.9, 'Expand around each odd and even center counting matches.'),
  q('strings', 'Decode String', 'decode-string', 'Medium', 60.2, 'Use stacks for repeat counts and previous strings.'),

  // Hashing
  q('hashing', 'Longest Consecutive Sequence', 'longest-consecutive-sequence', 'Medium', 47.4, 'Put all nums in a set; only start counting at x when x-1 is absent.'),
  q('hashing', 'Ransom Note', 'ransom-note', 'Easy', 63.2, 'Count magazine letters in int cnt[26].'),
  q('hashing', 'Intersection of Two Arrays', 'intersection-of-two-arrays', 'Easy', 75.5, 'Store first array in an unordered_set.'),
  q('hashing', 'First Unique Character in a String', 'first-unique-character-in-a-string', 'Easy', 62.7, 'Count frequencies once, return first index with count 1.'),
  q('hashing', 'Subarray Sums Divisible by K', 'subarray-sums-divisible-by-k', 'Medium', 55.4, 'Normalize negative remainders with ((rem % k) + k) % k.'),
  q('hashing', 'LRU Cache', 'lru-cache', 'Medium', 43.7, 'Combine doubly linked list with hash map for O(1) get/put.', { isChallenge: true }),

  // Sorting & Searching (Binary Search on Answer)
  q('sorting', 'Merge Sorted Array', 'merge-sorted-array', 'Easy', 51.3, 'Fill from the back so you never overwrite nums1 values.'),
  q('sorting', 'K Closest Points to Origin', 'k-closest-points-to-origin', 'Medium', 67.1, 'Sort or use a size-k max-heap by x² + y².'),
  q('sorting', 'Largest Number', 'largest-number', 'Medium', 40.3, 'Custom comparator: compare a+b > b+a.'),
  q('searching', 'Search in Rotated Sorted Array', 'search-in-rotated-sorted-array', 'Medium', 41.7, 'One half is always sorted — check if target sits inside it.'),
  q('searching', 'Find Minimum in Rotated Sorted Array', 'find-minimum-in-rotated-sorted-array', 'Medium', 51.5, 'Compare nums[mid] with nums[r].'),
  q('searching', 'Find Peak Element', 'find-peak-element', 'Medium', 46.2, 'Move toward the rising neighbor.'),
  q('searching', 'Koko Eating Bananas', 'koko-eating-bananas', 'Medium', 48.6, 'Binary search the eating speed between 1 and max(piles).'),
  q('searching', 'Search a 2D Matrix', 'search-a-2d-matrix', 'Medium', 51.1, 'Treat m×n matrix as a sorted 1D array of length m*n.'),
  q('searching', 'Median of Two Sorted Arrays', 'median-of-two-sorted-arrays', 'Hard', 42.1, 'Binary search the partition on the shorter array.', { isChallenge: true }),

  // Two Pointers & Sliding Window
  q('two-pointers', 'Valid Palindrome II', 'valid-palindrome-ii', 'Easy', 41.8, 'On first mismatch, try skipping either left or right once.'),
  q('two-pointers', '4Sum', '4sum', 'Medium', 37.0, 'Fix i and j, run two pointers, cast sum to long long.'),
  q('two-pointers', 'Trapping Rain Water', 'trapping-rain-water', 'Hard', 63.4, 'Track leftMax and rightMax while moving smaller end inward.', { isChallenge: true }),
  q('sliding-window', 'Longest Repeating Character Replacement', 'longest-repeating-character-replacement', 'Medium', 55.6, 'Valid when (windowLen - maxFreq) <= k.'),
  q('sliding-window', 'Permutation in String', 'permutation-in-string', 'Medium', 46.4, 'Fixed window of size s1.size() comparing freq[26].'),
  q('sliding-window', 'Fruit Into Baskets', 'fruit-into-baskets', 'Medium', 45.2, 'Longest subarray with at most 2 distinct values.'),

  // Linked Lists
  q('linked-lists', 'Linked List Cycle II', 'linked-list-cycle-ii', 'Medium', 53.0, 'After meeting, reset one pointer to head and step both by 1.'),
  q('linked-lists', 'Add Two Numbers', 'add-two-numbers', 'Medium', 44.5, 'Carry digit across nodes using a dummy head.'),
  q('linked-lists', 'Intersection of Two Linked Lists', 'intersection-of-two-linked-lists', 'Easy', 59.3, 'Switch pointer to other head at end so both travel equal length.'),
  q('linked-lists', 'Palindrome Linked List', 'palindrome-linked-list', 'Easy', 54.4, 'Find midpoint, reverse second half, compare.'),
  q('linked-lists', 'Copy List with Random Pointer', 'copy-list-with-random-pointer', 'Medium', 58.2, 'Map original nodes to clones or interleave copies.'),
  q('linked-lists', 'Merge k Sorted Lists', 'merge-k-sorted-lists', 'Hard', 54.6, 'Use a min-heap of list heads.', { isChallenge: true }),

  // Stacks & Queues
  q('stacks', 'Evaluate Reverse Polish Notation', 'evaluate-reverse-polish-notation', 'Medium', 52.8, 'Pop b then a, push result back.'),
  q('stacks', 'Next Greater Element I', 'next-greater-element-i', 'Easy', 73.6, 'Monotonic decreasing stack on nums2 stored in a map.'),
  q('stacks', 'Asteroid Collision', 'asteroid-collision', 'Medium', 44.8, 'Collide only when stack top > 0 and incoming < 0.'),
  q('stacks', 'Car Fleet', 'car-fleet', 'Medium', 52.1, 'Sort by position descending and compare arrival times.'),
  q('queues', 'Time Needed to Buy Tickets', 'time-needed-to-buy-tickets', 'Easy', 69.8, 'Count turns directly or simulate with a queue.'),

  // Trees & BST
  q('trees', 'Balanced Binary Tree', 'balanced-binary-tree', 'Easy', 53.6, 'Return -1 immediately when any subtree is unbalanced.'),
  q('trees', 'Symmetric Tree', 'symmetric-tree', 'Easy', 57.9, 'Mirror-compare left->left with right->right and left->right with right->left.'),
  q('trees', 'Binary Tree Right Side View', 'binary-tree-right-side-view', 'Medium', 64.5, 'Record the last node of each BFS level.'),
  q('trees', 'Lowest Common Ancestor of a Binary Tree', 'lowest-common-ancestor-of-a-binary-tree', 'Medium', 64.6, 'Return root if both left and right find a target.'),
  q('trees', 'Path Sum', 'path-sum', 'Easy', 51.7, 'Subtract node->val until reaching a leaf.'),
  q('trees', 'Construct Binary Tree from Preorder and Inorder', 'construct-binary-tree-from-preorder-and-inorder-traversal', 'Medium', 65.4, 'Preorder gives root; hash map locates split in inorder.'),
  q('trees', 'Binary Tree Maximum Path Sum', 'binary-tree-maximum-path-sum', 'Hard', 40.6, 'Clamp negative child gains to 0.', { isChallenge: true }),
  q('trees', 'Serialize and Deserialize Binary Tree', 'serialize-and-deserialize-binary-tree', 'Hard', 57.9, 'Preorder or BFS with null markers.', { isChallenge: true }),

  // Heaps & Backtracking
  q('heaps', 'Task Scheduler', 'task-scheduler', 'Medium', 60.4, 'Use max-heap or greedy idle-slot math formula.'),
  q('heaps', 'Reorganize String', 'reorganize-string', 'Medium', 55.3, 'Always place highest remaining frequency not used last.'),
  q('backtracking', 'Word Search', 'word-search', 'Medium', 44.0, 'DFS with in-place visited mark and restore.'),
  q('backtracking', 'Subsets II', 'subsets-ii', 'Medium', 58.3, 'Sort first and skip duplicate elements at same depth.'),
  q('backtracking', 'Palindrome Partitioning', 'palindrome-partitioning', 'Medium', 70.6, 'Cut whenever s[start..end] is a palindrome.'),
  q('backtracking', 'Letter Combinations of a Phone Number', 'letter-combinations-of-a-phone-number', 'Medium', 62.2, 'Backtrack through digit-to-letters mapping.'),

  // Greedy & Intervals
  q('greedy', 'Best Time to Buy and Sell Stock II', 'best-time-to-buy-and-sell-stock-ii', 'Medium', 68.1, 'Sum every positive day-over-day increase.'),
  q('greedy', 'Partition Labels', 'partition-labels', 'Medium', 79.9, 'Track last occurrence of each character.'),
  q('greedy', 'Hand of Straights', 'hand-of-straights', 'Medium', 56.9, 'Always form consecutive groups from the smallest remaining card.'),
  q('intervals', 'Interval List Intersections', 'interval-list-intersections', 'Medium', 72.1, 'Two pointers; intersect is [max(starts), min(ends)].'),

  // Graphs & Union-Find
  q('graphs', 'Clone Graph', 'clone-graph', 'Medium', 59.8, 'Map original node pointer to cloned node during DFS/BFS.'),
  q('graphs', 'Course Schedule II', 'course-schedule-ii', 'Medium', 51.8, 'Output topological order from Kahn’s BFS.'),
  q('graphs', 'Pacific Atlantic Water Flow', 'pacific-atlantic-water-flow', 'Medium', 56.3, 'Reverse DFS/BFS from both ocean borders.'),
  q('graphs', 'Max Area of Island', 'max-area-of-island', 'Medium', 72.7, 'Return 1 + area of 4 connected land neighbors.'),
  q('graphs', 'Network Delay Time', 'network-delay-time', 'Medium', 55.6, 'Classic Dijkstra using a min-heap.'),
  q('graphs', 'Word Ladder', 'word-ladder', 'Hard', 40.9, 'BFS transforming one character at a time.', { isChallenge: true }),
  q('union-find', 'Number of Operations to Make Network Connected', 'number-of-operations-to-make-network-connected', 'Medium', 63.7, 'Count connected components and extra cables.'),

  // Dynamic Programming
  q('dynamic-programming', 'House Robber II', 'house-robber-ii', 'Medium', 42.8, 'Run House Robber on [0..n-2] and [1..n-1] and take max.'),
  q('dynamic-programming', 'Longest Common Subsequence', 'longest-common-subsequence', 'Medium', 57.9, '2D DP matching characters diagonally.'),
  q('dynamic-programming', 'Edit Distance', 'edit-distance', 'Medium', 57.5, 'Min of insert, delete, and replace transitions.'),
  q('dynamic-programming', 'Unique Paths', 'unique-paths', 'Medium', 65.0, 'dp[r][c] = dp[r-1][c] + dp[r][c-1].'),
  q('dynamic-programming', 'Word Break', 'word-break', 'Medium', 47.5, 'dp[i] true if some split j < i has dp[j] and s[j..i) in dict.'),
  q('dynamic-programming', 'Partition Equal Subset Sum', 'partition-equal-subset-sum', 'Medium', 46.8, '0/1 knapsack for target = totalSum / 2.'),
  q('dynamic-programming', 'Decode Ways', 'decode-ways', 'Medium', 35.6, 'Check valid 1-digit (1..9) and 2-digit (10..26) steps.'),
  q('dynamic-programming', 'Target Sum', 'target-sum', 'Medium', 49.0, 'Convert +/- assignment to subset sum count.'),
  q('dynamic-programming', 'Best Time to Buy and Sell Stock with Cooldown', 'best-time-to-buy-and-sell-stock-with-cooldown', 'Medium', 59.4, 'State machine DP: hold, sold, rest.'),
  q('dynamic-programming', 'Distinct Subsequences', 'distinct-subsequences', 'Hard', 48.6, 'Add skip + match transitions in 2D DP.', { isChallenge: true }),

  // Bit Manipulation & Maths
  q('bit-manipulation', 'Number Complement', 'number-complement', 'Easy', 69.9, 'Build a mask of 1s matching bit length and XOR.'),
  q('bit-manipulation', 'Single Number II', 'single-number-ii', 'Medium', 64.0, 'Count each bit position modulo 3.'),
  q('maths', 'Happy Number', 'happy-number', 'Easy', 57.1, 'Detect loop with fast/slow or visited set.'),
  q('maths', 'Excel Sheet Column Number', 'excel-sheet-column-number', 'Easy', 64.8, 'Base-26 conversion: ans = ans * 26 + (c - \'A\' + 1).'),
  q('maths', 'Plus One', 'plus-one', 'Easy', 46.4, 'Propagate carry from the last digit backward.'),
];
