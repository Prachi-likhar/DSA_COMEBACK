export const topicsSeed = [
  {
    slug: 'language-basics',
    title: 'Language Basics',
    order: 1,
    stage: 'Beginner',
    status: 'available',
    prerequisites: [],
    shortTagline: 'Variables, loops, functions, and C++ I/O.',
    lesson: {
      title: 'Getting Comfortable with C++ Basics',
      estimatedMinutes: 8,
      introSummary:
        'Every DSA problem is just small building blocks: reading input, looping over items, making if/else decisions, and writing clean functions. Start small — fluency beats memorising syntax.',
      sections: [
        {
          heading: '1. Input, Output & Data Types',
          body: 'Use `int` for normal numbers (up to ~2×10⁹), `long long` when values can exceed 10⁹, `double` for decimals, and `string` for text. Fast I/O keeps large test cases snappy.',
          codeCpp: `#include <iostream>
using namespace std;

int main() {
  int a, b;
  cin >> a >> b;
  cout << a + b << "\\n";
  return 0;
}`,
        },
        {
          heading: '2. Loops & Conditionals',
          body: 'Use `for` when you know how many steps you need, and `while` when you stop on a condition (like extracting digits until a number hits 0). Order `if / else if` checks from most specific to most general.',
          codeCpp: `int sumDigits(int n) {
  int sum = 0;
  while (n > 0) {
    sum += n % 10;
    n /= 10;
  }
  return sum;
}`,
        },
        {
          heading: '3. Pass by Reference vs Value',
          body: 'When passing large vectors or strings to a helper function, add `&` (e.g. `const vector<int>& nums`) so C++ does not make an expensive copy on every call.',
        },
      ],
    },
    quiz: [
      {
        questionId: 'lb-1',
        prompt: 'Which C++ type safely holds values up to 10¹⁸?',
        options: ['int', 'short', 'long long', 'char'],
        correctIndex: 2,
        explanation: 'A 32-bit int overflows around 2×10⁹, while 64-bit long long goes up to ~9×10¹⁸.',
      },
      {
        questionId: 'lb-2',
        prompt: 'What does `n % 10` give for a positive integer `n = 472`?',
        options: ['4', '47', '2', '7'],
        correctIndex: 2,
        explanation: 'Modulo 10 returns the remainder after dividing by 10, which is the last digit (2).',
      },
      {
        questionId: 'lb-3',
        prompt: 'Why should we pass large vectors as `const vector<int>&`?',
        options: [
          'It sorts the vector automatically',
          'It avoids making an unnecessary copy',
          'It deletes duplicates',
          'It converts ints to long long',
        ],
        correctIndex: 1,
        explanation: 'Passing by const reference avoids copying all elements while keeping the vector safe from accidental edits.',
      },
      {
        questionId: 'lb-4',
        prompt: 'In FizzBuzz, which condition must you check FIRST?',
        options: ['n % 3 == 0', 'n % 5 == 0', 'n % 3 == 0 && n % 5 == 0', 'n > 0'],
        correctIndex: 2,
        explanation: 'Otherwise numbers like 15 would match the 3 or 5 branch first and skip FizzBuzz.',
      },
      {
        questionId: 'lb-5',
        prompt: 'What is `7 / 2` in C++ when both operands are `int`?',
        options: ['3.5', '4', '3', '3.0'],
        correctIndex: 2,
        explanation: 'Integer division truncates the decimal part, returning 3.',
      },
    ],
    revisionCard: {
      keyIdea: 'Break problems into input -> loop/condition -> return result using clean helper functions.',
      patternToSpot: 'Problems asking to process digits, simulate rules, or format output cleanly.',
      cppExample: `int n = 1234, sum = 0;
while (n > 0) {
  sum += n % 10; // last digit
  n /= 10;       // drop last digit
}`,
      commonMistakes: [
        'Using int instead of long long and hitting silent overflow.',
        'Forgetting to check combined conditions (like %3 && %5) first.',
        'Passing vectors by value inside recursive or repeated calls.',
      ],
      whyLearning: 'When syntax feels effortless, your brain stays 100% focused on solving the actual problem.',
      defaultTakeaway: 'I can confidently use loops, % / digit extraction, and pass-by-reference in C++.',
    },
  },
  {
    slug: 'complexity',
    title: 'Complexity',
    order: 2,
    stage: 'Beginner',
    status: 'available',
    prerequisites: ['language-basics'],
    shortTagline: 'Big-O time and space intuition without scary math.',
    lesson: {
      title: 'Thinking in Big-O Time & Space',
      estimatedMinutes: 8,
      introSummary:
        'Big-O simply measures how fast the number of steps grows as input size `n` grows. It tells you whether your idea will pass before you even write code.',
      sections: [
        {
          heading: '1. The Common Growth Rates',
          body: '`O(1)` is instant (array access). `O(log n)` halves the work each step (binary search). `O(n)` touches each item once. `O(n log n)` is smart sorting. `O(n²)` is nested loops — fine for small `n`, too slow when `n = 10⁵`.',
          codeCpp: `// O(n) single pass
int total = 0;
for (int x : nums) total += x;

// O(n^2) nested loops
for (int i = 0; i < n; i++)
  for (int j = i + 1; j < n; j++)
    check(nums[i], nums[j]);`,
        },
        {
          heading: '2. Quick Rule of Thumb for Constraints',
          body: 'Roughly 10⁸ simple operations run in 1 second. If `n ≤ 1000`, `O(n²)` is fine. If `n ≤ 10⁵`, aim for `O(n)` or `O(n log n)`.',
        },
        {
          heading: '3. Space Complexity',
          body: 'Space complexity counts the extra memory your solution allocates (vectors, maps, recursion stack) — not the input itself.',
        },
      ],
    },
    quiz: [
      {
        questionId: 'cx-1',
        prompt: 'What is the time complexity of a single loop from 0 to n - 1?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        correctIndex: 2,
        explanation: 'The loop performs constant work n times, so it grows linearly as O(n).',
      },
      {
        questionId: 'cx-2',
        prompt: 'Which complexity is fastest for large n = 1,000,000?',
        options: ['O(n²)', 'O(n log n)', 'O(n)', 'O(log n)'],
        correctIndex: 3,
        explanation: 'log₂(1,000,000) is only about 20 steps!',
      },
      {
        questionId: 'cx-3',
        prompt: 'If `n = 10⁵`, which solution is most likely to hit Time Limit Exceeded?',
        options: ['O(n)', 'O(n log n)', 'O(log n)', 'O(n²)'],
        correctIndex: 3,
        explanation: '(10⁵)² = 10¹⁰ operations, far above the ~10⁸ ops/sec budget.',
      },
      {
        questionId: 'cx-4',
        prompt: 'What do we do with constants in Big-O, like `O(2n + 5)`?',
        options: ['Keep the 2', 'Keep the 5', 'Simplify to O(n)', 'Multiply to O(10n)'],
        correctIndex: 2,
        explanation: 'Big-O tracks the dominant growth term, so constant factors and lower terms are dropped.',
      },
      {
        questionId: 'cx-5',
        prompt: 'Creating one extra array of size `n` uses how much extra space?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        correctIndex: 2,
        explanation: 'Storing n elements takes linear extra memory: O(n).',
      },
    ],
    revisionCard: {
      keyIdea: 'Big-O measures how steps and extra memory scale with input size n.',
      patternToSpot: 'Always glance at constraints first: n ≤ 10³ allows O(n²); n ≤ 10⁵ needs O(n log n) or O(n).',
      cppExample: `// Halving loop -> O(log n)
for (int i = n; i > 0; i /= 2) {
  steps++;
}`,
      commonMistakes: [
        'Forgetting that sorting inside a loop turns O(n) into O(n² log n).',
        'Ignoring space used by helper copies or hash maps.',
      ],
      whyLearning: 'It stops you from wasting 20 minutes coding a brute force that will definitely time out.',
      defaultTakeaway: 'I can estimate time/space complexity from loops and pick an approach from constraints.',
    },
  },
  {
    slug: 'maths',
    title: 'Maths',
    order: 3,
    stage: 'Beginner',
    status: 'available',
    prerequisites: ['complexity'],
    shortTagline: 'Digits, GCD/LCM, primes, and clean arithmetic tricks.',
    lesson: {
      title: 'Friendly Number Theory for Interviews',
      estimatedMinutes: 9,
      introSummary:
        'You don’t need advanced calculus for DSA — just a handful of reliable tricks: digits, divisibility, GCD, and primes.',
      sections: [
        {
          heading: '1. GCD with Euclid’s Algorithm',
          body: 'The greatest common divisor of `a` and `b` equals `gcd(b, a % b)` until `b == 0`. It runs in `O(log min(a, b))`!',
          codeCpp: `int gcd(int a, int b) {
  while (b != 0) {
    int r = a % b;
    a = b;
    b = r;
  }
  return a;
}`,
        },
        {
          heading: '2. Checking Primes up to √n',
          body: 'Factors always come in pairs `(d, n/d)`. If `n` has no divisor up to `√n`, it is prime. Use `i * i <= n` instead of floating-point `sqrt`.',
          codeCpp: `bool isPrime(int n) {
  if (n < 2) return false;
  for (int i = 2; i * i <= n; i++) {
    if (n % i == 0) return false;
  }
  return true;
}`,
        },
        {
          heading: '3. Reversing Digits Safely',
          body: 'Watch for integer overflow when reversing large numbers. Either use `long long` or only reverse half the number (handy for Palindrome Number).',
        },
      ],
    },
    quiz: [
      {
        questionId: 'm-1',
        prompt: 'What is `gcd(18, 12)`?',
        options: ['2', '3', '6', '12'],
        correctIndex: 2,
        explanation: '6 is the largest integer that divides both 18 and 12 evenly.',
      },
      {
        questionId: 'm-2',
        prompt: 'To check if `n` is prime, we only need to test divisors up to:',
        options: ['n', 'n / 2', '√n', 'log n'],
        correctIndex: 2,
        explanation: 'If n = a * b, at least one of a or b must be ≤ √n.',
      },
      {
        questionId: 'm-3',
        prompt: 'Is `-121` considered a palindrome number on LeetCode?',
        options: ['Yes', 'No, because of the minus sign', 'Only in C++', 'Depends on base'],
        correctIndex: 1,
        explanation: 'Reading -121 backwards gives 121-, which is not the same.',
      },
      {
        questionId: 'm-4',
        prompt: 'What is the formula for the sum of integers from `1` to `n`?',
        options: ['n²', 'n * (n + 1) / 2', '2n + 1', 'n * (n - 1)'],
        correctIndex: 1,
        explanation: 'Gauss’s formula computes 1 + 2 + … + n in O(1) time.',
      },
      {
        questionId: 'm-5',
        prompt: 'Why is `i * i <= n` preferred over `i <= sqrt(n)`?',
        options: [
          'Avoids floating-point rounding bugs',
          'Uses less code only',
          'Handles negative numbers',
          'Works only for even n',
        ],
        correctIndex: 0,
        explanation: 'Integer multiplication is exact and avoids floating-point precision issues.',
      },
    ],
    revisionCard: {
      keyIdea: 'Use Euclid for GCD, √n bound for factors/primes, and Gauss sum for 1..n.',
      patternToSpot: 'Problems mentioning digits, divisibility, common factors, or palindromic numbers.',
      cppExample: `long long lcm(long long a, long long b) {
  return (a / gcd(a, b)) * b; // divide first to avoid overflow
}`,
      commonMistakes: [
        'Forgetting negative numbers or 0 when checking digits/divisibility.',
        'Multiplying a * b before dividing by gcd(a, b) and overflowing.',
        'Mutating the original number when you still need to compare against it later.',
      ],
      whyLearning: 'Simple math formulas turn slow loops into crisp O(1) or O(log n) solutions.',
      defaultTakeaway: 'I remember Euclid’s GCD, √n prime check, and safe digit handling.',
    },
  },
  {
    slug: 'arrays',
    title: 'Arrays',
    order: 4,
    stage: 'Beginner',
    status: 'available',
    prerequisites: ['maths'],
    shortTagline: 'Contiguous memory, traversal, and subarray basics.',
    lesson: {
      title: 'Mastering Arrays (and C++ Vectors)',
      estimatedMinutes: 10,
      introSummary:
        'Arrays are the #1 building block in coding interviews. In C++, `vector<int>` is your go-to dynamic array.',
      sections: [
        {
          heading: '1. Fast Index Access',
          body: 'Reading or updating `nums[i]` takes `O(1)` time. Pushing to the back of a vector is amortized `O(1)`. Inserting in the middle costs `O(n)` because elements shift.',
          codeCpp: `vector<int> nums = {3, 1, 4, 1, 5};
int best = nums[0];
for (int x : nums) {
  best = max(best, x);
}`,
        },
        {
          heading: '2. Running State Pattern',
          body: 'Many array problems can be solved in ONE pass by tracking a small variable as you scan — like `currentMax`, `runningSum`, or `bestSoFar` (e.g., Kadane’s algorithm).',
          codeCpp: `int maxSubArray(vector<int>& nums) {
  int cur = nums[0], best = nums[0];
  for (int i = 1; i < (int)nums.size(); i++) {
    cur = max(nums[i], cur + nums[i]);
    best = max(best, cur);
  }
  return best;
}`,
        },
        {
          heading: '3. Watch Your Boundaries',
          body: 'Indices run from `0` to `n - 1`. Off-by-one bugs (`i <= nums.size()` or `nums[i+1]` at the last index) are the most common array errors.',
        },
      ],
    },
    quiz: [
      {
        questionId: 'ar-1',
        prompt: 'What is the time complexity of reading `nums[5]`?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(5n)'],
        correctIndex: 0,
        explanation: 'Arrays live in contiguous memory, so indexing is instant O(1).',
      },
      {
        questionId: 'ar-2',
        prompt: 'For a vector of size `n`, what is the valid index range?',
        options: ['1 to n', '0 to n', '0 to n - 1', '-1 to n - 1'],
        correctIndex: 2,
        explanation: 'C++ arrays and vectors are 0-indexed.',
      },
      {
        questionId: 'ar-3',
        prompt: 'What does inserting an element at the front (`begin()`) of a vector cost?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        correctIndex: 2,
        explanation: 'Every existing element must shift one position right.',
      },
      {
        questionId: 'ar-4',
        prompt: 'In Kadane’s algorithm, when do we start a fresh subarray at `nums[i]`?',
        options: [
          'When nums[i] is even',
          'When nums[i] > cur + nums[i]',
          'When i is odd',
          'Never',
        ],
        correctIndex: 1,
        explanation: 'If extending the previous sum gives less than starting at nums[i] alone, reset cur = nums[i].',
      },
      {
        questionId: 'ar-5',
        prompt: 'What is the safest way to initialize `maxVal` when an array may contain negative numbers?',
        options: ['0', '-1', 'nums[0] (or INT_MIN)', '100'],
        correctIndex: 2,
        explanation: 'If all numbers are negative, initializing to 0 returns a wrong answer.',
      },
    ],
    revisionCard: {
      keyIdea: 'Scan cleanly with running variables (min/max/sum) and respect 0..n-1 bounds.',
      patternToSpot: 'Contiguous subarray sums, single-pass tracking, or transforming indices.',
      cppExample: `vector<int> out(2 * n);
for (int i = 0; i < n; i++) {
  out[i] = nums[i];
  out[i + n] = nums[i];
}`,
      commonMistakes: [
        'Initializing max/min to 0 when negative numbers exist.',
        'Accessing nums[i + 1] without stopping at i < n - 1.',
        'Forgetting to check empty array edge cases.',
      ],
      whyLearning: 'Almost every other data structure is tested alongside arrays.',
      defaultTakeaway: 'I can traverse arrays safely, build output vectors, and track running state.',
    },
  },
  {
    slug: 'strings',
    title: 'Strings',
    order: 5,
    stage: 'Beginner',
    status: 'available',
    prerequisites: ['arrays'],
    shortTagline: 'Characters, ASCII math, palindromes, and frequency counts.',
    lesson: {
      title: 'Working Confidently with Strings',
      estimatedMinutes: 9,
      introSummary:
        'A string is essentially a mutable array of characters in C++. Learning ASCII tricks and palindrome checks unlocks dozens of Easy/Medium problems.',
      sections: [
        {
          heading: '1. Characters Are Numbers (ASCII)',
          body: 'Because `\'a\'` through `\'z\'` are consecutive, `c - \'a\'` maps any lowercase letter directly to index `0..25` — super clean for frequency arrays!',
          codeCpp: `int freq[26] = {0};
for (char c : s) {
  freq[c - 'a']++;
}`,
        },
        {
          heading: '2. Two Ends for Palindromes & Reversing',
          body: 'Put `l = 0` and `r = s.size() - 1`, compare or swap `s[l]` and `s[r]`, and walk inward until `l >= r`.',
          codeCpp: `void reverseStr(string& s) {
  int l = 0, r = (int)s.size() - 1;
  while (l < r) swap(s[l++], s[r--]);
}`,
        },
        {
          heading: '3. Avoid Repeated String Copies',
          body: 'Use `result += ch` (or `push_back`) instead of `result = result + ch`. The latter copies the whole string every iteration, silently turning `O(n)` into `O(n²)`.',
        },
      ],
    },
    quiz: [
      {
        questionId: 'st-1',
        prompt: 'What does `\'c\' - \'a\'` evaluate to in C++?',
        options: ['1', '2', '3', '99'],
        correctIndex: 1,
        explanation: 'a -> 0, b -> 1, c -> 2.',
      },
      {
        questionId: 'st-2',
        prompt: 'Which way of appending inside a loop is O(n) total in C++?',
        options: ['ans = ans + c;', 'ans.push_back(c);', 'ans = c + ans;', 'copy(ans)'],
        correctIndex: 1,
        explanation: 'push_back / += appends in place (amortized O(1) per char), while ans = ans + c copies every time.',
      },
      {
        questionId: 'st-3',
        prompt: 'How do you safely check if a char is a letter or digit in C++?',
        options: ['isalnum(c)', 'isprime(c)', 'isalphaOnly(c)', 'c == 0'],
        correctIndex: 0,
        explanation: '`isalnum` from `<cctype>` returns true for A–Z, a–z, and 0–9.',
      },
      {
        questionId: 'st-4',
        prompt: 'What is the time complexity to reverse a string of length n in place?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        correctIndex: 2,
        explanation: 'You perform n/2 swaps, which is O(n) time and O(1) extra space.',
      },
      {
        questionId: 'st-5',
        prompt: 'How many slots do you need to count lowercase English letters?',
        options: ['10', '26', '52', '128'],
        correctIndex: 1,
        explanation: 'There are 26 lowercase English letters a–z.',
      },
    ],
    revisionCard: {
      keyIdea: 'Treat strings like char arrays: use c - \'a\' for counts and l/r pointers from the ends.',
      patternToSpot: 'Palindromes, anagrams, character replacement, and parsing words.',
      cppExample: `int l = 0, r = (int)s.size() - 1;
while (l < r) {
  if (s[l++] != s[r--]) return false;
}`,
      commonMistakes: [
        'Writing ans = ans + c in a loop and getting O(n²) slowdowns.',
        'Forgetting uppercase vs lowercase or spaces/punctuation in palindromes.',
      ],
      whyLearning: 'String questions show up everywhere — from warmup rounds to parsing tasks.',
      defaultTakeaway: 'I can count chars with freq[26] and reverse/check palindromes in O(n).',
    },
  },
  {
    slug: 'sorting',
    title: 'Sorting',
    order: 6,
    stage: 'Beginner',
    status: 'available',
    prerequisites: ['strings'],
    shortTagline: 'When ordering data makes the answer jump right out.',
    lesson: {
      title: 'Sorting as a Problem-Solving Superpower',
      estimatedMinutes: 9,
      introSummary:
        'Sorting costs `O(n log n)` and often turns a messy problem into a simple one-pass scan.',
      sections: [
        {
          heading: '1. Built-in `std::sort`',
          body: 'In C++, `sort(nums.begin(), nums.end())` sorts ascending in `O(n log n)`. Add a custom lambda comparator whenever you want descending or pair sorting.',
          codeCpp: `sort(nums.begin(), nums.end()); // ascending
sort(nums.begin(), nums.end(), greater<int>()); // descending`,
        },
        {
          heading: '2. Why Sort First?',
          body: 'Once sorted, duplicates sit side-by-side, the smallest/largest are at the ends, and pairing elements greedily becomes obvious.',
        },
        {
          heading: '3. Know the Trade-off',
          body: 'Sorting destroys original indices. If you need original positions, pair each value with its index before sorting.',
        },
      ],
    },
    quiz: [
      {
        questionId: 'so-1',
        prompt: 'What is the time complexity of `std::sort` in C++?',
        options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
        correctIndex: 1,
        explanation: 'std::sort uses introsort, guaranteeing O(n log n) worst-case time.',
      },
      {
        questionId: 'so-2',
        prompt: 'What happens to duplicates after sorting an array?',
        options: ['They are removed', 'They move to the end', 'They sit next to each other', 'They become negative'],
        correctIndex: 2,
        explanation: 'Equal values are always adjacent in a sorted array.',
      },
      {
        questionId: 'so-3',
        prompt: 'If a problem asks for the ORIGINAL indices of elements after sorting, what should you store?',
        options: ['Only the values', 'Pairs of {value, originalIndex}', 'A boolean array', 'Nothing extra'],
        correctIndex: 1,
        explanation: 'Storing pairs preserves each element’s original index through the sort.',
      },
      {
        questionId: 'so-4',
        prompt: 'Which comparator sorts integers from largest to smallest?',
        options: ['less<int>()', 'greater<int>()', 'equal_to<int>()', 'abs<int>()'],
        correctIndex: 1,
        explanation: 'greater<int>() places larger numbers earlier.',
      },
      {
        questionId: 'so-5',
        prompt: 'Which problem becomes trivial once you sort the array?',
        options: ['Finding k smallest items', 'Checking if array is non-empty', 'Printing array length', 'Swapping index 0 and 1'],
        correctIndex: 0,
        explanation: 'After sorting, the k smallest elements are simply the first k entries.',
      },
    ],
    revisionCard: {
      keyIdea: 'Sorting in O(n log n) groups duplicates and aligns min/max values at the ends.',
      patternToSpot: 'Finding closest pairs, k-th values, missing numbers, or comparing distributions.',
      cppExample: `vector<pair<int, string>> people;
sort(people.rbegin(), people.rend());`,
      commonMistakes: [
        'Forgetting that sorting mutates the original order.',
        'Using `<=` instead of `<` in a custom comparator (causes undefined behavior).',
      ],
      whyLearning: 'Sorting is often the fastest way to simplify a tricky array question.',
      defaultTakeaway: 'I know when to sort first and how to write a safe C++ comparator.',
    },
  },
  {
    slug: 'searching',
    title: 'Searching',
    order: 7,
    stage: 'Beginner',
    status: 'available',
    prerequisites: ['sorting'],
    shortTagline: 'Linear scan vs Binary Search in O(log n).',
    lesson: {
      title: 'Binary Search: Cut the Work in Half',
      estimatedMinutes: 10,
      introSummary:
        'Whenever data is sorted (or has a yes/no boundary), binary search finds your answer in `O(log n)` — just ~20 steps for a million items!',
      sections: [
        {
          heading: '1. Classic Binary Search Template',
          body: 'Maintain a closed range `[left, right]`. Compute `mid = left + (right - left) / 2` to prevent integer overflow.',
          codeCpp: `int binarySearch(vector<int>& nums, int target) {
  int l = 0, r = (int)nums.size() - 1;
  while (l <= r) {
    int mid = l + (r - l) / 2;
    if (nums[mid] == target) return mid;
    if (nums[mid] < target) l = mid + 1;
    else r = mid - 1;
  }
  return -1;
}`,
        },
        {
          heading: '2. Finding Boundaries',
          body: 'When looking for the first `true` value (like First Bad Version), save the candidate or set `r = mid` when `mid` is valid, and keep narrowing until `l == r`.',
        },
      ],
    },
    quiz: [
      {
        questionId: 'se-1',
        prompt: 'What MUST be true before using standard binary search?',
        options: ['All numbers are positive', 'Array is sorted', 'Length is a power of 2', 'No duplicates exist'],
        correctIndex: 1,
        explanation: 'Binary search relies on order to safely discard half the array each step.',
      },
      {
        questionId: 'se-2',
        prompt: 'Why write `mid = l + (r - l) / 2` instead of `(l + r) / 2`?',
        options: ['It is faster', 'It avoids integer overflow when l + r is huge', 'It rounds up', 'It works on strings'],
        correctIndex: 1,
        explanation: 'Adding two large ints can overflow 32-bit int before dividing by 2.',
      },
      {
        questionId: 'se-3',
        prompt: 'About how many checks does binary search need on 1,000,000 items?',
        options: ['~20', '~1,000', '~500,000', '~100'],
        correctIndex: 0,
        explanation: '2²⁰ is ~1,048,576, so at most 20 comparisons are needed.',
      },
      {
        questionId: 'se-4',
        prompt: 'In the closed `[l, r]` template, if `nums[mid] < target`, how do we update `l`?',
        options: ['l = mid', 'l = mid + 1', 'r = mid - 1', 'l = 0'],
        correctIndex: 1,
        explanation: 'We already checked mid and know it is too small, so skip it with mid + 1.',
      },
      {
        questionId: 'se-5',
        prompt: 'What happens in classic binary search if the target is NOT found?',
        options: ['l points to the insert position', 'r equals n', 'mid is 0', 'Infinite loop'],
        correctIndex: 0,
        explanation: 'When the loop exits with l > r, l sits at the exact index where target belongs.',
      },
    ],
    revisionCard: {
      keyIdea: 'Discard half the search space every step using a monotonic condition.',
      patternToSpot: 'Sorted array lookup, "first/last occurrence", or "minimum valid answer".',
      cppExample: `while (l <= r) {
  int mid = l + (r - l) / 2;
  if (nums[mid] == target) return mid;
  if (nums[mid] < target) l = mid + 1;
  else r = mid - 1;
}`,
      commonMistakes: [
        'Forgetting mid + 1 / mid - 1 and hitting an infinite loop.',
        'Using (l + r) / 2 when indices/answers can be large.',
      ],
      whyLearning: 'Binary search turns linear O(n) searches into instant O(log n) lookups.',
      defaultTakeaway: 'I can write overflow-safe binary search without getting stuck in infinite loops.',
    },
  },
  {
    slug: 'hashing',
    title: 'Hashing',
    order: 8,
    stage: 'Beginner',
    status: 'available',
    prerequisites: ['searching'],
    shortTagline: 'Hash maps & sets for instant O(1) lookups.',
    lesson: {
      title: 'Hash Maps & Sets: Trading Space for Speed',
      estimatedMinutes: 10,
      introSummary:
        'Hashing lets you answer "Have I seen this before?" or "How many times did it appear?" in average `O(1)` time.',
      sections: [
        {
          heading: '1. `unordered_set` vs `unordered_map`',
          body: 'Use `unordered_set` when you only care about presence (duplicates, unique items). Use `unordered_map` when you attach a value — like a frequency count or an index.',
          codeCpp: `// Classic Two Sum idea in O(n)
unordered_map<int, int> seen;
for (int i = 0; i < (int)nums.size(); i++) {
  int need = target - nums[i];
  if (seen.count(need)) return {seen[need], i};
  seen[nums[i]] = i;
}`,
        },
        {
          heading: '2. When to Prefer a Simple Array',
          body: 'If keys are small (like lowercase letters `a..z`), a fixed array `int cnt[26]` is faster and uses less memory than a hash map.',
        },
      ],
    },
    quiz: [
      {
        questionId: 'ha-1',
        prompt: 'What is the average lookup time of `unordered_map` in C++?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        correctIndex: 0,
        explanation: 'Hash tables compute a bucket index directly for O(1) average lookup.',
      },
      {
        questionId: 'ha-2',
        prompt: 'Which structure is best for simply checking if duplicates exist?',
        options: ['unordered_set', 'stack', 'queue', 'linked list'],
        correctIndex: 0,
        explanation: 'An unordered_set tracks seen keys cleanly without storing unused values.',
      },
      {
        questionId: 'ha-3',
        prompt: 'In Two Sum, what key do we look up while visiting `nums[i]`?',
        options: ['nums[i] * 2', 'target - nums[i]', 'target + nums[i]', 'i - 1'],
        correctIndex: 1,
        explanation: 'We check if the complement (target - nums[i]) was already seen earlier.',
      },
      {
        questionId: 'ha-4',
        prompt: 'Why use `seen.count(key)` before reading `seen[key]`?',
        options: [
          'Reading seen[key] inserts a default 0 if missing',
          'It sorts the map',
          'count() deletes old keys',
          'It prevents duplicates',
        ],
        correctIndex: 0,
        explanation: 'operator[] creates a new entry with value 0 when the key is not present.',
      },
      {
        questionId: 'ha-5',
        prompt: 'What is the time complexity of Two Sum using a hash map?',
        options: ['O(n²)', 'O(n log n)', 'O(n)', 'O(1)'],
        correctIndex: 2,
        explanation: 'One pass over the array with O(1) average lookups gives O(n) time and O(n) space.',
      },
    ],
    revisionCard: {
      keyIdea: 'Remember what you already saw in a hash set/map to replace inner loops with O(1) checks.',
      patternToSpot: 'Duplicates, frequencies, anagrams, or finding pairs that sum to a target.',
      cppExample: `unordered_set<int> seen;
for (int x : nums) {
  if (seen.count(x)) return true;
  seen.insert(x);
}`,
      commonMistakes: [
        'Using `map[key]` just to test existence (silently inserts a 0 entry).',
        'Forgetting to store the element AFTER checking for its complement in Two Sum.',
      ],
      whyLearning: 'Hashing is the #1 trick for upgrading O(n²) brute forces to O(n).',
      defaultTakeaway: 'I can spot when a hash map/set turns a nested loop into a single pass.',
    },
  },

  // Coming soon topics (exact remaining 19 requested topics)
  { slug: 'two-pointers', title: 'Two Pointers', order: 9, stage: 'Explorer', status: 'coming_soon', prerequisites: ['hashing'], shortTagline: 'Move two indices smartly across sorted arrays.' },
  { slug: 'sliding-window', title: 'Sliding Window', order: 10, stage: 'Explorer', status: 'coming_soon', prerequisites: ['two-pointers'], shortTagline: 'Reuse work across moving subarrays & substrings.' },
  { slug: 'prefix-sums', title: 'Prefix Sums', order: 11, stage: 'Explorer', status: 'coming_soon', prerequisites: ['arrays'], shortTagline: 'Answer range sum queries in O(1).' },
  { slug: 'recursion', title: 'Recursion', order: 12, stage: 'Explorer', status: 'coming_soon', prerequisites: ['language-basics'], shortTagline: 'Solve big problems using smaller copies.' },
  { slug: 'linked-lists', title: 'Linked Lists', order: 13, stage: 'Explorer', status: 'coming_soon', prerequisites: ['two-pointers'], shortTagline: 'Pointer juggling, reversing, and cycle detection.' },
  { slug: 'stacks', title: 'Stacks', order: 14, stage: 'Explorer', status: 'coming_soon', prerequisites: ['arrays'], shortTagline: 'LIFO thinking and monotonic stacks.' },
  { slug: 'queues', title: 'Queues', order: 15, stage: 'Explorer', status: 'coming_soon', prerequisites: ['stacks'], shortTagline: 'FIFO order, deques, and BFS prep.' },
  { slug: 'trees', title: 'Trees', order: 16, stage: 'Builder', status: 'coming_soon', prerequisites: ['recursion', 'queues'], shortTagline: 'DFS/BFS traversals on hierarchical data.' },
  { slug: 'bst', title: 'BST', order: 17, stage: 'Builder', status: 'coming_soon', prerequisites: ['trees'], shortTagline: 'Ordered trees for fast search and updates.' },
  { slug: 'heaps', title: 'Heaps', order: 18, stage: 'Builder', status: 'coming_soon', prerequisites: ['trees'], shortTagline: 'Priority queues and top-k patterns.' },
  { slug: 'backtracking', title: 'Backtracking', order: 19, stage: 'Builder', status: 'coming_soon', prerequisites: ['recursion'], shortTagline: 'Explore all choices and undo cleanly.' },
  { slug: 'greedy', title: 'Greedy', order: 20, stage: 'Builder', status: 'coming_soon', prerequisites: ['sorting'], shortTagline: 'Pick the best local choice when it works.' },
  { slug: 'intervals', title: 'Intervals', order: 21, stage: 'Builder', status: 'coming_soon', prerequisites: ['greedy'], shortTagline: 'Merge, overlap, and schedule ranges.' },
  { slug: 'graphs', title: 'Graphs', order: 22, stage: 'Challenger', status: 'coming_soon', prerequisites: ['trees'], shortTagline: 'BFS, DFS, shortest paths, and topological sort.' },
  { slug: 'union-find', title: 'Union-Find', order: 23, stage: 'Challenger', status: 'coming_soon', prerequisites: ['graphs'], shortTagline: 'Disjoint sets for dynamic connectivity.' },
  { slug: 'dynamic-programming', title: 'Dynamic Programming', order: 24, stage: 'Challenger', status: 'coming_soon', prerequisites: ['recursion'], shortTagline: 'Save overlapping subproblems to run fast.' },
  { slug: 'tries', title: 'Tries', order: 25, stage: 'Challenger', status: 'coming_soon', prerequisites: ['strings', 'trees'], shortTagline: 'Prefix trees for fast word lookup.' },
  { slug: 'bit-manipulation', title: 'Bit Manipulation', order: 26, stage: 'Challenger', status: 'coming_soon', prerequisites: ['maths'], shortTagline: 'XOR tricks, masks, and power-of-two checks.' },
  { slug: 'segment-fenwick-trees', title: 'Segment and Fenwick Trees', order: 27, stage: 'Challenger', status: 'coming_soon', prerequisites: ['prefix-sums', 'trees'], shortTagline: 'Fast range queries with live updates.' },
];
