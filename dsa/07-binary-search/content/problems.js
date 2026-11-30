/* Binary Search: problem cards (Easy -> Medium -> Hard). Every scenario: classic, boundary, rotated, peak, 2D, on-answer, partition. */
DSAKit.problems([
  {
    no: 1, title: "Binary Search", source: "LeetCode 704", difficulty: "Easy", pattern: "classic exact match", scenario: "Sorted array-la oru element thedanum", mustDo: true, companies: "Amazon, Microsoft, Zoho",
    question: "<p>Ascending order-la sort aana integer array <code>nums</code> (distinct values) and oru <code>target</code> kudupaanga. Target irundha adhoda index return pannanum, illana <code>-1</code>. Constraint: O(log n) time venum.</p>",
    example: "Input: nums = [-1,0,3,5,9,12], target = 9\nOutput: 4\nWhy: nums[4] = 9",
    approach: "<ol><li><b>Brute force:</b> left-la irundhu right varaikkum linear scan, O(n). Sorted-nu information-a waste pannrom.</li><li><b>Optimal idea:</b> dictionary-la word thedra maadhiri, nadula open pannu. <code>nums[mid]</code> chinnadha irundha target right paadhi-la dhaan irukkum, periyadha irundha left paadhi-la. Ovvoru step-um search space paadhi aagum.</li><li><code>lo = 0</code>, <code>hi = n - 1</code>, <code>while (lo &lt;= hi)</code>. <code>mid = lo + (hi - lo) / 2</code> (overflow avoid panna, <code>(lo + hi)</code> 2^31 thaandalaam).</li><li><b>Dry run:</b> lo=0, hi=5 → mid=2, nums[2]=3 &lt; 9 → lo 0→3. mid=4, nums[4]=9 == target → return 4.</li><li>Loop mudinjaa (lo &gt; hi) element illa → -1.</li></ol>",
    code: `int search(int[] nums, int target) {
    int lo = 0, hi = nums.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;      // overflow safe mid
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) lo = mid + 1;   // right paadhi-ku po
        else hi = mid - 1;                      // left paadhi-ku po
    }
    return -1;
}`,
    time: "O(log n)", space: "O(1)",
    followUp: "Recursive version ezhudhunga (space O(log n) aagum). Array descending-a irundha comparison-a flip pannanum.",
  },
  {
    no: 2, title: "Search Insert Position", source: "LeetCode 35", difficulty: "Easy", pattern: "lower bound (first >= x)", scenario: "Target illana enga insert pannanum", mustDo: true, companies: "Amazon, Google",
    question: "<p>Sorted distinct array <code>nums</code> and <code>target</code>. Target irundha adhoda index, illana sorted order break aagama adha insert panna vendiya index return pannanum. O(log n).</p>",
    example: "Input: nums = [1,3,5,6], target = 2\nOutput: 1\nWhy: 2 vandhu 1 and 3 nadula, index 1-la varum",
    approach: "<ol><li>Idhu actually <b>lower bound</b>: first index where <code>nums[i] &gt;= target</code>.</li><li><code>nums[mid] &lt; target</code> na mid and adhuku left ellam useless → <code>lo = mid + 1</code>. Illana mid oru candidate, <code>hi = mid - 1</code> panni innum left-la paakrom.</li><li>Loop mudiyumbodhu <code>lo</code> eppovume 'target-a vida chinnadha illadha first position'-la nikkum. Adhu dhaan answer.</li><li><b>Dry run</b> [1,3,5,6], t=2: lo=0,hi=3 → mid=1 (3 &gt;= 2) hi 3→0. mid=0 (1 &lt; 2) lo 0→1. lo &gt; hi → return 1.</li><li>Edge: target ellathayum vida periya → lo = n (last-la insert).</li></ol>",
    code: `int searchInsert(int[] nums, int target) {
    int lo = 0, hi = nums.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] < target) lo = mid + 1;  // mid useless, right-ku po
        else hi = mid - 1;                     // mid candidate, left-la innum paaru
    }
    return lo;   // first index with nums[i] >= target
}`,
    time: "O(log n)", space: "O(1)",
    followUp: "Upper bound (first &gt; x) venum na <code>nums[mid] &lt;= target</code> nu condition maathunga, avlo dhaan.",
  },
  {
    no: 3, title: "First Bad Version", source: "LeetCode 278", difficulty: "Easy", pattern: "first true in monotonic predicate", scenario: "FFFF...TTTT boundary kandupidi", mustDo: true, companies: "Facebook, Microsoft",
    question: "<p>Versions <code>1..n</code>. Oru version bad aana adhuku apram ella version-um bad. <code>isBadVersion(v)</code> API kudupaanga. First bad version-a minimum API calls-la kandupidikkanum.</p>",
    example: "Input: n = 5, bad = 4\nOutput: 4\nWhy: isBadVersion(3)=false, isBadVersion(4)=true",
    approach: "<ol><li>Predicate pattern: F F F T T. First T thedrom. Idhu dhaan 'binary search on boolean' template.</li><li><code>lo = 1, hi = n</code>, <code>while (lo &lt; hi)</code>. mid bad-na answer mid or adhuku left → <code>hi = mid</code> (mid-a drop pannakoodadhu). Good-na <code>lo = mid + 1</code>.</li><li><code>lo == hi</code> aagumbodhu adhu dhaan first bad.</li><li><b>Dry run</b> n=5, bad=4: lo=1,hi=5 → mid=3 good → lo 1→4. mid=4 bad → hi 5→4. lo==hi=4 → return 4.</li><li>Overflow trap: n = 2^31 - 1 kitta <code>(lo + hi) / 2</code> overflow aagum, adhanala <code>lo + (hi - lo) / 2</code>.</li></ol>",
    code: `int badVersion = 4;                                   // LeetCode API stub
boolean isBadVersion(int v) { return v >= badVersion; }

int firstBadVersion(int n) {
    int lo = 1, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (isBadVersion(mid)) hi = mid;   // mid bad, answer mid or left
        else lo = mid + 1;                 // mid good, answer right-la
    }
    return lo;
}`,
    time: "O(log n) API calls", space: "O(1)",
    followUp: "<code>lo &lt; hi</code> + <code>hi = mid</code> vs <code>lo &lt;= hi</code> + ans variable: rendu template-um explain panna mudiyanum.",
  },
  {
    no: 4, title: "Guess Number Higher or Lower", source: "LeetCode 374", difficulty: "Easy", pattern: "classic with API feedback", scenario: "Compare result API-la irundhu varum", companies: "Google",
    question: "<p>1 to n-la oru number pick pannirukaanga. <code>guess(num)</code> API: -1 na un guess periyadhu, 1 na chinnadhu, 0 na correct. Picked number-a return pannanum.</p>",
    example: "Input: n = 10, pick = 6\nOutput: 6",
    approach: "<ol><li>Linear-a 1, 2, 3... guess panna O(n) calls.</li><li>Kids game 'number guess' maadhiri nadula guess pannu. -1 vandha <code>hi = mid - 1</code>, 1 vandha <code>lo = mid + 1</code>.</li><li><b>Dry run</b> n=10, pick=6: mid=5 → 1 (low) lo 1→6. mid=8 → -1 hi 10→7. mid=6 → 0 return 6.</li></ol>",
    code: `int picked = 6;                                       // LeetCode API stub
int guess(int num) { return Integer.compare(picked, num); }

int guessNumber(int n) {
    int lo = 1, hi = n;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        int g = guess(mid);
        if (g == 0) return mid;
        if (g < 0) hi = mid - 1;   // guess romba periyadhu
        else lo = mid + 1;         // guess romba chinnadhu
    }
    return -1;
}`,
    time: "O(log n)", space: "O(1)",
  },
  {
    no: 5, title: "Sqrt(x)", source: "LeetCode 69", difficulty: "Easy", pattern: "on answer: last true", scenario: "Answer range-la binary search (math)", mustDo: true, companies: "Amazon, Microsoft, Bloomberg",
    question: "<p>Non-negative integer <code>x</code>. Square root-oda floor value return pannanum. <code>Math.sqrt</code> / pow use panna koodadhu.</p>",
    example: "Input: x = 8\nOutput: 2\nWhy: sqrt(8) = 2.828..., floor 2",
    approach: "<ol><li>Brute: 1, 2, 3... <code>i*i &lt;= x</code> varaikkum, O(sqrt x).</li><li>Observation: <code>m*m &lt;= x</code> predicate T T T F F maadhiri monotonic. Last T thedrom.</li><li>Range <code>lo = 0, hi = x</code>. <code>(long) mid * mid &lt;= x</code> na ans = mid, lo = mid + 1. Illana hi = mid - 1.</li><li><b>Overflow:</b> mid*mid int-la overflow aagum, adhanala long cast.</li><li><b>Dry run</b> x=8: lo=0,hi=8 → mid=4 (16 &gt; 8) hi→3. mid=1 (1 &lt;= 8) ans=1, lo→2. mid=2 (4 &lt;= 8) ans=2, lo→3. mid=3 (9 &gt; 8) hi→2. Stop → 2.</li></ol>",
    code: `int mySqrt(int x) {
    int lo = 0, hi = x, ans = 0;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if ((long) mid * mid <= x) { ans = mid; lo = mid + 1; }  // mid valid, periyadhu try pannu
        else hi = mid - 1;
    }
    return ans;
}`,
    time: "O(log x)", space: "O(1)",
    followUp: "Decimal precision venum na (e.g. 3 decimal places) double binary search, <code>hi - lo &gt; 1e-6</code> varaikkum loop. Nth root of m-um idhe template.",
  },
  {
    no: 6, title: "Valid Perfect Square", source: "LeetCode 367", difficulty: "Easy", pattern: "classic on value range", scenario: "Exact match on answer space",
    question: "<p>Positive integer <code>num</code>. Adhu perfect square-a (some integer k, k*k == num) nu true/false return pannanum. Library sqrt illama.</p>",
    example: "Input: num = 16\nOutput: true\nInput: num = 14\nOutput: false",
    approach: "<ol><li>1..num range-la k thedrom. <code>k*k</code> compare panni classic binary search.</li><li>k*k == num → true. Chinnadha irundha lo = mid + 1, periyadha hi = mid - 1. long use pannunga.</li><li><b>Dry run</b> 14: mid=7 (49) hi→6, mid=3 (9) lo→4, mid=5 (25) hi→4, mid=4 (16) hi→3 → false.</li></ol>",
    code: `boolean isPerfectSquare(int num) {
    long lo = 1, hi = num;
    while (lo <= hi) {
        long mid = lo + (hi - lo) / 2;
        long sq = mid * mid;
        if (sq == num) return true;
        if (sq < num) lo = mid + 1;
        else hi = mid - 1;
    }
    return false;
}`,
    time: "O(log num)", space: "O(1)",
  },
  {
    no: 7, title: "Find Smallest Letter Greater Than Target", source: "LeetCode 744", difficulty: "Easy", pattern: "upper bound (first > x) with wrap", scenario: "Strictly greater + wrap around", companies: "LinkedIn",
    question: "<p>Sorted <code>char[] letters</code> (duplicates irukkalaam) and <code>target</code>. Target-a vida <b>strictly periya</b> smallest letter return pannanum. Illana (ellam &lt;= target) <code>letters[0]</code> return (wrap around).</p>",
    example: "Input: letters = ['c','f','j'], target = 'c'\nOutput: 'f'\nWhy: 'c' equal, strictly greater first 'f'",
    approach: "<ol><li>Idhu <b>upper bound</b>: first index where <code>letters[i] &gt; target</code>.</li><li><code>letters[mid] &lt;= target</code> na mid useless → lo = mid + 1. Illana hi = mid - 1.</li><li>Loop mudinja lo = upper bound. lo == n na wrap → index 0. Adhanala <code>letters[lo % n]</code>.</li><li><b>Dry run</b> [c,f,j], 'c': mid=1 'f' &gt; 'c' hi→0. mid=0 'c' &lt;= 'c' lo→1. Answer letters[1]='f'.</li></ol>",
    code: `char nextGreatestLetter(char[] letters, char target) {
    int n = letters.length, lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (letters[mid] <= target) lo = mid + 1;   // equal kooda venam, strictly greater venum
        else hi = mid - 1;
    }
    return letters[lo % n];   // lo == n na wrap aagi first letter
}`,
    time: "O(log n)", space: "O(1)",
  },
  {
    no: 8, title: "Floor and Ceil in a Sorted Array", source: "Classic (Striver A2Z)", difficulty: "Easy", pattern: "floor / ceil", scenario: "Largest <= x and smallest >= x", companies: "Amazon, Zoho",
    question: "<p>Sorted array <code>arr</code> and <code>x</code>. <b>Floor</b> = x-a vida chinna or equal-la largest element, <b>Ceil</b> = x-a vida periya or equal-la smallest element. Illana -1. <code>[floor, ceil]</code> return pannanum.</p>",
    example: "Input: arr = [3,4,4,7,8,10], x = 5\nOutput: [4,7]",
    approach: "<ol><li>Rendu binary search, ovvonnum candidate store panni continue pannum.</li><li><b>Floor:</b> <code>arr[mid] &lt;= x</code> na floor = arr[mid], innum periya floor right-la irukkalaam → lo = mid + 1. Illana hi = mid - 1.</li><li><b>Ceil:</b> <code>arr[mid] &gt;= x</code> na ceil = arr[mid], hi = mid - 1. Illana lo = mid + 1.</li><li><b>Dry run floor</b> x=5: mid=2 (4 &lt;= 5) floor=4, lo→3. mid=4 (8) hi→3. mid=3 (7) hi→2. Stop → 4.</li></ol>",
    code: `int[] floorCeil(int[] arr, int x) {
    int n = arr.length, floor = -1, ceil = -1;
    int lo = 0, hi = n - 1;
    while (lo <= hi) {                        // floor: last arr[i] <= x
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] <= x) { floor = arr[mid]; lo = mid + 1; }
        else hi = mid - 1;
    }
    lo = 0; hi = n - 1;
    while (lo <= hi) {                        // ceil: first arr[i] >= x
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] >= x) { ceil = arr[mid]; hi = mid - 1; }
        else lo = mid + 1;
    }
    return new int[]{floor, ceil};
}`,
    time: "O(log n)", space: "O(1)",
  },
  {
    no: 9, title: "Arranging Coins", source: "LeetCode 441", difficulty: "Easy", pattern: "on answer: last true", scenario: "Formula + binary search on answer", companies: "Bloomberg",
    question: "<p><code>n</code> coins vachu staircase katturom: row k-la exactly k coins. Fully complete aana rows count return pannanum.</p>",
    example: "Input: n = 8\nOutput: 3\nWhy: 1 + 2 + 3 = 6 <= 8, 1+2+3+4 = 10 > 8",
    approach: "<ol><li>k rows-ku venum coins = k(k+1)/2. Idhu k kooda increase aagum → monotonic.</li><li>Largest k where <code>k(k+1)/2 &lt;= n</code> thedrom (last true). long use pannunga, illana overflow.</li><li><b>Dry run</b> n=8: lo=1,hi=8 → mid=4 (10 &gt; 8) hi→3. mid=2 (3) ans=2, lo→3. mid=3 (6) ans=3, lo→4. Stop → 3.</li></ol>",
    code: `int arrangeCoins(int n) {
    long lo = 1, hi = n, ans = 0;
    while (lo <= hi) {
        long mid = lo + (hi - lo) / 2;
        if (mid * (mid + 1) / 2 <= n) { ans = mid; lo = mid + 1; }  // mid rows possible
        else hi = mid - 1;
    }
    return (int) ans;
}`,
    time: "O(log n)", space: "O(1)",
  },
  {
    no: 10, title: "Kth Missing Positive Number", source: "LeetCode 1539", difficulty: "Easy", pattern: "binary search on index with derived value", scenario: "Missing count = arr[i] - (i + 1)", companies: "Facebook, Amazon",
    question: "<p>Strictly increasing positive integers array <code>arr</code> and <code>k</code>. Array-la illadha k-th positive integer return pannanum.</p>",
    example: "Input: arr = [2,3,4,7,11], k = 5\nOutput: 9\nWhy: missing = 1,5,6,8,9,... 5th = 9",
    approach: "<ol><li>Brute: 1-la irundhu count panni missing-a enni k varaikkum, O(n + k).</li><li>Key trick: index i varaikkum missing count = <code>arr[i] - (i + 1)</code>. Idhu non-decreasing → binary search pannalaam.</li><li>Missing &lt; k aana first index-a illa, adhaavadhu last index with missing &lt; k thedrom. Loop mudinjaa <code>lo</code> = andha count &lt; k aana elements count. Answer = <code>lo + k</code>.</li><li><b>Dry run</b>: missing = [1,1,1,3,6]. k=5: mid=2 (1 &lt; 5) lo→3. mid=3 (3 &lt; 5) lo→4. mid=4 (6 &gt;= 5) hi→3. lo=4 → 4 + 5 = 9.</li><li>Why lo + k: first lo elements array-la irukku, adhanala k-th missing number k-ai vida lo thalli varum.</li></ol>",
    code: `int findKthPositive(int[] arr, int k) {
    int lo = 0, hi = arr.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        int missing = arr[mid] - (mid + 1);   // mid varaikkum evlo missing
        if (missing < k) lo = mid + 1;
        else hi = mid - 1;
    }
    return lo + k;
}`,
    time: "O(log n)", space: "O(1)",
  },
]);
