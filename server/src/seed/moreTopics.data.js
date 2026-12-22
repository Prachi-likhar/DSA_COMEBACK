const makeTopic = ({
  slug,
  title,
  order,
  stage,
  prerequisites,
  shortTagline,
  introSummary,
  subtopics,
  cppExample,
  keyIdea,
  patternToSpot,
  commonMistakes,
  whyLearning,
  defaultTakeaway,
  quiz,
}) => ({
  slug,
  title,
  order,
  stage,
  status: 'available',
  prerequisites,
  shortTagline,
  lesson: {
    title: `${title}: Subtopics & Core Patterns`,
    estimatedMinutes: 12,
    introSummary,
    sections: subtopics.map((s) => ({
      heading: s.heading,
      body: s.body,
      codeCpp: s.codeCpp || '',
    })),
  },
  quiz,
  revisionCard: {
    keyIdea,
    patternToSpot,
    cppExample,
    commonMistakes,
    whyLearning,
    defaultTakeaway,
  },
});

export const moreTopicsSeed = [
  makeTopic({
    slug: 'two-pointers',
    title: 'Two Pointers',
    order: 9,
    stage: 'Explorer',
    prerequisites: ['hashing'],
    shortTagline: 'Opposite ends, fast/slow pointers, and sorted pair scans.',
    introSummary:
      'Instead of checking every pair in O(n²), two pointers move smartly across an array or string so each element is visited at most once.',
    subtopics: [
      {
        heading: '1. Opposite-Ends Pointers',
        body: 'Start `l = 0` and `r = n - 1` on a sorted array. If `sum < target`, move `l++`; if `sum > target`, move `r--`. Great for Two Sum II, palindromes, and Container With Most Water.',
        codeCpp: `int l = 0, r = (int)nums.size() - 1;
while (l < r) {
  int s = nums[l] + nums[r];
  if (s == target) return {l, r};
  if (s < target) l++;
  else r--;
}`,
      },
      {
        heading: '2. Same-Direction (Read/Write) Pointers',
        body: 'Use a `write` pointer to overwrite kept elements in place while `read` scans forward. Ideal for Remove Duplicates from Sorted Array and Move Zeroes.',
      },
      {
        heading: '3. Fast & Slow Pointers',
        body: 'Moving one pointer 2 steps and another 1 step finds midpoints and detects cycles in linked lists in O(1) space.',
      },
    ],
    cppExample: `int write = 0;
for (int read = 0; read < (int)nums.size(); read++) {
  if (nums[read] != 0) swap(nums[write++], nums[read]);
}`,
    keyIdea: 'Move two indices based on a rule so you discard impossible pairs in O(n).',
    patternToSpot: 'Sorted arrays, pair/triplet sums, in-place compaction, palindromes.',
    commonMistakes: [
      'Forgetting the array must be sorted before opposite-ends sum checks.',
      'Using `l <= r` when you need two distinct indices (`l < r`).',
    ],
    whyLearning: 'Turns O(n²) brute-force pair checks into crisp O(n) single passes.',
    defaultTakeaway: 'I can pick opposite-ends vs read/write pointers cleanly.',
    quiz: [
      { questionId: 'tp-1', prompt: 'Opposite-ends sum search requires the array to be:', options: ['All positive', 'Sorted', 'Unique', 'Prime length'], correctIndex: 1, explanation: 'Sorting tells you reliably whether moving l or r increases/decreases the sum.' },
      { questionId: 'tp-2', prompt: 'Typical time complexity of two pointers on an array of size n:', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correctIndex: 2, explanation: 'Each pointer only moves forward/inward, visiting each index at most once.' },
      { questionId: 'tp-3', prompt: 'In Remove Duplicates, what does the `write` pointer track?', options: ['Total sum', 'Next slot for a unique item', 'Max value', 'End of array'], correctIndex: 1, explanation: 'Unique elements are written compactly to the front.' },
      { questionId: 'tp-4', prompt: 'Loop condition when picking TWO distinct elements from ends:', options: ['l < r', 'l <= r', 'l != n', 'r > 0'], correctIndex: 0, explanation: 'l == r would reuse the same index twice.' },
      { questionId: 'tp-5', prompt: 'Extra space needed for in-place two pointers:', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], correctIndex: 0, explanation: 'You only store two integer indices.' },
    ],
  }),
  makeTopic({
    slug: 'sliding-window',
    title: 'Sliding Window',
    order: 10,
    stage: 'Explorer',
    prerequisites: ['two-pointers'],
    shortTagline: 'Fixed-size windows, variable windows, and frequency maps.',
    introSummary:
      'When a question asks about contiguous subarrays or substrings, reuse the previous window work instead of recomputing from scratch.',
    subtopics: [
      {
        heading: '1. Fixed-Size Window',
        body: 'Add `nums[r]`, and once `r - l + 1 == k`, update the answer and subtract `nums[l++]`.',
        codeCpp: `int sum = 0, best = INT_MIN;
for (int r = 0, l = 0; r < (int)nums.size(); r++) {
  sum += nums[r];
  if (r - l + 1 == k) {
    best = max(best, sum);
    sum -= nums[l++];
  }
}`,
      },
      {
        heading: '2. Variable-Size Window',
        body: 'Expand `r` to include items; shrink `l` inside a `while` loop whenever the window becomes invalid (or already valid for minimum-length questions).',
      },
    ],
    cppExample: `for (int r = 0, l = 0; r < (int)s.size(); r++) {
  cnt[s[r]]++;
  while (cnt[s[r]] > 1) cnt[s[l++]]--;
  best = max(best, r - l + 1);
}`,
    keyIdea: 'Expand right to explore, shrink left to restore the rule — O(n) total.',
    patternToSpot: 'Contiguous subarray/substring with max/min length, sum, or k distinct chars.',
    commonMistakes: [
      'Using `if` instead of `while` when shrinking a variable window.',
      'Forgetting to undo `nums[l]` from the window sum/map before incrementing `l`.',
    ],
    whyLearning: 'One of the highest-frequency interview patterns for strings and arrays.',
    defaultTakeaway: 'I know when to use a fixed vs variable sliding window.',
    quiz: [
      { questionId: 'sw-1', prompt: 'Sliding window works on:', options: ['Non-contiguous subsets', 'Contiguous subarrays/substrings', 'Only trees', 'Only graphs'], correctIndex: 1, explanation: 'A window is always a contiguous range [l..r].' },
      { questionId: 'sw-2', prompt: 'How do you compute the current window length?', options: ['r - l', 'r - l + 1', 'r + l', 'n - l'], correctIndex: 1, explanation: 'For inclusive endpoints [l, r], count is r - l + 1.' },
      { questionId: 'sw-3', prompt: 'Time complexity of a variable sliding window with a while loop inside:', options: ['O(n²)', 'O(n log n)', 'O(n)', 'O(1)'], correctIndex: 2, explanation: 'Both l and r move forward at most n times total.' },
      { questionId: 'sw-4', prompt: 'When shrinking a variable window to restore validity, use:', options: ['while', 'for', 'switch', 'return'], correctIndex: 0, explanation: 'You may need to drop multiple elements from the left.' },
      { questionId: 'sw-5', prompt: 'Which case breaks simple positive-sum sliding window?', options: ['Large k', 'Negative numbers', 'Sorted input', 'Even length'], correctIndex: 1, explanation: 'Negative numbers stop the sum from changing monotonically as you shrink.' },
    ],
  }),
  makeTopic({
    slug: 'prefix-sums',
    title: 'Prefix Sums',
    order: 11,
    stage: 'Explorer',
    prerequisites: ['arrays'],
    shortTagline: 'Precompute running totals for O(1) range sum queries.',
    introSummary:
      'Prefix sums store cumulative totals from index 0 so any range sum `[l..r]` becomes a single subtraction.',
    subtopics: [
      {
        heading: '1. Building the Prefix Array',
        body: 'Create `pref` of size `n + 1` with `pref[0] = 0`. Then `pref[i + 1] = pref[i] + nums[i]`, and sum of `[l..r]` is `pref[r + 1] - pref[l]`.',
        codeCpp: `vector<int> pref(n + 1, 0);
for (int i = 0; i < n; i++) pref[i + 1] = pref[i] + nums[i];
int rangeSum = pref[r + 1] - pref[l];`,
      },
      {
        heading: '2. Prefix Sum + Hash Map',
        body: 'To count subarrays with sum `k` (even with negative numbers!), keep a map of seen prefix sums and add `freq[cur - k]`.',
      },
    ],
    cppExample: `unordered_map<int, int> freq{{0, 1}};
int cur = 0, ans = 0;
for (int x : nums) {
  cur += x;
  ans += freq[cur - k];
  freq[cur]++;
}`,
    keyIdea: 'Range sum [l..r] = prefix[r+1] - prefix[l] in O(1).',
    patternToSpot: 'Many range sum queries, pivot index, or subarrays summing to k.',
    commonMistakes: [
      'Forgetting `freq[0] = 1` when counting subarrays starting at index 0.',
      'Off-by-one bugs between `pref[r]` and `pref[r + 1]`.',
    ],
    whyLearning: 'Turns repeated O(n) range sums into instant O(1) lookups.',
    defaultTakeaway: 'I can build `pref[n+1]` and combine prefix sums with a hash map.',
    quiz: [
      { questionId: 'ps-1', prompt: 'With `pref` of size n+1, sum of inclusive `[l..r]` is:', options: ['pref[r] - pref[l]', 'pref[r+1] - pref[l]', 'pref[r+1] + pref[l]', 'pref[r]'], correctIndex: 1, explanation: 'pref[r+1] holds sum 0..r and pref[l] holds 0..l-1.' },
      { questionId: 'ps-2', prompt: 'Why seed `freq[0] = 1` for Subarray Sum Equals K?', options: ['To count subarrays starting from index 0', 'To prevent division by 0', 'To sort keys', 'Optional typo'], correctIndex: 0, explanation: 'When cur == k, cur - k == 0 matches the empty prefix.' },
      { questionId: 'ps-3', prompt: 'Build time of a 1D prefix array:', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correctIndex: 2, explanation: 'One pass builds all prefix totals.' },
      { questionId: 'ps-4', prompt: 'Query time per range sum after building prefix array:', options: ['O(1)', 'O(log n)', 'O(n)', 'O(k)'], correctIndex: 0, explanation: 'Just one subtraction.' },
      { questionId: 'ps-5', prompt: 'Handles negative numbers cleanly for Subarray Sum Equals K?', options: ['Prefix sum + hash map', 'Simple sliding window', 'Greedy sort', 'Binary search'], correctIndex: 0, explanation: 'Prefix + map does not rely on monotonic sums.' },
    ],
  }),
  makeTopic({
    slug: 'recursion',
    title: 'Recursion',
    order: 12,
    stage: 'Explorer',
    prerequisites: ['language-basics'],
    shortTagline: 'Base case, recursive leap, and call stack intuition.',
    introSummary:
      'Recursion solves a big problem by calling the same function on a smaller input until it hits a simple base case.',
    subtopics: [
      { heading: '1. Base Case & Recursive Step', body: 'Every recursive function needs a stopping condition (base case) and a step that shrinks the input closer to it.', codeCpp: `int fact(int n) {\n  if (n <= 1) return 1;\n  return n * fact(n - 1);\n}` },
      { heading: '2. Call Stack Depth', body: 'Each call uses stack memory. Linear recursion of depth `n` uses `O(n)` space; halving recursion (like fast power) uses `O(log n)`.' },
    ],
    cppExample: `long long power(long long x, long long n) {\n  if (n == 0) return 1;\n  long long half = power(x, n / 2);\n  return (n % 2 == 0) ? half * half : half * half * x;\n}`,
    keyIdea: 'Trust the smaller call to work, combine its answer, and always write the base case first.',
    patternToSpot: 'Trees, backtracking, divide-and-conquer, nested structures.',
    commonMistakes: ['Missing or unreachable base case -> stack overflow.', 'Recomputing identical subproblems instead of memoizing.'],
    whyLearning: 'Prepares you directly for Trees, Backtracking, and Dynamic Programming.',
    defaultTakeaway: 'I can trace a recursion tree and spot base cases quickly.',
    quiz: [
      { questionId: 'rc-1', prompt: 'What happens if a recursive function has no base case?', options: ['Returns 0', 'Stack overflow', 'Runs in O(1)', 'Sorts input'], correctIndex: 1, explanation: 'Infinite calls exhaust the call stack.' },
      { questionId: 'rc-2', prompt: 'Space used by linear recursion of depth n:', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correctIndex: 2, explanation: 'n frames sit on the call stack at peak depth.' },
      { questionId: 'rc-3', prompt: 'Fast exponentiation `power(x, n)` takes time:', options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], correctIndex: 1, explanation: 'n halves on each recursive call.' },
      { questionId: 'rc-4', prompt: 'Order of evaluating recursive calls follows a:', options: ['Queue (FIFO)', 'Stack (LIFO)', 'Heap', 'Hash table'], correctIndex: 1, explanation: 'Most recent call finishes and pops first.' },
      { questionId: 'rc-5', prompt: 'Best first line when writing a recursive function:', options: ['For loop', 'Base case', 'Global map', 'Sort call'], correctIndex: 1, explanation: 'Define where recursion stops before recursing.' },
    ],
  }),
  makeTopic({
    slug: 'linked-lists',
    title: 'Linked Lists',
    order: 13,
    stage: 'Explorer',
    prerequisites: ['two-pointers'],
    shortTagline: 'Dummy nodes, reversal, and cycle detection.',
    introSummary:
      'Linked lists chain nodes via `next` pointers. Mastering dummy nodes, reversal, and slow/fast pointers unlocks every list problem.',
    subtopics: [
      { heading: '1. Iterative Reversal', body: 'Track `prev`, `cur`, and `next`. Flip `cur->next = prev` one node at a time in O(n) time, O(1) space.', codeCpp: `ListNode* prev = nullptr;\nwhile (head) {\n  ListNode* nxt = head->next;\n  head->next = prev;\n  prev = head;\n  head = nxt;\n}\nreturn prev;` },
      { heading: '2. Dummy Head & Fast/Slow', body: 'Use a dummy node to simplify head insertions/deletions. Use `slow = slow->next`, `fast = fast->next->next` for midpoints and cycles.' },
    ],
    cppExample: `ListNode* slow = head, *fast = head;\nwhile (fast && fast->next) {\n  slow = slow->next;\n  fast = fast->next->next;\n  if (slow == fast) return true;\n}`,
    keyIdea: 'Save `next` before rewiring pointers, and use a dummy node to avoid head edge cases.',
    patternToSpot: 'In-place reversal, merging sorted lists, k-th from end, cycle checks.',
    commonMistakes: ['Accessing `fast->next->next` without checking `fast && fast->next`.', 'Losing the rest of the list before saving `nxt`.'],
    whyLearning: 'Builds rock-solid pointer fluency for trees and graphs.',
    defaultTakeaway: 'I can reverse a list and detect a cycle in O(1) extra space.',
    quiz: [
      { questionId: 'll-1', prompt: 'Extra space to reverse a singly linked list iteratively:', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], correctIndex: 0, explanation: 'Only three pointer variables are used.' },
      { questionId: 'll-2', prompt: 'Why use a dummy head node?', options: ['Speeds up traversal', 'Simplifies head edge cases', 'Prevents cycles', 'Saves memory'], correctIndex: 1, explanation: 'Every real node then has a guaranteed previous node.' },
      { questionId: 'll-3', prompt: 'Before running `fast->next->next`, check:', options: ['fast != nullptr', 'fast && fast->next', 'slow != head', 'head->val > 0'], correctIndex: 1, explanation: 'Prevents null pointer dereference.' },
      { questionId: 'll-4', prompt: 'Time to access the i-th node in a linked list:', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correctIndex: 2, explanation: 'No random indexing — you walk from head.' },
      { questionId: 'll-5', prompt: 'Algorithm used by fast/slow cycle detection:', options: ['Floyd’s tortoise & hare', 'Kruskal’s', 'Dijkstra’s', 'Kadane’s'], correctIndex: 0, explanation: 'Fast catches slow inside any cycle.' },
    ],
  }),
  makeTopic({
    slug: 'stacks',
    title: 'Stacks',
    order: 14,
    stage: 'Explorer',
    prerequisites: ['arrays'],
    shortTagline: 'LIFO matching, Min Stack, and monotonic stacks.',
    introSummary:
      'A stack serves the most recently pushed item first (LIFO). It is perfect for nested brackets, undo history, and next-greater-element problems.',
    subtopics: [
      { heading: '1. Matching Pairs (Valid Parentheses)', body: 'Push opening brackets; on a closing bracket, check the top matches and pop.', codeCpp: `stack<char> st;\nfor (char c : s) {\n  if (c == '(') st.push(c);\n  else {\n    if (st.empty()) return false;\n    st.pop();\n  }\n}\nreturn st.empty();` },
      { heading: '2. Monotonic Stack', body: 'Keep elements in strictly increasing or decreasing order to find the next greater/smaller element for every index in O(n) total.' },
    ],
    cppExample: `stack<int> st;\nfor (int i = 0; i < n; i++) {\n  while (!st.empty() && temps[i] > temps[st.top()]) {\n    ans[st.top()] = i - st.top();\n    st.pop();\n  }\n  st.push(i);\n}`,
    keyIdea: 'Use a stack whenever you need the most recent unresolved item.',
    patternToSpot: 'Balanced brackets, expressions, next greater element, histograms.',
    commonMistakes: ['Calling `st.top()` or `st.pop()` on an empty stack.', 'Forgetting to check `st.empty()` at the end for leftover openers.'],
    whyLearning: 'Monotonic stacks turn tricky O(n²) look-ahead scans into O(n).',
    defaultTakeaway: 'I can solve bracket matching and basic monotonic stack problems.',
    quiz: [
      { questionId: 'sk-1', prompt: 'A stack follows which order?', options: ['FIFO', 'LIFO', 'Sorted', 'Random'], correctIndex: 1, explanation: 'Last In, First Out.' },
      { questionId: 'sk-2', prompt: 'Time complexity of monotonic stack over n items:', options: ['O(n)', 'O(n²)', 'O(n log n)', 'O(1)'], correctIndex: 0, explanation: 'Each index is pushed once and popped at most once.' },
      { questionId: 'sk-3', prompt: 'Before calling `st.top()`, always verify:', options: ['!st.empty()', 'st.size() > 1', 'st.top() > 0', 'Sorted'], correctIndex: 0, explanation: 'Reading top on an empty stack is undefined behavior.' },
      { questionId: 'sk-4', prompt: 'For Valid Parentheses, `"((("` should return:', options: ['true', 'false'], correctIndex: 1, explanation: 'Unmatched openers remain on the stack.' },
      { questionId: 'sk-5', prompt: 'Which C++ header provides `stack`?', options: ['<stack>', '<queue>', '<set>', '<map>'], correctIndex: 0, explanation: 'Include <stack> for std::stack.' },
    ],
  }),
  makeTopic({
    slug: 'queues',
    title: 'Queues',
    order: 15,
    stage: 'Explorer',
    prerequisites: ['stacks'],
    shortTagline: 'FIFO order, deques, and BFS level preparation.',
    introSummary:
      'A queue processes items in the exact order they arrived (FIFO), making it essential for simulations and Breadth-First Search (BFS).',
    subtopics: [
      { heading: '1. Queue & Deque Basics', body: '`std::queue` supports `push`, `pop`, `front` in O(1). `std::deque` adds push/pop on BOTH ends — handy for sliding window maximum.', codeCpp: `queue<int> q;\nq.push(1);\nq.push(2);\nint first = q.front(); q.pop();` },
      { heading: '2. Level-by-Level Processing', body: 'Capture `int sz = q.size();` before the inner loop to process exactly one wave/level at a time.' },
    ],
    cppExample: `while (!q.empty()) {\n  int sz = q.size();\n  while (sz--) {\n    auto cur = q.front(); q.pop();\n  }\n}`,
    keyIdea: 'Process items first-come, first-served; snapshot `q.size()` for BFS levels.',
    patternToSpot: 'Shortest path in unweighted grid, level order, recent request counter.',
    commonMistakes: ['Writing `i < q.size()` directly while pushing new items inside the loop.', 'Using `pop()` before reading `front()`.'],
    whyLearning: 'Queues power BFS on both Trees and Graphs.',
    defaultTakeaway: 'I can use `queue` and `deque` cleanly for level-order work.',
    quiz: [
      { questionId: 'qu-1', prompt: 'A queue follows which order?', options: ['LIFO', 'FIFO', 'Random', 'Priority'], correctIndex: 1, explanation: 'First In, First Out.' },
      { questionId: 'qu-2', prompt: 'Which container lets you push/pop at both front and back in O(1)?', options: ['vector', 'stack', 'deque', 'set'], correctIndex: 2, explanation: 'Double-ended queue supports both ends in O(1).' },
      { questionId: 'qu-3', prompt: 'Why save `int sz = q.size();` before a BFS level loop?', options: ['Avoids mixing next level nodes', 'Reduces memory', 'Sorts the queue', 'Not needed'], correctIndex: 0, explanation: 'Pushing children changes q.size() dynamically.' },
      { questionId: 'qu-4', prompt: 'In C++, `q.pop()` returns:', options: ['The removed element', 'void', 'true/false', 'An iterator'], correctIndex: 1, explanation: 'Read q.front() first, then call q.pop().' },
      { questionId: 'qu-5', prompt: 'Which traversal uses a queue?', options: ['DFS', 'BFS', 'Preorder', 'Postorder'], correctIndex: 1, explanation: 'BFS explores layer by layer with a queue.' },
    ],
  }),
  makeTopic({
    slug: 'trees',
    title: 'Trees',
    order: 16,
    stage: 'Builder',
    prerequisites: ['recursion', 'queues'],
    shortTagline: 'DFS traversals, BFS level order, and tree height/depth.',
    introSummary:
      'Binary trees branch into `left` and `right` subtrees. Most problems ask you to solve a subtree recursively and combine both sides at the root.',
    subtopics: [
      { heading: '1. DFS (Preorder, Inorder, Postorder)', body: 'Postorder computes children first (great for height, diameter, LCA). Inorder visits BSTs in sorted order.', codeCpp: `int maxDepth(TreeNode* root) {\n  if (!root) return 0;\n  return 1 + max(maxDepth(root->left), maxDepth(root->right));\n}` },
      { heading: '2. BFS Level Order', body: 'Use a queue and process `q.size()` nodes per level to return rows or find minimum depth.' },
    ],
    cppExample: `if (!root) return 0;\nint L = maxDepth(root->left), R = maxDepth(root->right);\nreturn 1 + max(L, R);`,
    keyIdea: 'Think for one node: what do I ask left, what do I ask right, and what do I return?',
    patternToSpot: 'Depth, diameter, symmetry, paths, level-by-level views.',
    commonMistakes: ['Forgetting the `if (!root)` null base case.', 'Confusing height (edges/nodes below) with depth (from root).'],
    whyLearning: 'Trees appear constantly in interviews and build directly toward Graphs and DP.',
    defaultTakeaway: 'I can solve binary tree questions with both DFS and BFS.',
    quiz: [
      { questionId: 'tr-1', prompt: 'Every tree recursive function starts by checking:', options: ['if (!root)', 'if (root->val == 0)', 'queue size', 'leaf sum'], correctIndex: 0, explanation: 'Null nodes are the base case.' },
      { questionId: 'tr-2', prompt: 'Inorder traversal order is:', options: ['Root-Left-Right', 'Left-Root-Right', 'Left-Right-Root', 'Level order'], correctIndex: 1, explanation: 'Visit left subtree, root, then right subtree.' },
      { questionId: 'tr-3', prompt: 'Best traversal for level-by-level output:', options: ['BFS with queue', 'Postorder', 'Inorder', 'Two pointers'], correctIndex: 0, explanation: 'Queue visits nodes level by level.' },
      { questionId: 'tr-4', prompt: 'Time complexity to visit every node in an n-node tree:', options: ['O(log n)', 'O(n)', 'O(n log n)', 'O(n²)'], correctIndex: 1, explanation: 'Each node is visited once.' },
      { questionId: 'tr-5', prompt: 'Does a tree contain cycles?', options: ['No', 'Yes, always', 'Only BSTs', 'Only balanced trees'], correctIndex: 0, explanation: 'Trees are connected acyclic graphs.' },
    ],
  }),
  makeTopic({
    slug: 'bst',
    title: 'BST',
    order: 17,
    stage: 'Builder',
    prerequisites: ['trees'],
    shortTagline: 'Ordered trees: search, validate bounds, and LCA.',
    introSummary:
      'In a Binary Search Tree, left subtree values are smaller and right subtree values are larger — giving O(log n) search when balanced.',
    subtopics: [
      { heading: '1. Search & LCA in O(h)', body: 'Go left if target is smaller, right if larger. For LCA, the first node where `p` and `q` split sides is the answer.', codeCpp: `TreeNode* searchBST(TreeNode* root, int val) {\n  if (!root || root->val == val) return root;\n  return val < root->val ? searchBST(root->left, val) : searchBST(root->right, val);\n}` },
      { heading: '2. Validating a BST', body: 'Pass `(minVal, maxVal)` bounds down using `long long` so deep nodes stay within every ancestor’s range.' },
    ],
    cppExample: `bool valid(TreeNode* n, long long lo, long long hi) {\n  if (!n) return true;\n  if (n->val <= lo || n->val >= hi) return false;\n  return valid(n->left, lo, n->val) && valid(n->right, n->val, hi);\n}`,
    keyIdea: 'Use ordering to prune half the tree at every step.',
    patternToSpot: 'K-th smallest, range checks, LCA, sorted inorder output.',
    commonMistakes: ['Only comparing node with immediate children instead of ancestor bounds.'],
    whyLearning: 'Combines tree recursion with binary search intuition.',
    defaultTakeaway: 'I know inorder of a BST is sorted and how to pass `(lo, hi)` bounds.',
    quiz: [
      { questionId: 'bst-1', prompt: 'Inorder traversal of a valid BST produces values in:', options: ['Random order', 'Sorted ascending order', 'Reverse order', 'Level order'], correctIndex: 1, explanation: 'Left < Root < Right recursively yields sorted output.' },
      { questionId: 'bst-2', prompt: 'Search time in a balanced BST with n nodes:', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correctIndex: 1, explanation: 'Height is O(log n).' },
      { questionId: 'bst-3', prompt: 'Worst-case search time in a skewed BST:', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], correctIndex: 2, explanation: 'It degrades into a linked list.' },
      { questionId: 'bst-4', prompt: 'To validate a BST safely, pass bounds of type:', options: ['char', 'bool', 'long long', 'short'], correctIndex: 2, explanation: 'Avoids overflow at INT_MIN/INT_MAX node values.' },
      { questionId: 'bst-5', prompt: 'For BST LCA, if both p and q are smaller than root, go:', options: ['Left', 'Right', 'Return root', 'Stop'], correctIndex: 0, explanation: 'Both lie in the left subtree.' },
    ],
  }),
  makeTopic({
    slug: 'heaps',
    title: 'Heaps',
    order: 18,
    stage: 'Builder',
    prerequisites: ['trees'],
    shortTagline: 'Priority queues for top-k elements and streaming medians.',
    introSummary:
      'A heap (C++ `priority_queue`) always keeps the largest (or smallest) element ready at the top in O(1), with O(log n) push and pop.',
    subtopics: [
      { heading: '1. Min-Heap vs Max-Heap', body: 'Default `priority_queue<int>` is a max-heap. Use `priority_queue<int, vector<int>, greater<int>>` for a min-heap.', codeCpp: `priority_queue<int, vector<int>, greater<int>> minH;\nminH.push(x);\nif ((int)minH.size() > k) minH.pop();` },
      { heading: '2. Top-K Pattern', body: 'Keep a min-heap of size `k` to find the k largest items in `O(n log k)` — faster than sorting when `k << n`.' },
    ],
    cppExample: `priority_queue<int, vector<int>, greater<int>> pq;\nfor (int x : nums) {\n  pq.push(x);\n  if ((int)pq.size() > k) pq.pop();\n}\nreturn pq.top();`,
    keyIdea: 'Use a heap of size k whenever you repeatedly need the current min or max.',
    patternToSpot: 'K-th largest/smallest, merge k sorted lists, scheduling, median stream.',
    commonMistakes: ['Using a max-heap when you need to evict the smallest (k largest uses min-heap).'],
    whyLearning: 'Heaps unlock optimal greedy and top-k solutions.',
    defaultTakeaway: 'I remember C++ `priority_queue` is a max-heap by default.',
    quiz: [
      { questionId: 'hp-1', prompt: 'Default `priority_queue<int>` in C++ is a:', options: ['Min-heap', 'Max-heap', 'FIFO queue', 'Deque'], correctIndex: 1, explanation: 'Largest element is at top().' },
      { questionId: 'hp-2', prompt: 'Time complexity to push one element into a heap of size k:', options: ['O(1)', 'O(log k)', 'O(k)', 'O(k²)'], correctIndex: 1, explanation: 'Sift-up travels at most tree height log k.' },
      { questionId: 'hp-3', prompt: 'Best heap to find the K LARGEST elements:', options: ['Min-heap of size k', 'Max-heap of size k', 'Two stacks', 'Linked list'], correctIndex: 0, explanation: 'Top holds the k-th largest; smaller values get popped.' },
      { questionId: 'hp-4', prompt: 'Reading `pq.top()` takes:', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], correctIndex: 0, explanation: 'Best element sits at index 0.' },
      { questionId: 'hp-5', prompt: 'Total time for K-th largest using size-k min-heap:', options: ['O(n log k)', 'O(n²)', 'O(k)', 'O(1)'], correctIndex: 0, explanation: 'n pushes/pops on a heap capped at size k.' },
    ],
  }),
  makeTopic({
    slug: 'backtracking',
    title: 'Backtracking',
    order: 19,
    stage: 'Builder',
    prerequisites: ['recursion'],
    shortTagline: 'Choose, explore, undo — subsets, permutations, combos.',
    introSummary:
      'Backtracking builds answers step by step, explores deeper recursively, and undoes the last choice so you can try the next branch cleanly.',
    subtopics: [
      { heading: '1. Choose -> Explore -> Undo', body: 'This 3-line pattern solves Subsets, Combinations, Permutations, and Word Search.', codeCpp: `path.push_back(nums[i]);\ndfs(i + 1);\npath.pop_back();` },
      { heading: '2. Pruning', body: 'Stop exploring a branch immediately when it violates a constraint (like sum > target) to save huge time.' },
    ],
    cppExample: `void subsets(int i, vector<int>& nums, vector<int>& cur, vector<vector<int>>& out) {\n  if (i == (int)nums.size()) { out.push_back(cur); return; }\n  cur.push_back(nums[i]);\n  subsets(i + 1, nums, cur, out);\n  cur.pop_back();\n  subsets(i + 1, nums, cur, out);\n}`,
    keyIdea: 'Mutate a single path, recurse, then pop/undo right after returning.',
    patternToSpot: 'Return "all combinations / subsets / permutations / valid boards".',
    commonMistakes: ['Forgetting to undo (`pop_back()`) after the recursive call.'],
    whyLearning: 'Turns exhaustive search problems into clean, bug-free templates.',
    defaultTakeaway: 'I can apply choose -> explore -> undo reliably.',
    quiz: [
      { questionId: 'bt-1', prompt: 'Number of subsets of a set with n distinct elements:', options: ['n', 'n²', '2ⁿ', 'n!'], correctIndex: 2, explanation: 'Each item has 2 choices: include or exclude.' },
      { questionId: 'bt-2', prompt: 'Number of permutations of n distinct elements:', options: ['2ⁿ', 'n!', 'n log n', 'n²'], correctIndex: 1, explanation: 'n choices for first, n-1 for second, etc.' },
      { questionId: 'bt-3', prompt: 'What must follow `path.push_back(x); dfs();`?', options: ['path.clear()', 'path.pop_back()', 'sort(path)', 'break'], correctIndex: 1, explanation: 'Undo restores state for sibling branches.' },
      { questionId: 'bt-4', prompt: 'Cutting off invalid branches early is called:', options: ['Hashing', 'Pruning', 'Memoization', 'Sorting'], correctIndex: 1, explanation: 'Pruning skips branches that cannot succeed.' },
      { questionId: 'bt-5', prompt: 'When constraints ask for "all valid arrangements", think:', options: ['Binary search', 'Backtracking', 'Prefix sums', 'Union-Find'], correctIndex: 1, explanation: 'Backtracking enumerates all valid configurations.' },
    ],
  }),
  makeTopic({
    slug: 'greedy',
    title: 'Greedy',
    order: 20,
    stage: 'Builder',
    prerequisites: ['sorting'],
    shortTagline: 'Local best choices that build a global optimum.',
    introSummary:
      'Greedy algorithms make the best immediate choice at each step without revisiting past decisions — when the problem structure guarantees it works.',
    subtopics: [
      { heading: '1. Sort + Pick Best', body: 'Many greedy solutions sort by end time, value ratio, or size, then make a single linear scan.', codeCpp: `int reach = 0;\nfor (int i = 0; i < (int)nums.size(); i++) {\n  if (i > reach) return false;\n  reach = max(reach, i + nums[i]);\n}\nreturn true;` },
      { heading: '2. When Greedy Fails', body: 'Test a tiny counterexample! If a local pick can block a better future combination (like arbitrary coins), switch to DP.' },
    ],
    cppExample: `sort(g.begin(), g.end());\nsort(s.begin(), s.end());\nint i = 0, j = 0;\nwhile (i < g.size() && j < s.size()) if (s[j++] >= g[i]) i++;`,
    keyIdea: 'Pick the safe best local step — always sanity-check with a counterexample.',
    patternToSpot: 'Jump game, assigning cookies, gas station, max non-overlapping events.',
    commonMistakes: ['Assuming greedy works without testing if a smaller early choice gives a better total.'],
    whyLearning: 'When valid, greedy gives the cleanest O(n) or O(n log n) solutions.',
    defaultTakeaway: 'I know to test greedy choices with small counterexamples.',
    quiz: [
      { questionId: 'gr-1', prompt: 'A greedy algorithm makes choices based on:', options: ['All future subsets', 'Best immediate local option', 'Random picks', 'Hash buckets'], correctIndex: 1, explanation: 'Greedy commits to the best local step.' },
      { questionId: 'gr-2', prompt: 'Best way to quickly suspect greedy might fail:', options: ['Write a counterexample', 'Increase RAM', 'Add a stack', 'Double the array'], correctIndex: 0, explanation: 'One small counterexample disproves a wrong greedy rule.' },
      { questionId: 'gr-3', prompt: 'To maximize non-overlapping meetings, sort by:', options: ['Start time', 'End time', 'Meeting length', 'Name'], correctIndex: 1, explanation: 'Finishing earliest leaves the most room for later meetings.' },
      { questionId: 'gr-4', prompt: 'Typical complexity of sort + greedy scan:', options: ['O(n log n)', 'O(2ⁿ)', 'O(n³)', 'O(1)'], correctIndex: 0, explanation: 'Sorting dominates the linear scan.' },
      { questionId: 'gr-5', prompt: 'If greedy fails due to overlapping subproblems, try:', options: ['Dynamic Programming', 'Linear search', 'Bubble sort', 'Linked list'], correctIndex: 0, explanation: 'DP checks combinations optimally.' },
    ],
  }),
  makeTopic({
    slug: 'intervals',
    title: 'Intervals',
    order: 21,
    stage: 'Builder',
    prerequisites: ['greedy'],
    shortTagline: 'Sort by start/end to merge, insert, or count overlaps.',
    introSummary:
      'Interval problems look intimidating until you sort by start time (or end time) and compare neighbors.',
    subtopics: [
      { heading: '1. Merge Overlapping Intervals', body: 'Sort by start. If `cur[0] <= prev[1]`, merge with `prev[1] = max(prev[1], cur[1])`.', codeCpp: `sort(iv.begin(), iv.end());\nvector<vector<int>> res;\nfor (auto& cur : iv) {\n  if (res.empty() || cur[0] > res.back()[1]) res.push_back(cur);\n  else res.back()[1] = max(res.back()[1], cur[1]);\n}` },
    ],
    cppExample: `bool overlap = (a[0] <= b[1] && b[0] <= a[1]);`,
    keyIdea: 'Sort intervals first, then compare each interval against the previous end.',
    patternToSpot: 'Merge ranges, meeting rooms, insert interval, minimum arrows.',
    commonMistakes: ['Setting `prev[1] = cur[1]` instead of `max(prev[1], cur[1])`.'],
    whyLearning: 'Covers nearly every calendar/scheduling interview problem.',
    defaultTakeaway: 'I can merge intervals in O(n log n) without missing nested ranges.',
    quiz: [
      { questionId: 'iv-1', prompt: 'First step in almost every interval problem:', options: ['Hash all values', 'Sort intervals', 'Reverse array', 'Build a trie'], correctIndex: 1, explanation: 'Sorting brings overlapping ranges next to each other.' },
      { questionId: 'iv-2', prompt: 'When merging `[1, 10]` and `[2, 5]`, the new end is:', options: ['5', '10', '2', '15'], correctIndex: 1, explanation: 'Use max(prevEnd, curEnd) so nested intervals don’t shrink.' },
      { questionId: 'iv-3', prompt: 'Two sorted intervals `[s1, e1]` and `[s2, e2]` overlap when:', options: ['s2 <= e1', 'e1 < s2', 's1 == e2', 'Always'], correctIndex: 0, explanation: 'The second starts before or at the first’s end.' },
      { questionId: 'iv-4', prompt: 'Time complexity of merging n intervals:', options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], correctIndex: 1, explanation: 'Sorting takes O(n log n).' },
      { questionId: 'iv-5', prompt: 'To minimize removals for non-overlapping intervals, sort by:', options: ['End time', 'Start time', 'Width', 'Random'], correctIndex: 0, explanation: 'Keeping intervals that end earliest leaves maximum space.' },
    ],
  }),
  makeTopic({
    slug: 'graphs',
    title: 'Graphs',
    order: 22,
    stage: 'Challenger',
    prerequisites: ['trees'],
    shortTagline: 'Adjacency lists, BFS/DFS, visited sets, and topological sort.',
    introSummary:
      'Graphs model any network of nodes and edges (grids, courses, friendships). Always track `visited` so you never loop forever!',
    subtopics: [
      { heading: '1. DFS / BFS Traversal', body: 'Build an adjacency list `vector<vector<int>> adj(n)`. Mark nodes visited the moment you push them into the queue.', codeCpp: `vector<int> vis(n, 0);\nqueue<int> q; q.push(src); vis[src] = 1;\nwhile (!q.empty()) {\n  int u = q.front(); q.pop();\n  for (int v : adj[u]) if (!vis[v]) { vis[v] = 1; q.push(v); }\n}` },
      { heading: '2. Grids as Graphs', body: 'Each cell `(r, c)` connects to 4 neighbors using `dr = {1,-1,0,0}, dc = {0,0,1,-1}`.' },
    ],
    cppExample: `int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};`,
    keyIdea: 'Model relationships as edges, mark `visited` early, and choose BFS for shortest unweighted paths.',
    patternToSpot: 'Islands, clone graph, course schedule, rotten oranges, shortest path.',
    commonMistakes: ['Marking visited when popping instead of pushing (causes duplicate pushes).'],
    whyLearning: 'Core foundation for senior-level interviews and real-world routing.',
    defaultTakeaway: 'I can run BFS/DFS on both adjacency lists and 2D grids.',
    quiz: [
      { questionId: 'gf-1', prompt: 'Best algorithm for shortest path in an unweighted graph:', options: ['DFS', 'BFS', 'Binary search', 'Sorting'], correctIndex: 1, explanation: 'BFS explores in increasing order of distance.' },
      { questionId: 'gf-2', prompt: 'When should you mark a node visited in BFS?', options: ['When pushing to queue', 'After loop ends', 'Never', 'On second visit'], correctIndex: 0, explanation: 'Prevents the same node from being queued many times.' },
      { questionId: 'gf-3', prompt: 'Time complexity of BFS with V vertices and E edges:', options: ['O(V + E)', 'O(V * E)', 'O(V²)', 'O(log V)'], correctIndex: 0, explanation: 'Each vertex and edge is inspected once.' },
      { questionId: 'gf-4', prompt: 'Course Schedule dependency ordering uses:', options: ['Topological sort', 'Kadane’s', 'Two pointers', 'Prefix sum'], correctIndex: 0, explanation: 'Topo sort orders a directed acyclic graph (DAG).' },
      { questionId: 'gf-5', prompt: 'In a 2D grid, check bounds before indexing:', options: ['0 <= nr < R && 0 <= nc < C', 'nr == nc', 'grid[0][0]', 'Not needed'], correctIndex: 0, explanation: 'Prevents out-of-bounds memory access.' },
    ],
  }),
  makeTopic({
    slug: 'union-find',
    title: 'Union-Find',
    order: 23,
    stage: 'Challenger',
    prerequisites: ['graphs'],
    shortTagline: 'Disjoint sets with path compression and union by rank.',
    introSummary:
      'Union-Find (DSU) groups elements into connected sets and answers "are A and B connected?" in near O(1) amortized time.',
    subtopics: [
      { heading: '1. Find with Path Compression', body: 'Flatten parent pointers on the way back up so future lookups are almost instant.', codeCpp: `int find(int x) {\n  return parent[x] == x ? x : parent[x] = find(parent[x]);\n}` },
    ],
    cppExample: `bool unite(int a, int b) {\n  a = find(a); b = find(b);\n  if (a == b) return false;\n  parent[a] = b;\n  return true;\n}`,
    keyIdea: 'Merge sets by connecting roots; compress paths in `find`.',
    patternToSpot: 'Redundant connection, dynamic connectivity, counting provinces.',
    commonMistakes: ['Connecting `a` to `b` directly instead of `find(a)` to `find(b)`.'],
    whyLearning: 'Cleanest 10-line template for dynamic graph connectivity.',
    defaultTakeaway: 'I can write path-compressed DSU from memory.',
    quiz: [
      { questionId: 'uf-1', prompt: 'Path compression speeds up which operation?', options: ['find()', 'sorting', 'DFS', 'hashing'], correctIndex: 0, explanation: 'It points visited nodes directly toward the root.' },
      { questionId: 'uf-2', prompt: 'If `find(a) == find(b)` before uniting edge `(a, b)`:', options: ['Adding it creates a cycle', 'Graph is empty', 'No edge exists', 'Error'], correctIndex: 0, explanation: 'Both nodes are already connected.' },
      { questionId: 'uf-3', prompt: 'Initially, every node’s parent is set to:', options: ['0', '-1', 'Itself', 'n'], correctIndex: 2, explanation: 'Each node starts in its own component.' },
      { questionId: 'uf-4', prompt: 'Amortized time per op with path compression + rank:', options: ['Near O(1)', 'O(n)', 'O(n²)', 'O(n log n)'], correctIndex: 0, explanation: 'Inverse Ackermann α(n) is effectively constant.' },
      { questionId: 'uf-5', prompt: 'When uniting two nodes, connect their:', options: ['Values', 'Roots', 'Indices', 'Neighbors'], correctIndex: 1, explanation: 'Always link `find(a)` and `find(b)`.' },
    ],
  }),
  makeTopic({
    slug: 'dynamic-programming',
    title: 'Dynamic Programming',
    order: 24,
    stage: 'Challenger',
    prerequisites: ['recursion'],
    shortTagline: 'State, transition, memoization, and tabulation.',
    introSummary:
      'DP is simply recursion that remembers answers to overlapping subproblems (memoization) or builds them bottom-up in a table.',
    subtopics: [
      { heading: '1. Climbing Stairs (1D DP)', body: 'Define `dp[i]` clearly in words, write the recurrence `dp[i] = dp[i-1] + dp[i-2]`, and fill base cases.', codeCpp: `int a = 1, b = 1;\nfor (int i = 2; i <= n; i++) {\n  int c = a + b; a = b; b = c;\n}\nreturn b;` },
    ],
    cppExample: `vector<int> dp(n + 1, 0);\ndp[0] = 1; dp[1] = 1;\nfor (int i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];`,
    keyIdea: 'Define the state clearly, write the transition, and save results to avoid repeat work.',
    patternToSpot: 'Min/max cost, number of ways, overlapping subproblems.',
    commonMistakes: ['Jumping straight to code before defining what `dp[i]` means.'],
    whyLearning: 'Turns exponential brute forces into polynomial solutions.',
    defaultTakeaway: 'I start every DP problem by stating `dp[i]` in plain English.',
    quiz: [
      { questionId: 'dp-1', prompt: 'DP works when a problem has:', options: ['Overlapping subproblems & optimal substructure', 'Only strings', 'No base case', 'Sorted data'], correctIndex: 0, explanation: 'Those two properties make caching valid and fast.' },
      { questionId: 'dp-2', prompt: 'Top-down DP is also called:', options: ['Memoization', 'Greedy', 'Sorting', 'Hashing'], correctIndex: 0, explanation: 'Recursion + caching solved states.' },
      { questionId: 'dp-3', prompt: 'Bottom-up DP fills answers using:', options: ['Loops (tabulation)', 'Random guesses', 'Stack overflow', 'Only pointers'], correctIndex: 0, explanation: 'Iterative table build from base cases.' },
      { questionId: 'dp-4', prompt: 'Space of Climbing Stairs when keeping only last 2 values:', options: ['O(1)', 'O(n)', 'O(n²)', 'O(log n)'], correctIndex: 0, explanation: 'Only dp[i-1] and dp[i-2] are needed.' },
      { questionId: 'dp-5', prompt: 'First thing to write down for any DP problem:', options: ['What `dp[state]` means', 'Final loop', 'Hash map', 'Output print'], correctIndex: 0, explanation: 'Clear state definition makes transitions obvious.' },
    ],
  }),
  makeTopic({
    slug: 'tries',
    title: 'Tries',
    order: 25,
    stage: 'Challenger',
    prerequisites: ['strings', 'trees'],
    shortTagline: 'Prefix trees for fast dictionary and autocomplete queries.',
    introSummary:
      'A Trie stores words character by character along tree paths so `insert`, `search`, and `startsWith` run in `O(L)` time where `L` is word length.',
    subtopics: [
      { heading: '1. Trie Node Layout', body: 'Each node has `TrieNode* child[26]` and a `bool isEnd` flag.', codeCpp: `struct Node {\n  Node* ch[26]{};\n  bool isEnd = false;\n};` },
    ],
    cppExample: `Node* cur = root;\nfor (char c : word) {\n  int i = c - 'a';\n  if (!cur->ch[i]) cur->ch[i] = new Node();\n  cur = cur->ch[i];\n}\ncur->isEnd = true;`,
    keyIdea: 'Share common word prefixes in a tree for O(length) lookup.',
    patternToSpot: 'Autocomplete, prefix matching, word search across a dictionary.',
    commonMistakes: ['Forgetting to check `cur->isEnd` in full-word `search()`.'],
    whyLearning: 'Makes multi-word prefix queries dramatically faster.',
    defaultTakeaway: 'I can implement insert, search, and startsWith in O(L).',
    quiz: [
      { questionId: 'ti-1', prompt: 'Lookup time in a Trie for a word of length L:', options: ['O(L)', 'O(n²)', 'O(log n)', 'O(26 * n)'], correctIndex: 0, explanation: 'Walk one edge per character.' },
      { questionId: 'ti-2', prompt: 'Difference between `search` and `startsWith`:', options: ['search checks `isEnd`', 'startsWith deletes nodes', 'No difference', 'search sorts'], correctIndex: 0, explanation: 'A prefix need not be a complete word.' },
      { questionId: 'ti-3', prompt: 'Child array size for lowercase English letters:', options: ['10', '26', '52', '128'], correctIndex: 1, explanation: 'One slot per letter a–z.' },
      { questionId: 'ti-4', prompt: 'Tries are best suited for:', options: ['Prefix matching', 'Sorting ints', 'Matrix math', 'Cycle detection'], correctIndex: 0, explanation: 'Prefixes share identical paths.' },
      { questionId: 'ti-5', prompt: 'Mapping lowercase `c` to child index:', options: ['c - \'a\'', 'c + 1', 'c % 10', 'c * 2'], correctIndex: 0, explanation: 'Maps a..z to 0..25.' },
    ],
  }),
  makeTopic({
    slug: 'bit-manipulation',
    title: 'Bit Manipulation',
    order: 26,
    stage: 'Challenger',
    prerequisites: ['maths'],
    shortTagline: 'XOR cancellation, bit masks, and power-of-two checks.',
    introSummary:
      'Bitwise operators (`&`, `|`, `^`, `<<`, `>>`) solve clever problems in O(1) space.',
    subtopics: [
      { heading: '1. Essential Bit Tricks', body: '`a ^ a == 0`, `a ^ 0 == a`, `n & (n - 1)` clears the lowest set bit, and `(n & 1)` checks odd/even.', codeCpp: `int ans = 0;\nfor (int x : nums) ans ^= x; // Single Number` },
    ],
    cppExample: `bool isPowerOfTwo(int n) { return n > 0 && (n & (n - 1)) == 0; }`,
    keyIdea: 'XOR cancels duplicates; `n & (n - 1)` clears the lowest 1-bit.',
    patternToSpot: 'Single unique number, counting 1-bits, power of 2, subset masks.',
    commonMistakes: ['Forgetting parentheses around bitwise expressions (lower precedence than `==`).'],
    whyLearning: 'Turns extra-memory tricks into tiny O(1) space solutions.',
    defaultTakeaway: 'I remember `x ^ x = 0` and `n & (n - 1)`.',
    quiz: [
      { questionId: 'bm-1', prompt: 'What is `x ^ x` for any integer x?', options: ['x', '0', '1', '-x'], correctIndex: 1, explanation: 'Identical bits cancel to 0.' },
      { questionId: 'bm-2', prompt: 'What does `n & (n - 1)` do?', options: ['Doubles n', 'Clears the lowest set 1-bit', 'Sets all bits', 'Divides by 3'], correctIndex: 1, explanation: 'Core trick for power-of-two and popcount.' },
      { questionId: 'bm-3', prompt: 'Which expression checks if positive `n` is a power of two?', options: ['n > 0 && (n & (n - 1)) == 0', 'n % 2 == 0', 'n ^ 2 == 0', 'n | 1'], correctIndex: 0, explanation: 'Powers of two have exactly one set bit.' },
      { questionId: 'bm-4', prompt: 'Expression to test if `n` is odd:', options: ['(n & 1) == 1', 'n ^ 1', 'n << 1', 'n | 0'], correctIndex: 0, explanation: 'Lowest bit is 1 for odd integers.' },
      { questionId: 'bm-5', prompt: 'Left shift `1 << k` equals:', options: ['2^k', 'k^2', 'k / 2', '2 * k'], correctIndex: 0, explanation: 'Shifting left by k multiplies by 2^k.' },
    ],
  }),
  makeTopic({
    slug: 'segment-fenwick-trees',
    title: 'Segment and Fenwick Trees',
    order: 27,
    stage: 'Challenger',
    prerequisites: ['prefix-sums', 'trees'],
    shortTagline: 'Dynamic range queries with O(log n) point updates.',
    introSummary:
      'When an array changes frequently AND you need range sums/mins, prefix sums become slow. Fenwick (BIT) and Segment Trees handle both updates and queries in O(log n).',
    subtopics: [
      { heading: '1. Fenwick Tree (BIT)', body: 'Use `i & -i` to jump to the next responsible bucket in 1-indexed array.', codeCpp: `void add(int i, int delta) {\n  for (; i <= n; i += i & -i) bit[i] += delta;\n}` },
    ],
    cppExample: `int sum(int i) {\n  int s = 0;\n  for (; i > 0; i -= i & -i) s += bit[i];\n  return s;\n}`,
    keyIdea: 'Store partial power-of-two ranges so both updates and queries run in O(log n).',
    patternToSpot: 'Mutable array with repeated range sum/min/max queries.',
    commonMistakes: ['Using 0-based index directly in a Fenwick Tree (must be 1-based!).'],
    whyLearning: 'Top-tier structure for range query problems in contests and advanced interviews.',
    defaultTakeaway: 'I know when to upgrade from Prefix Sums to a Fenwick/Segment Tree.',
    quiz: [
      { questionId: 'sf-1', prompt: 'Query AND update time in a Fenwick/Segment Tree:', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correctIndex: 1, explanation: 'Both climb/descend at most log n levels.' },
      { questionId: 'sf-2', prompt: 'Fenwick trees are usually:', options: ['0-indexed', '1-indexed', 'Negative-indexed', 'String-indexed'], correctIndex: 1, explanation: '1-indexing makes `i & -i` terminate cleanly at 0.' },
      { questionId: 'sf-3', prompt: 'What does `i & -i` extract?', options: ['Highest bit', 'Lowest set bit', 'Parity only', 'Square root'], correctIndex: 1, explanation: 'Isolates the least significant 1-bit.' },
      { questionId: 'sf-4', prompt: 'Use Segment/Fenwick Tree instead of Prefix Sums when:', options: ['Array never changes', 'Values are updated frequently', 'Only 1 query', 'n = 5'], correctIndex: 1, explanation: 'Static arrays only need O(1) prefix sums.' },
      { questionId: 'sf-5', prompt: 'Space needed by a Fenwick Tree of size n:', options: ['O(n)', 'O(n²)', 'O(1)', 'O(2ⁿ)'], correctIndex: 0, explanation: 'A single array of size n + 1.' },
    ],
  }),
];
