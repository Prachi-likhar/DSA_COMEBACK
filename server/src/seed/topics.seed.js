import { moreTopicsSeed } from './moreTopics.data.js';
import { enrichTopicsWithFullContent } from './fullContentEnricher.js';

const rawTopicsSeed = [
  {
    slug: 'language-basics',
    title: 'Language Basics',
    order: 1,
    stage: 'Beginner',
    status: 'available',
    prerequisites: [],
    shortTagline: 'Input, output, and data types in C++.',
    lesson: {
      title: 'Input, Output and Data Types',
      estimatedMinutes: 15,
      introSummary:
        'Before writing clever algorithms, your program needs to read data in, store it in the right kind of box, and print an answer out. In this lesson you will learn C++ input, output, and core data types from zero.',
      sections: [
        {
          heading: '1. Why It Matters (Real-Life Example)',
          body: 'Imagine filling out a college canteen billing form. Each blank expects a different kind of information: the item name is text, the quantity is a whole number, the price can have decimals, and "Apply student discount?" is a yes/no choice. If you write a price inside a whole-number box, the paise vanish and the bill is wrong. C++ works the same way: every value lives in a typed box so the computer knows how much memory to reserve and how to do math on it safely.',
        },
        {
          heading: '2. Concept Step by Step',
          body: 'Step 1 — Include headers: `#include <iostream>` gives you `cin` and `cout`, and `#include <string>` gives you `string`.\nStep 2 — Pick the right data type (box): `int` for whole numbers up to about 2×10⁹, `long long` for huge whole numbers up to about 9×10¹⁸, `double` for decimals, `char` for one single character (in single quotes like `\'B\'`), `bool` for `true`/`false` (reads `1` or `0`), and `string` for text (in double quotes like `"Aarav"`).\nStep 3 — Read input with `cin >>`: the arrows point INTO the variable (`cin >> age;`). You can chain multiple values separated by spaces or newlines.\nStep 4 — Print output with `cout <<`: the arrows point OUT to the screen (`cout << age << "\\n";`). Prefer `"\\n"` over `endl` for speed.\nStep 5 — Reading full lines with spaces: `cin >>` stops at the first space. Use `getline(cin >> ws, fullName);` when text can contain spaces.',
        },
        {
          heading: '3. Dry-Run Table (Input Stream -> Memory)',
          body: 'Trace input `Aarav 19 8.75 B 1` step by step through Example 1:\n\nInput token | Variable | Type | Stored value | Notes\n"Aarav" | name | string | "Aarav" | Stops at first space\n19 | age | int | 19 | Whole number\n8.75 | cgpa | double | 8.75 | Keeps decimal part\nB | section | char | \'B\' | Single character\n1 | hasIdCard | bool | true | 1 becomes true, 0 becomes false',
        },
        {
          heading: '4A. Code Example 1 — Core Types with cin & cout',
          body: 'Input:\nAarav 19 8.75 B 1\n\nReal output (compiled with g++ -std=c++17 -Wall -Wextra):\nStudent: Aarav\nAge: 19\nCGPA: 8.75\nSection: B\nHas ID card: Yes',
          codeCpp: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string name;
  int age;
  double cgpa;
  char section;
  bool hasIdCard;

  cin >> name >> age >> cgpa >> section >> hasIdCard;

  cout << "Student: " << name << "\\n";
  cout << "Age: " << age << "\\n";
  cout << "CGPA: " << cgpa << "\\n";
  cout << "Section: " << section << "\\n";
  cout << "Has ID card: " << (hasIdCard ? "Yes" : "No") << "\\n";
  return 0;
}`,
        },
        {
          heading: '4B. Code Example 2 — Integer Division & Safe Overflow',
          body: 'Input: (none)\n\nReal output (compiled with g++ -std=c++17 -Wall -Wextra):\nint division: 3\ndouble division: 3.5\nsafeProduct: 10000000000',
          codeCpp: `#include <iostream>
using namespace std;

int main() {
  int a = 7, b = 2;
  cout << "int division: " << a / b << "\\n";
  cout << "double division: " << static_cast<double>(a) / b << "\\n";

  int x = 100000;
  long long safeProduct = 1LL * x * x;
  cout << "safeProduct: " << safeProduct << "\\n";
  return 0;
}`,
        },
        {
          heading: '4C. Code Example 3 — Reading Full Lines with Spaces',
          body: 'Input:\n42\nRiya Sharma\n\nReal output (compiled with g++ -std=c++17 -Wall -Wextra):\nRoll: 42\nName: Riya Sharma',
          codeCpp: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int rollNo;
  string fullName;

  cin >> rollNo;
  getline(cin >> ws, fullName);

  cout << "Roll: " << rollNo << "\\n";
  cout << "Name: " << fullName << "\\n";
  return 0;
}`,
        },
        {
          heading: '5. Common Mistakes & Edge Cases',
          body: '1. Integer overflow: `100000 * 100000` is 10¹⁰, which overflows a 32-bit `int` (max ~2.1×10⁹). Prefix with `1LL *` or store in `long long`.\n2. Integer division truncation: `7 / 2` gives `3`, not `3.5`. Cast one side with `static_cast<double>(a) / b` when you want decimals.\n3. Spaces in text: `cin >> name;` stops at whitespace, so `"Riya Sharma"` becomes just `"Riya"`.\n4. Leftover newline before `getline`: after `cin >> rollNo;`, the Enter key stays in the buffer. `getline(cin >> ws, fullName);` skips that leftover whitespace cleanly.\n5. Uninitialized variables: reading an `int` before assigning or reading into it with `cin` produces unpredictable garbage values.\n6. Quotes mix-up: `char` uses single quotes (`\'A\'`), while `string` uses double quotes (`"A"`).',
        },
        {
          heading: '6. Time and Space Complexity',
          body: 'Reading or printing a single primitive (`int`, `long long`, `double`, `char`, `bool`) takes `O(1)` time and `O(1)` space (fixed bytes: typically 1 byte for `char`/`bool`, 4 bytes for `int`, 8 bytes for `long long`/`double`). Reading or printing a `string` of length `L` takes `O(L)` time and `O(L)` space. In large DSA problems (10⁵+ values), turning off C stdio sync with `ios::sync_with_stdio(false); cin.tie(nullptr);` and printing `"\\n"` instead of `endl` keeps input/output fast.',
        },
        {
          heading: '7. Quiz Preview',
          body: 'Test your understanding with the 5 quiz questions in the Quiz stop — every question includes a clear explanation right after you submit.',
        },
        {
          heading: '8. Five Practice Problems (Easy to Harder)',
          body: 'Try coding each of these in C++ on your own machine:\n1. (Easy) Greeting Card: Read a single-word name and print `Hello, <name>!`.\n2. (Easy) Canteen Bill Split: Read total bill (whole number) and number of friends (whole number). Print both the integer share and the exact decimal share using `double`.\n3. (Easy–Medium) Full Name & Roll Number: Read a roll number on line 1 and a full name (with spaces) on line 2. Print them as `Roll <number>: <full name>`.\n4. (Medium) Big Product Watchout: Read two integers up to 10⁶ and print their exact product without `int` overflow.\n5. (Medium) Mini Student Report: Read roll number, full name (spaces allowed), three subject marks (integers), and attendance flag (`1` or `0`). Print the average marks as a `double` and whether the student is Present or Absent.',
        },
        {
          heading: '9. Short Revision Summary',
          body: 'Match the box to the data: `int` (up to ~2×10⁹), `long long` (up to ~9×10¹⁸), `double` (decimals), `char` (one letter), `bool` (true/false), `string` (text). Use `cin >>` for single tokens, `getline(cin >> ws, s)` for full lines with spaces, `"\\n"` for fast newlines, `1LL *` to avoid overflow, and `static_cast<double>` when you need decimal division.',
        },
        {
          heading: 'Subtopic 2 · 1. Operators & Conditions — Why It Matters',
          body: 'Think of a college attendance portal: it subtracts absent days from total classes (arithmetic), checks if attendance is at least 75% (comparison), checks if you also cleared fees (logical AND), and prints either "Allowed for exam" or "Meet HOD" (condition). Operators do the math and comparisons; conditions let your program choose a path.',
        },
        {
          heading: 'Subtopic 2 · 2. Concept Step by Step',
          body: 'Step 1 — Arithmetic operators: `+`, `-`, `*`, `/` (integer division when both sides are ints), `%` (remainder).\nStep 2 — Assignment & update: `=`, `+=`, `-=`, `*=`, `/=`, plus `++x` (add first, then use) and `x++` (use first, then add).\nStep 3 — Comparison operators: `==`, `!=`, `<`, `>`, `<=`, `>=`. Always return `true` (1) or `false` (0).\nStep 4 — Logical operators: `&&` (both true), `||` (at least one true), `!` (flip true/false). Both `&&` and `||` short-circuit: C++ stops evaluating once the answer is decided.\nStep 5 — Precedence: `*`, `/`, `%` run before `+`, `-`; comparisons run before `&&`, which runs before `||`. Use parentheses whenever a rule could look ambiguous.\nStep 6 — Choosing branches: `if / else if / else` checks conditions top to bottom and stops at the first match. Use `switch` for clean fixed integer/char choices (always add `break`), and `(cond ? A : B)` for tiny inline choices.',
        },
        {
          heading: 'Subtopic 2 · 3. Dry-Run Table (marks = 82)',
          body: 'Trace `marks = 82` through Example 2 (top to bottom):\n\nCheck | Expression | Result | Action\n1 | `marks < 0 || marks > 100` | false || false -> false | Skip\n2 | `marks >= 90` | 82 >= 90 -> false | Skip\n3 | `marks >= 75` | 82 >= 75 -> true | Print "Grade B" and EXIT ladder\n4 | `marks >= 40` | Not checked | Skipped because branch 3 matched',
        },
        {
          heading: 'Subtopic 2 · 4A. Code Example 1 — Arithmetic, +=, and x++',
          body: 'Input: (none)\n\nReal output (compiled with g++ -std=c++17 -Wall -Wextra):\nAdd: 17\nSub: 9\nMul: 52\nDiv: 3\nMod: 1\nAfter += 3: 8\nx++ prints: 8\nNow x is: 9',
          codeCpp: `#include <iostream>
using namespace std;

int main() {
  int a = 13, b = 4;
  cout << "Add: " << (a + b) << "\\n";
  cout << "Sub: " << (a - b) << "\\n";
  cout << "Mul: " << (a * b) << "\\n";
  cout << "Div: " << (a / b) << "\\n";
  cout << "Mod: " << (a % b) << "\\n";

  int x = 5;
  x += 3;
  cout << "After += 3: " << x << "\\n";
  cout << "x++ prints: " << x++ << "\\n";
  cout << "Now x is: " << x << "\\n";
  return 0;
}`,
        },
        {
          heading: 'Subtopic 2 · 4B. Code Example 2 — if / else if / else Ladder',
          body: 'Input: 82\n\nReal output (compiled with g++ -std=c++17 -Wall -Wextra):\nGrade B',
          codeCpp: `#include <iostream>
using namespace std;

int main() {
  int marks;
  cin >> marks;

  if (marks < 0 || marks > 100) {
    cout << "Invalid marks\\n";
  } else if (marks >= 90) {
    cout << "Grade A\\n";
  } else if (marks >= 75) {
    cout << "Grade B\\n";
  } else if (marks >= 40) {
    cout << "Grade C (Pass)\\n";
  } else {
    cout << "Needs Improvement\\n";
  }
  return 0;
}`,
        },
        {
          heading: 'Subtopic 2 · 4C. Code Example 3 — switch-case & Ternary',
          body: 'Input: 2\n\nReal output (compiled with g++ -std=c++17 -Wall -Wextra):\nTuesday\nStatus: Adult',
          codeCpp: `#include <iostream>
using namespace std;

int main() {
  int day;
  cin >> day;

  switch (day) {
    case 1: cout << "Monday\\n"; break;
    case 2: cout << "Tuesday\\n"; break;
    case 3: cout << "Wednesday\\n"; break;
    default: cout << "Mid/Late week\\n"; break;
  }

  int age = 19;
  string status = (age >= 18) ? "Adult" : "Minor";
  cout << "Status: " << status << "\\n";
  return 0;
}`,
        },
        {
          heading: 'Subtopic 2 · 5. Common Mistakes & Edge Cases',
          body: '1. Writing `=` instead of `==`: `if (x = 5)` assigns 5 and evaluates to true instead of comparing!\n2. Forgetting `break` in `switch`: execution falls through into the next `case` automatically.\n3. Ordering `else if` carelessly: checking `>= 40` before `>= 90` prints Grade C for a 95.\n4. Division or modulo by 0: `a / 0` or `a % 0` crashes at runtime — guard with `if (b != 0)`.\n5. Chained comparisons: `10 < x < 20` does NOT work in C++; write `x > 10 && x < 20`.\n6. Confusing `x++` and `++x` inside `cout` or array indices.',
        },
        {
          heading: 'Subtopic 2 · 6. Time and Space Complexity',
          body: 'Every arithmetic, comparison, logical, ternary, `if/else`, and `switch` operation runs in `O(1)` time and `O(1)` extra space.',
        },
        {
          heading: 'Subtopic 2 · 7. Five Practice Quiz Questions (with Answers)',
          body: '1. What is `13 % 4`? -> `1` (4 × 3 = 12, remainder 1).\n2. What does `if (x = 0)` do in C++? -> Assigns 0 to `x` and evaluates as `false` (use `==` to compare!).\n3. Why is `x > 10 && x < 20` needed instead of `10 < x < 20`? -> `10 < x` produces `0` or `1`, which is then compared to `20` (always true!).\n4. What happens if you omit `break` at the end of `case 2:` in a `switch`? -> Execution falls straight through into `case 3:`.\n5. With `int x = 8;`, what does `cout << x++;` print? -> `8`, then `x` becomes `9` (verified in Example 1).',
        },
        {
          heading: 'Subtopic 2 · 8. Five Practice Problems (Easy to Harder)',
          body: '1. (Easy) Even or Odd: Read an integer and print `Even` or `Odd` using `%`.\n2. (Easy) Largest of Three: Read 3 integers and print the largest using `if / else if / else` and `&&`.\n3. (Easy–Medium) Simple Calculator: Read `a op b` (`+`, `-`, `*`, `/`) and use `switch` (guard against divide by 0!).\n4. (Medium) Leap Year Checker: Print `Leap` if divisible by 400, OR divisible by 4 and NOT 100.\n5. (Medium) Electricity Slab Bill: Compute total bill using progressive unit slabs (`0–100`, `101–200`, `200+`) with careful `else if` boundaries.',
        },
        {
          heading: 'Subtopic 2 · 9. Short Revision Summary',
          body: 'Use `==` to compare, `&&`/`||` for combined rules (never chain `a < b < c`), guard `%`/`/` against 0, put the most specific `else if` branches first, always end `switch` cases with `break`, and watch `x++` vs `++x`. All single checks run in O(1).',
        },
      ],
    },
    quiz: [
      {
        questionId: 'lb-1',
        prompt: 'Which C++ data type safely holds a positive integer around `10¹²`?',
        options: ['int', 'short', 'long long', 'char'],
        correctIndex: 2,
        explanation: 'A 32-bit int overflows around 2.1×10⁹, while 64-bit long long safely holds up to ~9.2×10¹⁸.',
      },
      {
        questionId: 'lb-2',
        prompt: 'What does `7 / 2` evaluate to in C++ when both `7` and `2` are `int`?',
        options: ['3.5', '4', '3', '3.0'],
        correctIndex: 2,
        explanation: 'Integer division drops the decimal part, so 7 / 2 gives 3. Use static_cast<double>(7) / 2 to get 3.5.',
      },
      {
        questionId: 'lb-3',
        prompt: 'What happens when you read `"Riya Sharma"` using `cin >> name;`?',
        options: [
          'It reads the entire line "Riya Sharma"',
          'It reads only "Riya" and stops at the space',
          'It causes a compile error',
          'It removes the space and stores "RiyaSharma"',
        ],
        correctIndex: 1,
        explanation: 'The extraction operator >> stops at the first whitespace character, so only the first word is read.',
      },
      {
        questionId: 'lb-4',
        prompt: 'Why do we write `getline(cin >> ws, fullName);` after `cin >> rollNo;`?',
        options: [
          'To convert rollNo into a string',
          'To skip the leftover newline/whitespace before reading the full line',
          'To sort the characters in fullName',
          'To speed up cout',
        ],
        correctIndex: 1,
        explanation: 'cin >> rollNo leaves the trailing newline in the input buffer; cin >> ws consumes leading whitespace so getline reads the actual name.',
      },
      {
        questionId: 'lb-5',
        prompt: 'Why did Example 2 write `1LL * x * x` instead of `x * x` when `x = 100000`?',
        options: [
          '1LL promotes the multiplication to 64-bit long long to prevent int overflow',
          'C++ does not allow multiplying a variable by itself',
          '1LL converts the result to a double',
          'x * x returns 0 in C++17',
        ],
        correctIndex: 0,
        explanation: '100000 * 100000 is 10¹⁰, which overflows a 32-bit int. Multiplying by 1LL first promotes the math to long long.',
      },
    ],
    revisionCard: {
      keyIdea: 'Pick the right typed box (`int`, `long long`, `double`, `char`, `bool`, `string`), read with `cin >>` or `getline(cin >> ws, s)`, and print with `cout <<` and `"\\n"`.',
      patternToSpot: 'Check input constraints for numbers > 2×10⁹ (`long long`), decimal answers (`double`), or text with spaces (`getline`).',
      cppExample: `int rollNo;
string fullName;
cin >> rollNo;
getline(cin >> ws, fullName);
cout << "Roll: " << rollNo << "\\nName: " << fullName << "\\n";`,
      commonMistakes: [
        'Using int instead of long long and hitting silent overflow (use 1LL * for products).',
        'Expecting 7 / 2 to give 3.5 instead of 3.',
        'Using cin >> for text containing spaces, or forgetting cin >> ws before getline.',
        'Mixing up single quotes (char) and double quotes (string).',
      ],
      whyLearning: 'Clean input, output, and types stop silly bugs so you can focus 100% on solving DSA problems.',
      defaultTakeaway: 'I know when to choose int, long long, double, char, bool, and string, and how to read lines safely with getline.',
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

  // Full Explorer, Builder, and Challenger topics (orders 9–27)
  ...moreTopicsSeed,
];

export const topicsSeed = enrichTopicsWithFullContent(rawTopicsSeed);
