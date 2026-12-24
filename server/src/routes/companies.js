import express from 'express';
import { Question } from '../models/Question.js';
import { UserQuestionAttempt } from '../models/UserQuestionAttempt.js';
import { requireUser } from '../middleware/auth.js';
import { sortQuestionsForFocus, hasGoogleSource } from '../services/questionPicker.js';

const router = express.Router();

/**
 * Curated classic interview-style practice tracks grouped by topic focus.
 * Note: These are curated study tracks — NOT claimed as leaked/exact interview logs.
 * "Reported by candidates" badges are attached ONLY when an admin adds a real sourceUrl.
 */
const COMPANY_TRACKS = [
  {
    id: 'google',
    name: 'Google',
    accent: '#2D5A3D',
    focusSummary: 'Strong problem-solving fundamentals: graphs, DP, sliding window, binary search, tries, and edge cases.',
    focusTopics: ['arrays', 'hashing', 'sliding-window', 'binary-search', 'trees', 'graphs', 'dynamic-programming', 'tries'],
    questionSlugs: [
      'two-sum',
      'valid-anagram',
      'group-anagrams',
      'longest-substring-without-repeating-characters',
      'minimum-window-substring',
      'longest-repeating-character-replacement',
      'binary-search',
      'find-first-and-last-position-of-element-in-sorted-array',
      'search-in-rotated-sorted-array',
      'koko-eating-bananas',
      'median-of-two-sorted-arrays',
      'merge-intervals',
      'insert-interval',
      'number-of-islands',
      'rotting-oranges',
      'course-schedule',
      'course-schedule-ii',
      'pacific-atlantic-water-flow',
      'word-ladder',
      'clone-graph',
      'coin-change',
      'longest-increasing-subsequence',
      'edit-distance',
      'word-break',
      'implement-trie-prefix-tree',
      'word-search-ii',
      'find-median-from-data-stream',
      'lru-cache',
      'redundant-connection',
      'trapping-rain-water',
    ],
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    accent: '#C45B33',
    focusSummary: 'Clean code & fundamentals: strings, linked lists, trees, BSTs, stacks, arrays, and clear dry-runs.',
    focusTopics: ['arrays', 'strings', 'linked-lists', 'stacks', 'trees', 'bst', 'sorting', 'dynamic-programming'],
    questionSlugs: [
      'reverse-string',
      'valid-palindrome',
      'reverse-words-in-a-string',
      'string-to-integer-atoi',
      'roman-to-integer',
      'valid-parentheses',
      'reverse-linked-list',
      'merge-two-sorted-lists',
      'add-two-numbers',
      'linked-list-cycle-ii',
      'copy-list-with-random-pointer',
      'remove-nth-node-from-end-of-list',
      'maximum-subarray',
      'set-matrix-zeroes',
      'spiral-matrix',
      'rotate-image',
      'sort-colors',
      'two-sum',
      'binary-tree-level-order-traversal',
      'binary-tree-right-side-view',
      'lowest-common-ancestor-of-a-binary-tree',
      'validate-binary-search-tree',
      'lowest-common-ancestor-of-a-binary-search-tree',
      'delete-node-in-a-bst',
      'min-stack',
      'daily-temperatures',
      'number-of-islands',
      'lru-cache',
      'climbing-stairs',
      'house-robber',
    ],
  },
  {
    id: 'meta',
    name: 'Meta',
    accent: '#3E6B89',
    focusSummary: 'Fast, optimal solutions: hashing, two pointers, prefix sums, BFS/DFS, trees, and intervals.',
    focusTopics: ['arrays', 'hashing', 'two-pointers', 'prefix-sums', 'trees', 'graphs', 'intervals', 'heaps'],
    questionSlugs: [
      'two-sum',
      'valid-palindrome',
      'valid-palindrome-ii',
      'move-zeroes',
      '3sum',
      'next-permutation',
      'subarray-sum-equals-k',
      'subarray-sums-divisible-by-k',
      'product-of-array-except-self',
      'merge-intervals',
      'interval-list-intersections',
      'diameter-of-binary-tree',
      'binary-tree-level-order-traversal',
      'binary-tree-right-side-view',
      'lowest-common-ancestor-of-a-binary-tree',
      'lowest-common-ancestor-of-a-binary-search-tree',
      'top-k-frequent-elements',
      'kth-largest-element-in-an-array',
      'k-closest-points-to-origin',
      'accounts-merge',
      'number-of-islands',
      'clone-graph',
      'minimum-window-substring',
      'valid-parentheses',
      'merge-k-sorted-lists',
      'trapping-rain-water',
      'lru-cache',
    ],
  },
  {
    id: 'adobe',
    name: 'Adobe',
    accent: '#A83B1F',
    focusSummary: 'Balanced DSA rounds: maths, bit manipulation, strings, arrays, recursion, greedy, and DP.',
    focusTopics: ['maths', 'strings', 'arrays', 'sorting', 'recursion', 'greedy', 'bit-manipulation', 'dynamic-programming'],
    questionSlugs: [
      'palindrome-number',
      'count-primes',
      'happy-number',
      'excel-sheet-column-number',
      'plus-one',
      'fizz-buzz',
      'missing-number',
      'single-number',
      'single-number-ii',
      'number-of-1-bits',
      'counting-bits',
      'reverse-bits',
      'maximum-subarray',
      'maximum-product-subarray',
      'majority-element',
      'rotate-array',
      'sort-colors',
      'group-anagrams',
      'longest-palindromic-substring',
      'decode-string',
      'valid-parentheses',
      'generate-parentheses',
      'subsets',
      'permutations',
      'palindrome-partitioning',
      'jump-game',
      'climbing-stairs',
      'coin-change',
      'unique-paths',
      'longest-common-subsequence',
    ],
  },
  {
    id: 'amazon',
    name: 'Amazon',
    accent: '#B57B2A',
    focusSummary: 'Scalable thinking: heaps, BFS/DFS grids, sliding window, greedy, intervals, and trees.',
    focusTopics: ['arrays', 'hashing', 'sliding-window', 'heaps', 'trees', 'graphs', 'greedy', 'intervals'],
    questionSlugs: [
      'two-sum',
      'best-time-to-buy-and-sell-stock',
      'best-time-to-buy-and-sell-stock-ii',
      'group-anagrams',
      'number-of-islands',
      'max-area-of-island',
      'rotting-oranges',
      'word-ladder',
      'top-k-frequent-elements',
      'kth-largest-element-in-an-array',
      'k-closest-points-to-origin',
      'reorganize-string',
      'task-scheduler',
      'merge-two-sorted-lists',
      'merge-k-sorted-lists',
      'copy-list-with-random-pointer',
      'merge-intervals',
      'non-overlapping-intervals',
      'gas-station',
      'partition-labels',
      'jump-game-ii',
      'longest-substring-without-repeating-characters',
      'course-schedule',
      'word-search-ii',
      'find-median-from-data-stream',
      'lru-cache',
      'trapping-rain-water',
    ],
  },
  {
    id: 'uber',
    name: 'Uber',
    accent: '#4A5560',
    focusSummary: 'Routing & scheduling patterns: graphs, Union-Find, intervals, heaps, sliding window, and queues.',
    focusTopics: ['graphs', 'union-find', 'intervals', 'heaps', 'sliding-window', 'queues', 'backtracking'],
    questionSlugs: [
      'number-of-islands',
      'rotting-oranges',
      'course-schedule',
      'course-schedule-ii',
      'network-delay-time',
      'number-of-provinces',
      'redundant-connection',
      'number-of-operations-to-make-network-connected',
      'merge-intervals',
      'insert-interval',
      'interval-list-intersections',
      'my-calendar-i',
      'minimum-number-of-arrows-to-burst-balloons',
      'sliding-window-maximum',
      'top-k-frequent-elements',
      'task-scheduler',
      'combination-sum',
      'word-search',
      'find-if-path-exists-in-graph',
      'design-circular-queue',
      'car-fleet',
      'lru-cache',
    ],
  },
  {
    id: 'netflix',
    name: 'Netflix',
    accent: '#8A2B2B',
    focusSummary: 'Data streaming & low-latency lookups: hashing, heaps, sliding window, prefix sums, and tries.',
    focusTopics: ['hashing', 'heaps', 'sliding-window', 'prefix-sums', 'queues', 'tries'],
    questionSlugs: [
      'two-sum',
      'contains-duplicate',
      'group-anagrams',
      'longest-consecutive-sequence',
      'longest-substring-without-repeating-characters',
      'longest-repeating-character-replacement',
      'sliding-window-maximum',
      'find-median-from-data-stream',
      'top-k-frequent-elements',
      'kth-largest-element-in-a-stream',
      'range-sum-query-immutable',
      'subarray-sum-equals-k',
      'number-of-recent-calls',
      'implement-trie-prefix-tree',
      'replace-words',
      'lru-cache',
      'task-scheduler',
      'serialize-and-deserialize-binary-tree',
      'word-break',
    ],
  },
];

// Summary list of all curated company prep tracks with real user solved counts
router.get('/', requireUser, async (req, res, next) => {
  try {
    const [allQuestions, attempts] = await Promise.all([
      Question.find({}).select('_id leetcodeSlug topicSlug difficulty').lean(),
      UserQuestionAttempt.find({ userId: req.user._id }).select('questionId').lean(),
    ]);

    const solvedIds = new Set(attempts.map((a) => String(a.questionId)));

    const companies = COMPANY_TRACKS.map((c) => {
      const slugSet = new Set(c.questionSlugs);
      const topicSet = new Set(c.focusTopics);
      const matched = allQuestions.filter(
        (q) => slugSet.has(q.leetcodeSlug) || topicSet.has(q.topicSlug)
      );
      const solvedCount = matched.filter((q) => solvedIds.has(String(q._id))).length;
      return {
        id: c.id,
        name: c.name,
        accent: c.accent,
        focusSummary: c.focusSummary,
        focusTopics: c.focusTopics,
        totalQuestions: matched.length,
        solvedCount,
      };
    });

    res.json({ companies });
  } catch (err) {
    next(err);
  }
});

// Detailed question list for one company track (sorted: difficulty -> candidate-reported -> acceptance)
router.get('/:companyId', requireUser, async (req, res, next) => {
  try {
    const track = COMPANY_TRACKS.find((c) => c.id === req.params.companyId);
    if (!track) return res.status(404).json({ error: 'Company track not found.' });

    const [rawQuestions, attempts] = await Promise.all([
      Question.find({
        $or: [
          { leetcodeSlug: { $in: track.questionSlugs } },
          { topicSlug: { $in: track.focusTopics } },
        ],
      }).lean(),
      UserQuestionAttempt.find({ userId: req.user._id }).sort({ solvedAt: -1 }).lean(),
    ]);

    const latestByQuestion = new Map();
    for (const a of attempts) {
      const key = String(a.questionId);
      if (!latestByQuestion.has(key)) latestByQuestion.set(key, a);
    }

    const sorted = sortQuestionsForFocus(rawQuestions).map((q) => {
      const latest = latestByQuestion.get(String(q._id)) || null;
      return {
        ...q,
        isGoogleReported: hasGoogleSource(q),
        solved: Boolean(latest),
        lastAttempt: latest
          ? {
              feeling: latest.feeling,
              usedHints: latest.usedHints,
              solvedAt: latest.solvedAt,
            }
          : null,
      };
    });

    res.json({
      company: {
        id: track.id,
        name: track.name,
        accent: track.accent,
        focusSummary: track.focusSummary,
        focusTopics: track.focusTopics,
        totalQuestions: sorted.length,
        solvedCount: sorted.filter((q) => q.solved).length,
      },
      questions: sorted,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
