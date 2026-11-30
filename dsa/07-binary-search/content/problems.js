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
    no: 3, title: "First Bad Version", source: "LeetCode 278", difficulty: "Easy", pattern: "first true in monotonic predicate", scenario: "FFFF...TTTT boundary kandupidi", companies: "Facebook, Microsoft",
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
    no: 5, title: "Sqrt(x)", source: "LeetCode 69", difficulty: "Easy", pattern: "on answer: last true", scenario: "Answer range-la binary search (math)", companies: "Amazon, Microsoft, Bloomberg",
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
  {
    no: 11, title: "Find First and Last Position of Element in Sorted Array", source: "LeetCode 34", difficulty: "Medium", pattern: "first / last occurrence", scenario: "Duplicates irukkum podhu boundary", mustDo: true, companies: "Google, Facebook, Amazon, LinkedIn",
    question: "<p>Non-decreasing sorted array <code>nums</code> (duplicates irukkum) and <code>target</code>. Target-oda first and last index-a <code>[first, last]</code>-a return pannanum. Illana <code>[-1, -1]</code>. O(log n) venum.</p>",
    example: "Input: nums = [5,7,7,8,8,10], target = 8\nOutput: [3,4]",
    approach: "<ol><li><b>Brute:</b> linear scan O(n). Or oru binary search panni match kidaichadhum left/right expand pannalaam, aana ellam 8 aa irundha O(n) aagidum.</li><li><b>Optimal:</b> rendu binary search. Match aanaalum stop pannama: first-ku <code>ans = mid; hi = mid - 1</code> (innum left-la irukkaa?), last-ku <code>ans = mid; lo = mid + 1</code>.</li><li><b>Dry run first</b> t=8: lo=0,hi=5 → mid=2 (7 &lt; 8) lo→3. mid=4 (8) ans=4, hi→3. mid=3 (8) ans=3, hi→2. Stop → 3.</li><li><b>Dry run last</b>: mid=2 lo→3. mid=4 (8) ans=4, lo→5. mid=5 (10) hi→4. Stop → 4.</li><li>Count of occurrences venum na <code>last - first + 1</code>.</li></ol>",
    code: `int[] searchRange(int[] nums, int target) {
    return new int[]{bound(nums, target, true), bound(nums, target, false)};
}
int bound(int[] nums, int target, boolean first) {
    int lo = 0, hi = nums.length - 1, ans = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) {
            ans = mid;                          // candidate save pannu
            if (first) hi = mid - 1; else lo = mid + 1;   // innum thallu
        } else if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return ans;
}`,
    time: "O(log n)", space: "O(1)",
    followUp: "Count occurrences of x in sorted array (GFG favourite) = last - first + 1. lowerBound(x) and lowerBound(x+1) vachum pannalaam.",
  },
  {
    no: 12, title: "Search in Rotated Sorted Array", source: "LeetCode 33", difficulty: "Medium", pattern: "rotated: find sorted half", scenario: "Sorted array rotate aagirukku, distinct", mustDo: true, companies: "Amazon, Microsoft, Facebook, Flipkart",
    question: "<p>Distinct values sorted array oru unknown pivot-la rotate aagirukku (e.g. <code>[0,1,2,4,5,6,7]</code> → <code>[4,5,6,7,0,1,2]</code>). Target index return pannanum, illana -1. O(log n).</p>",
    example: "Input: nums = [4,5,6,7,0,1,2], target = 0\nOutput: 4",
    approach: "<ol><li>Brute: linear O(n). Pivot kandupidichu rendu binary search-um panna mudiyum, aana one-pass cleaner.</li><li><b>Key observation:</b> edhu mid-a irundhaalum, [lo..mid] or [mid..hi] - idhula oru paadhi kandippa sorted-a irukkum.</li><li><code>nums[lo] &lt;= nums[mid]</code> na left sorted. Target <code>nums[lo] &lt;= target &lt; nums[mid]</code> range-la irundha hi = mid - 1, illana lo = mid + 1.</li><li>Illana right sorted. <code>nums[mid] &lt; target &lt;= nums[hi]</code> na lo = mid + 1, illana hi = mid - 1.</li><li><b>Dry run</b> t=0: lo=0,hi=6, mid=3 (7). Left [4..7] sorted, 0 andha range-la illa → lo 0→4. mid=5 (1). nums[4]=0 &lt;= 1 left sorted, 0 in [0,1) → hi 6→4. mid=4 (0) == target → 4.</li></ol>",
    code: `int search(int[] nums, int target) {
    int lo = 0, hi = nums.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        if (nums[lo] <= nums[mid]) {                       // left paadhi sorted
            if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else {                                           // right paadhi sorted
            if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return -1;
}`,
    time: "O(log n)", space: "O(1)",
    followUp: "<code>&lt;=</code> in <code>nums[lo] &lt;= nums[mid]</code> yen? lo == mid aagura 2-element case-ku. Duplicates irundha → next problem (LeetCode 81).",
  },
  {
    no: 13, title: "Search in Rotated Sorted Array II", source: "LeetCode 81", difficulty: "Medium", pattern: "rotated with duplicates", scenario: "Duplicates irundha sorted half theriyaadhu", companies: "Amazon, Microsoft",
    question: "<p>LeetCode 33 maadhiri dhaan, aana array-la <b>duplicates</b> irukkalaam. Target irukka illaiyaa nu boolean return pannanum.</p>",
    example: "Input: nums = [2,5,6,0,0,1,2], target = 0\nOutput: true",
    approach: "<ol><li>Problem: <code>nums[lo] == nums[mid] == nums[hi]</code> (e.g. [1,0,1,1,1]) aana endha paadhi sorted nu solla mudiyaadhu.</li><li>Fix: andha case-la <code>lo++</code>, <code>hi--</code> panni shrink pannrom. nums[lo], nums[hi] target illa nu already theriyum (mid kooda equal, mid != target).</li><li>Matha case ellam LeetCode 33 logic dhaan.</li><li><b>Worst case</b> [1,1,1,1,...,1,2,1] maadhiri irundha O(n) aagum. Interview-la idha kandippa sollunga.</li></ol>",
    code: `boolean search(int[] nums, int target) {
    int lo = 0, hi = nums.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return true;
        if (nums[lo] == nums[mid] && nums[mid] == nums[hi]) { lo++; hi--; continue; }  // decide panna mudiyaadhu, shrink
        if (nums[lo] <= nums[mid]) {
            if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else {
            if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return false;
}`,
    time: "O(log n) average, O(n) worst", space: "O(1)",
  },
  {
    no: 14, title: "Find Minimum in Rotated Sorted Array", source: "LeetCode 153", difficulty: "Medium", pattern: "rotated: compare with hi", scenario: "Rotation point / pivot kandupidi", mustDo: true, companies: "Amazon, Microsoft, Facebook",
    question: "<p>Distinct sorted array 1 to n times rotate aagirukku. Minimum element return pannanum, O(log n)-la.</p>",
    example: "Input: nums = [3,4,5,1,2]\nOutput: 1",
    approach: "<ol><li>Minimum = rotation point. Adhuku left-la ellam periya, right-la ellam chinna 'second sorted part'.</li><li><code>nums[mid] &gt; nums[hi]</code> na mid first (periya) part-la irukku → min right-la: <code>lo = mid + 1</code>.</li><li>Illana mid second part-la, mid dhaan min-a irukkalaam → <code>hi = mid</code> (drop pannakoodadhu).</li><li><code>lo &lt; hi</code> loop, end-la <code>nums[lo]</code>.</li><li><b>Dry run</b> [3,4,5,1,2]: lo=0,hi=4, mid=2 (5 &gt; 2) lo→3. mid=3 (1 &lt;= 2) hi→3. lo==hi → nums[3]=1.</li><li>Yen hi kooda compare, lo kooda illa? Rotate aagaadha array [1,2,3]-la lo compare confuse aagum; hi compare eppovume correct.</li></ol>",
    code: `int findMin(int[] nums) {
    int lo = 0, hi = nums.length - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] > nums[hi]) lo = mid + 1;   // min right side-la
        else hi = mid;                            // mid-um candidate
    }
    return nums[lo];
}`,
    time: "O(log n)", space: "O(1)",
    followUp: "Array evlo times rotate aagirukku? = min-oda index (lo). Duplicates irundha → LeetCode 154 (Hard section).",
  },
  {
    no: 15, title: "Find Peak Element", source: "LeetCode 162", difficulty: "Medium", pattern: "peak: compare mid with mid+1", scenario: "Unsorted array-la kooda binary search", mustDo: true, companies: "Google, Facebook, Microsoft, Uber",
    question: "<p>Array <code>nums</code>, adjacent elements equal illa. Peak = neighbours rendaiyum vida strictly periya element. <code>nums[-1] = nums[n] = -∞</code>. Edhaavadhu oru peak index return pannanum, O(log n)-la.</p>",
    example: "Input: nums = [1,2,1,3,5,6,4]\nOutput: 5 (or 1)\nWhy: nums[5]=6 > 5 and > 4",
    approach: "<ol><li>Brute: linear scan, first i where nums[i] &gt; nums[i+1] → O(n).</li><li><b>Mountain climbing analogy:</b> neenga nikkura idathula right side mela pogudhu na, right-la kandippa oru peak irukkum (edges -∞ adhanala ultimately keezha irangiyae aaganum).</li><li><code>nums[mid] &lt; nums[mid+1]</code> → lo = mid + 1. Illana mid itself peak-a irukkalaam → hi = mid.</li><li><b>Dry run</b> [1,2,1,3,5,6,4]: lo=0,hi=6, mid=3 (3 &lt; 5) lo→4. mid=5 (6 &gt; 4) hi→5. mid=4 (5 &lt; 6) lo→5. lo==hi → 5.</li><li>Array sorted illa, aana 'edha paadhi-la answer guaranteed' nu sollamudiyudhu: adhu dhaan binary search-ku venum.</li></ol>",
    code: `int findPeakElement(int[] nums) {
    int lo = 0, hi = nums.length - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] < nums[mid + 1]) lo = mid + 1;   // uphill, peak right-la
        else hi = mid;                                 // downhill, peak mid or left
    }
    return lo;
}`,
    time: "O(log n)", space: "O(1)",
    followUp: "2D version: Find a Peak Element II (LeetCode 1901): column-la max row edu, rows-la binary search, O(m log n).",
  },
  {
    no: 16, title: "Peak Index in a Mountain Array", source: "LeetCode 852", difficulty: "Medium", pattern: "bitonic array", scenario: "Increase apram decrease (bitonic)", companies: "Google, Amazon",
    question: "<p>Mountain array: strictly increase aagi oru peak-la apram strictly decrease. Peak index return pannanum, O(log n).</p>",
    example: "Input: arr = [0,2,5,3,1]\nOutput: 2",
    approach: "<ol><li>Bitonic array = exactly one peak. LeetCode 162 template appadiye work aagum.</li><li><code>arr[mid] &lt; arr[mid+1]</code> na increasing slope-la irukkom → lo = mid + 1. Illana hi = mid.</li><li><b>Dry run</b> [0,2,5,3,1]: mid=2 (5 &gt; 3) hi→2. mid=1 (2 &lt; 5) lo→2. → 2.</li></ol>",
    code: `int peakIndexInMountainArray(int[] arr) {
    int lo = 0, hi = arr.length - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] < arr[mid + 1]) lo = mid + 1;   // innum mela pogudhu
        else hi = mid;
    }
    return lo;
}`,
    time: "O(log n)", space: "O(1)",
    followUp: "Bitonic array-la oru target thedanum na: peak kandupidi, apram ascending left-la, descending right-la rendu binary search (LeetCode 1095, Hard section).",
  },
  {
    no: 17, title: "Search a 2D Matrix", source: "LeetCode 74", difficulty: "Medium", pattern: "2D as flattened 1D", scenario: "Fully sorted matrix (row by row)", mustDo: true, companies: "Amazon, Microsoft, Bloomberg",
    question: "<p>m x n matrix: ovvoru row-um sorted, ovvoru row-oda first element previous row-oda last element-a vida periyadhu. Target irukkaa nu return pannanum. O(log(m*n)).</p>",
    example: "Input: matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3\nOutput: true",
    approach: "<ol><li>Brute O(m*n). Row-wise binary search O(m log n).</li><li>Matrix-a row by row padichaa adhu oru single sorted array of size m*n maadhiri dhaan. Index <code>k</code> → <code>row = k / n</code>, <code>col = k % n</code>.</li><li><code>lo = 0, hi = m*n - 1</code>, classic binary search.</li><li><b>Dry run</b> t=3: lo=0,hi=11, mid=5 → (1,1)=11 &gt; 3 hi→4. mid=2 → (0,2)=5 &gt; 3 hi→1. mid=0 → 1 &lt; 3 lo→1. mid=1 → (0,1)=3 → true.</li></ol>",
    code: `boolean searchMatrix(int[][] matrix, int target) {
    int m = matrix.length, n = matrix[0].length;
    int lo = 0, hi = m * n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        int val = matrix[mid / n][mid % n];   // 1D index -> (row, col)
        if (val == target) return true;
        if (val < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return false;
}`,
    time: "O(log(m·n))", space: "O(1)",
  },
  {
    no: 18, title: "Search a 2D Matrix II", source: "LeetCode 240", difficulty: "Medium", pattern: "staircase search (top-right corner)", scenario: "Rows and columns separately sorted", companies: "Amazon, Microsoft, Google, Apple",
    question: "<p>m x n matrix: ovvoru row-um left→right sorted, ovvoru column-um top→bottom sorted (aana row end &lt; next row start nu guarantee illa). Target irukkaa?</p>",
    example: "Input: matrix = [[1,4,7,11],[2,5,8,12],[3,6,9,16],[10,13,14,17]], target = 5\nOutput: true",
    approach: "<ol><li>Flatten trick inga work aagaadhu. Ovvoru row-laym binary search → O(m log n), okay but better irukku.</li><li><b>Top-right corner</b>-la start pannunga: adhu row-la max, column-la min. Idhu oru BST root maadhiri.</li><li><code>val &gt; target</code> → andha column fulla periyadhu, <code>col--</code>. <code>val &lt; target</code> → andha row fulla chinnadhu, <code>row++</code>.</li><li><b>Dry run</b> t=5: (0,3)=11 &gt; 5 col→2. 7 &gt; 5 col→1. 4 &lt; 5 row→1. (1,1)=5 → true.</li><li>Ovvoru step-um oru row or column eliminate → O(m + n).</li></ol>",
    code: `boolean searchMatrix(int[][] matrix, int target) {
    int row = 0, col = matrix[0].length - 1;       // top-right corner
    while (row < matrix.length && col >= 0) {
        int val = matrix[row][col];
        if (val == target) return true;
        if (val > target) col--;    // column fulla periyadhu
        else row++;                 // row fulla chinnadhu
    }
    return false;
}`,
    time: "O(m + n)", space: "O(1)",
    followUp: "Interviewer kekalaam: idhu binary search illaye? Elimination idea same dhaan (search space-a cut pannrom), O(m log n) version-um sollunga.",
  },
  {
    no: 19, title: "Single Element in a Sorted Array", source: "LeetCode 540", difficulty: "Medium", pattern: "index parity", scenario: "Pair pattern break aagura idam", mustDo: true, companies: "Google, Amazon, Microsoft",
    question: "<p>Sorted array-la ovvoru element-um exactly rendu dhadava varum, oru element mattum once. Adha O(log n) time, O(1) space-la kandupidikkanum.</p>",
    example: "Input: nums = [1,1,2,3,3,4,4,8,8]\nOutput: 2",
    approach: "<ol><li>Brute: XOR of all → O(n). Or pairs-a step 2-la check.</li><li><b>Observation:</b> single element-ku munnaadi pairs (even, odd) index-la start aagum: nums[0]=nums[1], nums[2]=nums[3]... Single-ku apram pairs (odd, even)-la shift aagidum.</li><li>mid-a even aakkunga (odd-na mid--). <code>nums[mid] == nums[mid+1]</code> na pattern innum correct → single right-la, <code>lo = mid + 2</code>. Illana single mid or left → <code>hi = mid</code>.</li><li><b>Dry run</b> [1,1,2,3,3,4,4,8,8]: lo=0,hi=8, mid=4 (even), nums[4]=3 != nums[5]=4 → hi→4. mid=2, nums[2]=2 != 3 → hi→2. mid=1→0, nums[0]==nums[1] → lo→2. lo==hi → nums[2]=2.</li></ol>",
    code: `int singleNonDuplicate(int[] nums) {
    int lo = 0, hi = nums.length - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (mid % 2 == 1) mid--;                     // mid-a even index aakku
        if (nums[mid] == nums[mid + 1]) lo = mid + 2; // pair correct, single right-la
        else hi = mid;                               // pattern break, single mid or left
    }
    return nums[lo];
}`,
    time: "O(log n)", space: "O(1)",
  },
  {
    no: 20, title: "Koko Eating Bananas", source: "LeetCode 875", difficulty: "Medium", pattern: "on answer: minimum feasible", scenario: "Smallest speed / rate", mustDo: true, companies: "Google, Amazon, Airbnb, Flipkart",
    question: "<p><code>piles[i]</code> bananas, <code>h</code> hours. Koko oru hour-la oru pile-la irundhu max <code>k</code> bananas saapidum (pile k-ai vida chinnadha irundha andha hour waste). h hours-kulla ellam mudikka venum aana minimum integer speed <code>k</code> return pannanum.</p>",
    example: "Input: piles = [3,6,7,11], h = 8\nOutput: 4\nWhy: k=4 → 1+2+2+3 = 8 hours. k=3 → 1+2+3+4 = 10 > 8",
    approach: "<ol><li><b>Brute:</b> k = 1, 2, 3, ... max(piles) varaikkum try, ovvonnukum O(n) hours count → O(n · max).</li><li><b>Monotonic:</b> speed k work aana, k+1, k+2... ellam work aagum. F F F T T T → first T thedanum.</li><li>Answer range: <code>lo = 1</code> (minimum possible speed), <code>hi = max(piles)</code> (idhukku mela speed vechaalum hours kammi aagaadhu).</li><li><code>hours(k) = sum of ceil(p / k)</code> = <code>(p - 1) / k + 1</code> (<code>p + k - 1</code> int overflow aagalaam). long-la sum pannunga (overflow).</li><li><b>Dry run</b>: lo=1,hi=11 → mid=6: 1+1+2+2=6 &lt;= 8 → hi→6. mid=3: 1+2+3+4=10 &gt; 8 → lo→4. mid=5: 1+2+2+3=8 ok → hi→5. mid=4: 8 ok → hi→4. lo==hi → 4.</li></ol>",
    code: `int minEatingSpeed(int[] piles, int h) {
    int lo = 1, hi = 0;
    for (int p : piles) hi = Math.max(hi, p);
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (canFinish(piles, h, mid)) hi = mid;   // mid speed podhum, innum kammi try
        else lo = mid + 1;                        // podaadhu, speed ethu
    }
    return lo;
}
boolean canFinish(int[] piles, int h, int k) {
    long hours = 0;
    for (int p : piles) hours += (p - 1) / k + 1;   // ceil(p / k), overflow illama
    return hours <= h;
}`,
    time: "O(n log max)", space: "O(1)",
    followUp: "Template: 'minimum X such that possible(X)'. Idhe structure Ship Packages, Bouquets, Smallest Divisor ellathukkum.",
  },
  {
    no: 21, title: "Capacity To Ship Packages Within D Days", source: "LeetCode 1011", difficulty: "Medium", pattern: "on answer: minimum capacity (greedy check)", scenario: "Order maathaama contiguous groups", mustDo: true, companies: "Amazon, Google, Flipkart",
    question: "<p>Conveyor belt-la <code>weights[i]</code> packages, given order-la dhaan ship pannanum. Ship daily oru capacity varaikkum load pannum. <code>days</code> naal-kulla ellam ship panna venum aana <b>minimum capacity</b> return pannanum.</p>",
    example: "Input: weights = [1,2,3,4,5,6,7,8,9,10], days = 5\nOutput: 15\nWhy: [1..5] [6,7] [8] [9] [10] → max load 15",
    approach: "<ol><li><b>Range:</b> <code>lo = max(weights)</code> (illana heaviest package ae load aagaadhu), <code>hi = sum(weights)</code> (oru naal-la ellam).</li><li><b>Check(cap):</b> greedy-a load pannunga; current load + w &gt; cap aana next day start (days++, load = 0). Needed days &lt;= D na feasible.</li><li>Capacity ethuna days kammi aagum → monotonic → minimum feasible cap thedrom (first true).</li><li><b>Dry run</b>: lo=10, hi=55. mid=32 → 2 days ok hi→32. mid=21 → 3 days hi→21. mid=15 → 5 days ok hi→15. mid=12 → 6 days &gt; 5 lo→13. mid=14 → 6 days lo→15. lo==hi=15.</li><li>Truck loading analogy: lorry capacity chinnadha irundha trips adhigam.</li></ol>",
    code: `int shipWithinDays(int[] weights, int days) {
    int lo = 0, hi = 0;
    for (int w : weights) { lo = Math.max(lo, w); hi += w; }
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (daysNeeded(weights, mid) <= days) hi = mid;   // mid capacity podhum
        else lo = mid + 1;
    }
    return lo;
}
int daysNeeded(int[] weights, int cap) {
    int d = 1, load = 0;
    for (int w : weights) {
        if (load + w > cap) { d++; load = 0; }   // inniku full, naalaiku start
        load += w;
    }
    return d;
}`,
    time: "O(n log(sum))", space: "O(1)",
  },
  {
    no: 22, title: "Minimum Number of Days to Make m Bouquets", source: "LeetCode 1482", difficulty: "Medium", pattern: "on answer: minimum day (adjacent groups)", scenario: "Impossible case + contiguous count", companies: "Google, Amazon",
    question: "<p><code>bloomDay[i]</code> = i-th flower bloom aagura naal. Oru bouquet-ku <b>adjacent</b> <code>k</code> flowers venum. <code>m</code> bouquets panna minimum days return pannanum; mudiyaadhu na -1.</p>",
    example: "Input: bloomDay = [1,10,3,10,2], m = 3, k = 1\nOutput: 3\nWhy: day 3-la flowers 0, 2, 4 bloom → 3 bouquets",
    approach: "<ol><li><b>Impossible check first:</b> <code>(long) m * k &gt; n</code> na flowers-ae podhaadhu → -1. (long yen? m*k int overflow aagalaam.)</li><li><b>Range:</b> lo = min(bloomDay), hi = max(bloomDay).</li><li><b>Check(day):</b> left to right, bloomDay[i] &lt;= day na streak++, streak == k aana bouquets++, streak = 0. Bloom aagaadha flower vandha streak = 0.</li><li>Day ethuna bouquets kooda / same → monotonic. First feasible day.</li><li><b>Dry run</b>: lo=1,hi=10. mid=5 → flowers 0,2,4 → 3 ok hi→5. mid=3 → 3 ok hi→3. mid=2 → flowers 0,4 → 2 lo→3. Answer 3.</li></ol>",
    code: `int minDays(int[] bloomDay, int m, int k) {
    int n = bloomDay.length;
    if ((long) m * k > n) return -1;            // flowers podhaadhu
    int lo = Integer.MAX_VALUE, hi = 0;
    for (int d : bloomDay) { lo = Math.min(lo, d); hi = Math.max(hi, d); }
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (bouquets(bloomDay, k, mid) >= m) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
int bouquets(int[] bloomDay, int k, int day) {
    int count = 0, streak = 0;
    for (int d : bloomDay) {
        if (d <= day) { streak++; if (streak == k) { count++; streak = 0; } }
        else streak = 0;                         // adjacent chain break
    }
    return count;
}`,
    time: "O(n log(max - min))", space: "O(1)",
  },
  {
    no: 23, title: "Find the Smallest Divisor Given a Threshold", source: "LeetCode 1283", difficulty: "Medium", pattern: "on answer: minimum divisor", scenario: "Ceil division sum <= threshold", companies: "Google, Salesforce",
    question: "<p>Array <code>nums</code> and <code>threshold</code>. Oru positive divisor choose panni ovvoru element-aiyum divide panni <b>ceil</b> edukkanum; andha sum &lt;= threshold aaganum. Smallest such divisor return pannanum.</p>",
    example: "Input: nums = [1,2,5,9], threshold = 6\nOutput: 5\nWhy: d=5 → 1+1+1+2 = 5 <= 6; d=4 → 1+1+2+3 = 7 > 6",
    approach: "<ol><li>Koko problem-oda twin. Divisor ethuna sum kurayum → monotonic.</li><li>Range <code>lo = 1</code>, <code>hi = max(nums)</code> (andha divisor-la sum = n, threshold &gt;= n guaranteed).</li><li>First divisor where sum &lt;= threshold.</li><li><b>Dry run</b>: lo=1,hi=9. mid=5 → 5 ok hi→5. mid=3 → 1+1+2+3=7 lo→4. mid=4 → 7 lo→5. → 5.</li></ol>",
    code: `int smallestDivisor(int[] nums, int threshold) {
    int lo = 1, hi = 0;
    for (int x : nums) hi = Math.max(hi, x);
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        long sum = 0;
        for (int x : nums) sum += (x - 1) / mid + 1;   // ceil(x / mid)
        if (sum <= threshold) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}`,
    time: "O(n log max)", space: "O(1)",
  },
  {
    no: 24, title: "Magnetic Force Between Two Balls (Aggressive Cows)", source: "LeetCode 1552", difficulty: "Medium", pattern: "on answer: maximize the minimum", scenario: "Max of min distance (upper mid)", mustDo: true, companies: "Amazon, Google, Flipkart",
    question: "<p><code>position</code> array-la baskets irukku. <code>m</code> balls-a vaikkanum, ethavadhu rendu balls nadula irukkura <b>minimum distance-a maximize</b> pannanum. Andha max value return. (GFG/Striver-la 'Aggressive Cows' nu same problem.)</p>",
    example: "Input: position = [1,2,3,4,7], m = 3\nOutput: 3\nWhy: balls at 1, 4, 7 → gaps 3 and 3",
    approach: "<ol><li>Sort positions first.</li><li><b>Check(d):</b> first ball position[0]-la vai. Last ball-la irundhu &gt;= d distance-la irukkura next basket-la adutha ball (greedy). m balls vechaa mudinjaa feasible.</li><li>d feasible na chinna d-um feasible → T T T F F → <b>last true</b> thedrom.</li><li>Range <code>lo = 1</code>, <code>hi = pos[n-1] - pos[0]</code>.</li><li><b>Upper mid trick:</b> <code>lo = mid</code> pannrom, adhanala <code>mid = lo + (hi - lo + 1) / 2</code>. Illana lo=2, hi=3 kitta mid=2 → lo=2 → infinite loop!</li><li><b>Dry run</b>: lo=1,hi=6. mid=4 → 1,7 → 2 balls ✗ hi→3. mid=2 → 1,3,7 ✓ lo→2. mid=3 → 1,4,7 ✓ lo→3. → 3.</li></ol>",
    code: `int maxDistance(int[] position, int m) {
    Arrays.sort(position);
    int n = position.length;
    int lo = 1, hi = position[n - 1] - position[0];
    while (lo < hi) {
        int mid = lo + (hi - lo + 1) / 2;       // upper mid, lo = mid-ku infinite loop avoid
        if (canPlace(position, m, mid)) lo = mid;   // mid gap possible, innum periya try
        else hi = mid - 1;
    }
    return lo;
}
boolean canPlace(int[] pos, int m, int gap) {
    int count = 1, last = pos[0];
    for (int i = 1; i < pos.length; i++) {
        if (pos[i] - last >= gap) { count++; last = pos[i]; }   // greedy-a vai
        if (count >= m) return true;
    }
    return count >= m;
}`,
    time: "O(n log n + n log(range))", space: "O(1) (sort apart)",
    followUp: "'Maximum minimum' kekkuraanga na last-true template + upper mid. 'Minimum maximum' na first-true template.",
  },
  {
    no: 25, title: "Time Based Key-Value Store", source: "LeetCode 981", difficulty: "Medium", pattern: "floor search on timestamps", scenario: "Design + binary search (last <= t)", mustDo: true, companies: "Google, Amazon, Netflix, Atlassian",
    question: "<p><code>TimeMap</code> design pannanum: <code>set(key, value, timestamp)</code> store pannum; <code>get(key, timestamp)</code> andha key-ku <code>timestamp_prev &lt;= timestamp</code> aana latest value return pannanum, illana <code>\"\"</code>. set calls-la timestamps strictly increasing.</p>",
    example: "set(\"foo\",\"bar\",1); get(\"foo\",1) → \"bar\"; get(\"foo\",3) → \"bar\"\nset(\"foo\",\"bar2\",4); get(\"foo\",4) → \"bar2\"; get(\"foo\",5) → \"bar2\"",
    approach: "<ol><li><code>HashMap&lt;String, List&lt;Pair&gt;&gt;</code>. Timestamps increasing-a varudhu, so list already sorted, append mattum podhum: set O(1).</li><li>get: list-la <b>floor</b> thedrom: last entry with <code>time &lt;= timestamp</code>. Match aana <code>ans = mid; lo = mid + 1</code>.</li><li><b>Dry run</b> list = [(1,bar),(4,bar2)], get 3: mid=0 (1 &lt;= 3) ans=bar, lo→1. mid=1 (4 &gt; 3) hi→0. → bar.</li><li>Alternative: <code>TreeMap.floorEntry(t)</code>, aana interviewer manual binary search ezhudha solluvaanga.</li></ol>",
    code: `static class TimeMap {
    private final Map<String, List<Object[]>> map = new HashMap<>();

    public void set(String key, String value, int timestamp) {
        map.computeIfAbsent(key, x -> new ArrayList<>()).add(new Object[]{timestamp, value});
    }

    public String get(String key, int timestamp) {
        List<Object[]> list = map.get(key);
        if (list == null) return "";
        int lo = 0, hi = list.size() - 1;
        String ans = "";
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if ((int) list.get(mid)[0] <= timestamp) { ans = (String) list.get(mid)[1]; lo = mid + 1; }  // floor candidate
            else hi = mid - 1;
        }
        return ans;
    }
}`,
    time: "set O(1), get O(log n)", space: "O(total sets)",
  },
  {
    no: 26, title: "Find K Closest Elements", source: "LeetCode 658", difficulty: "Medium", pattern: "binary search on window start", scenario: "Window of size k position thedu", companies: "Facebook, Amazon, Google, Uber",
    question: "<p>Sorted array <code>arr</code>, <code>k</code>, <code>x</code>. x-ku closest k elements-a sorted order-la return pannanum. Tie aana chinna element prefer.</p>",
    example: "Input: arr = [1,2,3,4,5], k = 4, x = 3\nOutput: [1,2,3,4]",
    approach: "<ol><li>Brute: distance vachu sort, O(n log n). Or lower bound kandupidichu two pointers expand, O(log n + k).</li><li><b>Smart:</b> answer oru contiguous window <code>[i, i+k-1]</code>. Start <code>i</code> range <code>0..n-k</code>-la binary search.</li><li>Window [mid, mid+k] compare: <code>x - arr[mid] &gt; arr[mid+k] - x</code> na left end romba dhooram → window right-ku move, <code>lo = mid + 1</code>. Illana <code>hi = mid</code>.</li><li><b>Dry run</b>: lo=0,hi=1. mid=0: 3-1=2 vs 5-3=2, 2 &gt; 2 illa → hi→0. Window [1,2,3,4].</li><li>Abs use pannaadhinga: x window-ku veliya irundha sign mukkiyam.</li></ol>",
    code: `List<Integer> findClosestElements(int[] arr, int k, int x) {
    int lo = 0, hi = arr.length - k;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (x - arr[mid] > arr[mid + k] - x) lo = mid + 1;   // left end dhooram, right-ku slide
        else hi = mid;
    }
    List<Integer> res = new ArrayList<>();
    for (int i = lo; i < lo + k; i++) res.add(arr[i]);
    return res;
}`,
    time: "O(log(n - k) + k)", space: "O(1) extra",
  },
  {
    no: 27, title: "Successful Pairs of Spells and Potions", source: "LeetCode 2300", difficulty: "Medium", pattern: "sort + lower bound per query", scenario: "Many queries on a sorted array", companies: "Amazon, Google",
    question: "<p><code>spells</code> (size n), <code>potions</code> (size m), <code>success</code>. spell * potion &gt;= success na successful pair. Ovvoru spell-kum evlo potions successful nu array return pannanum.</p>",
    example: "Input: spells = [5,1,3], potions = [1,2,3,4,5], success = 7\nOutput: [4,0,3]",
    approach: "<ol><li>Brute: ovvoru pair-um check, O(n·m) → TLE.</li><li>Potions-a sort pannunga. Oru spell s-ku, <code>s * p &gt;= success</code> aagura first potion index (lower bound) kandupidichaa, adhuku apram ellam success. Count = <code>m - idx</code>.</li><li>Product long-la (10^5 * 10^5 overflow).</li><li><b>Dry run</b> s=3: need p &gt;= 7/3 → first p with 3p &gt;= 7 is 3 (index 2) → 5 - 2 = 3.</li><li>Pattern: 'sort once, then many binary searches' - offline queries-ku common.</li></ol>",
    code: `int[] successfulPairs(int[] spells, int[] potions, long success) {
    Arrays.sort(potions);
    int m = potions.length;
    int[] res = new int[spells.length];
    for (int i = 0; i < spells.length; i++) {
        int lo = 0, hi = m;                         // hi = m: 'none' answer
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if ((long) spells[i] * potions[mid] >= success) hi = mid;
            else lo = mid + 1;
        }
        res[i] = m - lo;                            // lo-la irundhu ellam success
    }
    return res;
}`,
    time: "O((n + m) log m)", space: "O(1) extra (sort apart)",
  },
  {
    no: 28, title: "Find the Duplicate Number", source: "LeetCode 287", difficulty: "Medium", pattern: "binary search on value + counting", scenario: "Array sorted illa, aana value range sorted", companies: "Amazon, Microsoft, Google, Bloomberg",
    question: "<p><code>n + 1</code> integers, values 1..n range-la. Oru number repeat aagudhu (multiple times kooda). Array-a modify pannaama, O(1) extra space-la adha return pannanum.</p>",
    example: "Input: nums = [1,3,4,2,2]\nOutput: 2",
    approach: "<ol><li>HashSet → O(n) space (not allowed). Sort → modify (not allowed).</li><li><b>Pigeonhole + binary search on value:</b> <code>cnt(mid)</code> = how many nums &lt;= mid. Duplicate illana cnt(mid) == mid. cnt(mid) &gt; mid na duplicate [1..mid]-la → hi = mid. Illana lo = mid + 1.</li><li><b>Dry run</b>: lo=1,hi=4. mid=2: count(&lt;=2) = {1,2,2} = 3 &gt; 2 → hi→2. mid=1: count = 1, not &gt; 1 → lo→2. → 2.</li><li>O(n log n) time, O(1) space. Floyd cycle detection O(n) best, aana idhu binary-search-on-answer-oda nalla example.</li></ol>",
    code: `int findDuplicate(int[] nums) {
    int lo = 1, hi = nums.length - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        int cnt = 0;
        for (int x : nums) if (x <= mid) cnt++;
        if (cnt > mid) hi = mid;      // [1..mid]-la extra irukku
        else lo = mid + 1;
    }
    return lo;
}`,
    time: "O(n log n)", space: "O(1)",
    followUp: "O(n) time venum na Floyd's tortoise-hare (index → nums[index] linked list maadhiri).",
  },
  {
    no: 29, title: "Kth Smallest Element in a Sorted Matrix", source: "LeetCode 378", difficulty: "Medium", pattern: "binary search on value range in 2D", scenario: "Count <= mid using staircase", companies: "Google, Facebook, Amazon, Uber",
    question: "<p>n x n matrix, rows and columns rendum ascending sorted. k-th smallest element (sorted order-la, distinct illa) return pannanum.</p>",
    example: "Input: matrix = [[1,5,9],[10,11,13],[12,13,15]], k = 8\nOutput: 13\nWhy: sorted = 1,5,9,10,11,12,13,13,15 → 8th = 13",
    approach: "<ol><li>Brute: ellathayum list-la pottu sort O(n² log n). Min-heap k pops O(k log n).</li><li><b>Value binary search:</b> lo = matrix[0][0], hi = matrix[n-1][n-1]. <code>count(mid)</code> = elements &lt;= mid, bottom-left la irundhu staircase walk O(n).</li><li>count &gt;= k na answer &lt;= mid → hi = mid. Illana lo = mid + 1. lo == hi aana adhu matrix-la irukkura value dhaan (first value with count &gt;= k).</li><li><b>Dry run</b>: lo=1,hi=15. mid=8 → count 2 lo→9. mid=12 → count 6 lo→13. mid=14 → count 8 hi→14. mid=13 → 8 hi→13. → 13.</li></ol>",
    code: `int kthSmallest(int[][] matrix, int k) {
    int n = matrix.length;
    int lo = matrix[0][0], hi = matrix[n - 1][n - 1];
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (countLessEqual(matrix, mid) >= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
int countLessEqual(int[][] matrix, int target) {
    int n = matrix.length, row = n - 1, col = 0, count = 0;
    while (row >= 0 && col < n) {
        if (matrix[row][col] <= target) { count += row + 1; col++; }  // andha column-la row+1 elements
        else row--;
    }
    return count;
}`,
    time: "O(n log(max - min))", space: "O(1)",
    followUp: "Median in a row-wise sorted matrix (GFG) idhe trick: count of elements &lt;= mid ovvoru row-la upper bound vachu.",
  },
  {
    no: 30, title: "Find Minimum in Rotated Sorted Array II", source: "LeetCode 154", difficulty: "Hard", pattern: "rotated with duplicates", scenario: "Duplicates + rotation, worst case O(n)", companies: "Amazon, Google",
    question: "<p>LeetCode 153 maadhiri, aana array-la <b>duplicates</b> irukkalaam. Minimum element return pannanum.</p>",
    example: "Input: nums = [2,2,2,0,1]\nOutput: 0",
    approach: "<ol><li>153 logic: <code>nums[mid] &gt; nums[hi]</code> → lo = mid + 1; <code>nums[mid] &lt; nums[hi]</code> → hi = mid.</li><li>Pudhu case: <code>nums[mid] == nums[hi]</code> → min endha side nu theriyaadhu ([1,1,1,0,1] vs [1,0,1,1,1]). Aana nums[hi]-a drop pannalaam, adhe value mid-la irukku: <code>hi--</code>.</li><li><b>Dry run</b> [2,2,2,0,1]: mid=2 (2 &gt; 1) lo→3. mid=3 (0 &lt; 1) hi→3. → 0.</li><li>All-equal array-la ovvoru step-um hi-- mattum → O(n) worst. Idha interviewer kandippa kekuvaanga.</li></ol>",
    code: `int findMin(int[] nums) {
    int lo = 0, hi = nums.length - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] > nums[hi]) lo = mid + 1;
        else if (nums[mid] < nums[hi]) hi = mid;
        else hi--;                // equal: side theriyaadhu, duplicate hi-a drop pannu
    }
    return nums[lo];
}`,
    time: "O(log n) average, O(n) worst", space: "O(1)",
  },
  {
    no: 31, title: "Find in Mountain Array", source: "LeetCode 1095", difficulty: "Hard", pattern: "peak + two binary searches", scenario: "Bitonic array-la target thedu", companies: "Google, Bloomberg",
    question: "<p>Mountain array <code>MountainArray</code> interface vazhiya mattum access (<code>get(i)</code>, <code>length()</code>), max 100 get calls. Target-oda <b>minimum index</b> return pannanum, illana -1.</p>",
    example: "Input: array = [1,2,3,4,5,3,1], target = 3\nOutput: 2\nWhy: 3 index 2 and 5-la irukku, minimum 2",
    approach: "<ol><li>Step 1: peak kandupidi (LeetCode 852 template), ~log n calls.</li><li>Step 2: <code>[0..peak]</code> ascending-la classic binary search. Kidaichaa adhu dhaan minimum index, return.</li><li>Step 3: illana <code>[peak+1..n-1]</code> descending-la binary search (comparison reverse).</li><li>Total ~3 log n calls, 10^4 size-ku ~42 calls &lt; 100.</li><li><b>Dry run</b>: peak = 4 (value 5). Left [1,2,3,4,5]-la 3 at index 2 → return 2.</li></ol>",
    code: `interface MountainArray { int get(int index); int length(); }

int findInMountainArray(int target, MountainArray arr) {
    int n = arr.length(), lo = 0, hi = n - 1;
    while (lo < hi) {                                  // 1. peak
        int mid = lo + (hi - lo) / 2;
        if (arr.get(mid) < arr.get(mid + 1)) lo = mid + 1; else hi = mid;
    }
    int peak = lo;
    int idx = search(arr, target, 0, peak, true);      // 2. ascending side
    if (idx != -1) return idx;
    return search(arr, target, peak + 1, n - 1, false); // 3. descending side
}
int search(MountainArray arr, int target, int lo, int hi, boolean asc) {
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        int v = arr.get(mid);
        if (v == target) return mid;
        if ((v < target) == asc) lo = mid + 1;         // descending-la direction flip
        else hi = mid - 1;
    }
    return -1;
}`,
    time: "O(log n)", space: "O(1)",
  },
  {
    no: 32, title: "Median of Two Sorted Arrays", source: "LeetCode 4", difficulty: "Hard", pattern: "binary search on partition", scenario: "Rendu arrays-la cut position", mustDo: true, companies: "Google, Amazon, Microsoft, Apple, Goldman Sachs",
    question: "<p>Sorted arrays <code>a</code> (size m), <code>b</code> (size n). Combined median-a merge pannaama <code>O(log(min(m, n)))</code>-la return pannanum.</p>",
    example: "Input: a = [1,3], b = [2]\nOutput: 2.0\nInput: a = [1,2], b = [3,4]\nOutput: 2.5",
    approach: "<ol><li><b>Brute:</b> merge (two pointers) O(m + n), median edu. Interview-la idha first sollunga.</li><li><b>Idea:</b> combined array-a left half (size <code>half = (m+n+1)/2</code>) and right half-a cut pannanum. Chinna array <code>a</code>-la <code>i</code> elements left-ku edutha, <code>b</code>-la <code>j = half - i</code>.</li><li>Valid cut: <code>aL &lt;= bR</code> and <code>bL &lt;= aR</code> (aL = a[i-1], aR = a[i], same for b; boundary-la ±∞).</li><li><code>aL &gt; bR</code> → a-la romba edutthom → hi = i - 1. <code>bL &gt; aR</code> → konjam kammi → lo = i + 1.</li><li>Valid aana: odd total → <code>max(aL, bL)</code>; even → <code>(max(aL,bL) + min(aR,bR)) / 2.0</code>.</li><li><b>Dry run</b> a=[1,2], b=[3,4]: half=2. i=1, j=1: aL=1, aR=2, bL=3, bR=4 → bL &gt; aR → lo→2. i=2, j=0: aL=2, aR=+∞, bL=-∞, bR=3 → valid. Even → (max(2,-∞) + min(∞,3)) / 2 = 2.5.</li><li>Chinna array-la search yen? j negative aagaama irukka, and log(min) kidaikka.</li></ol>",
    code: `double findMedianSortedArrays(int[] a, int[] b) {
    if (a.length > b.length) return findMedianSortedArrays(b, a);   // a eppovum chinnadhu
    int m = a.length, n = b.length, half = (m + n + 1) / 2;
    int lo = 0, hi = m;
    while (lo <= hi) {
        int i = lo + (hi - lo) / 2, j = half - i;
        int aL = i == 0 ? Integer.MIN_VALUE : a[i - 1];
        int aR = i == m ? Integer.MAX_VALUE : a[i];
        int bL = j == 0 ? Integer.MIN_VALUE : b[j - 1];
        int bR = j == n ? Integer.MAX_VALUE : b[j];
        if (aL <= bR && bL <= aR) {                                 // correct cut
            if ((m + n) % 2 == 1) return Math.max(aL, bL);
            return ((long) Math.max(aL, bL) + Math.min(aR, bR)) / 2.0;
        } else if (aL > bR) hi = i - 1;    // a-la romba edutthom
        else lo = i + 1;                   // a-la innum edukkanum
    }
    return 0.0;
}`,
    time: "O(log min(m, n))", space: "O(1)",
    followUp: "K-th element of two sorted arrays (GFG): same partition idea, half = k vechu, i range [max(0, k-n), min(k, m)].",
  },
  {
    no: 33, title: "Split Array Largest Sum (Book Allocation / Painter's Partition)", source: "LeetCode 410", difficulty: "Hard", pattern: "on answer: minimize the maximum", scenario: "k contiguous parts, largest part minimum", mustDo: true, companies: "Google, Amazon, Facebook, Flipkart",
    question: "<p>Array <code>nums</code> (non-negative) and <code>k</code>. Array-a <code>k</code> non-empty contiguous subarrays-a split pannanum, andha subarray sums-la <b>largest sum-a minimize</b> pannanum. Andha minimum largest sum return. (Book Allocation: books = nums, students = k; Painter's Partition: boards, painters - same problem.)</p>",
    example: "Input: nums = [7,2,5,10,8], k = 2\nOutput: 18\nWhy: [7,2,5] [10,8] → max(14, 18) = 18",
    approach: "<ol><li><b>Brute:</b> ella split points-um try → exponential / DP O(k·n²).</li><li><b>Flip the question:</b> 'largest sum &lt;= X allowed na, evlo parts venum?' Greedy-a fill pannunga; X periyadha aana parts kammi → monotonic.</li><li>Range: <code>lo = max(nums)</code> (oru element-ae oru part), <code>hi = sum</code> (oru part).</li><li>Parts needed &lt;= k na feasible (kammi parts-a innum split pannalaam, non-empty constraint ok since n &gt;= k) → hi = mid, illana lo = mid + 1.</li><li><b>Dry run</b>: lo=10, hi=32. mid=21 → [7,2,5][10,8] 2 parts ✓ hi→21. mid=15 → [7,2,5][10][8] 3 ✗ lo→16. mid=18 → 2 ✓ hi→18. mid=17 → [7,2,5][10][8] 3 ✗ lo→18. → 18.</li><li>Ship Packages (LeetCode 1011) problem idhe dhaan, days = k.</li></ol>",
    code: `int splitArray(int[] nums, int k) {
    long lo = 0, hi = 0;
    for (int x : nums) { lo = Math.max(lo, x); hi += x; }
    while (lo < hi) {
        long mid = lo + (hi - lo) / 2;
        if (partsNeeded(nums, mid) <= k) hi = mid;   // mid limit-la k-kulla mudiyudhu
        else lo = mid + 1;
    }
    return (int) lo;
}
int partsNeeded(int[] nums, long limit) {
    int parts = 1;
    long sum = 0;
    for (int x : nums) {
        if (sum + x > limit) { parts++; sum = 0; }   // pudhu part start
        sum += x;
    }
    return parts;
}`,
    time: "O(n log(sum))", space: "O(1)",
    followUp: "Book Allocation-la students &gt; books na -1 return pannanum: andha check-a first-ae pannunga.",
  },
  {
    no: 34, title: "Minimize Max Distance to Gas Station", source: "LeetCode 774", difficulty: "Hard", pattern: "on answer with doubles", scenario: "Real number answer, precision loop", companies: "Google",
    question: "<p>Sorted <code>stations</code> positions (number line) and <code>k</code> pudhu stations add pannalaam (edha position-la venumnaalum, decimal kooda). Adjacent stations nadula max distance-a minimize pannanum. 10^-6 precision-la answer.</p>",
    example: "Input: stations = [1,2,3,4,5,6,7,8,9,10], k = 9\nOutput: 0.50000\nWhy: ovvoru gap-laym oru station nadula → gap 0.5",
    approach: "<ol><li>Greedy with heap (biggest gap-a split) O(k log n) work aagum, aana k periyadha slow.</li><li><b>Binary search on answer D (double):</b> max gap D-a irukkanum na, oru gap g-ku venum extra stations = <code>ceil(g / D) - 1</code>. Total &lt;= k na feasible → hi = D, illana lo = D.</li><li>Doubles-la <code>lo &lt; hi</code> loop infinite aagalaam; <code>hi - lo &gt; 1e-6</code> or fixed 100 iterations use pannunga.</li><li><b>Dry run</b>: gaps = 1 (nine times). D = 0.5 → each gap needs ceil(2)-1 = 1 → 9 &lt;= 9 ✓. D slightly less than 0.5 → each needs 2 → 18 ✗. So converge to 0.5.</li></ol>",
    code: `double minmaxGasDist(int[] stations, int k) {
    double lo = 0, hi = 0;
    for (int i = 1; i < stations.length; i++) hi = Math.max(hi, stations[i] - stations[i - 1]);
    for (int iter = 0; iter < 100; iter++) {          // precision-kaaga fixed iterations
        double mid = (lo + hi) / 2;
        if (needed(stations, mid) <= k) hi = mid;     // mid gap possible
        else lo = mid;
    }
    return hi;
}
long needed(int[] stations, double d) {
    long count = 0;
    for (int i = 1; i < stations.length; i++) {
        double gap = stations[i] - stations[i - 1];
        count += (long) Math.ceil(gap / d) - 1;       // indha gap-a d-ku keezha kondu vara
    }
    return count;
}`,
    time: "O(n · 100)", space: "O(1)",
  },
  {
    no: 35, title: "Find K-th Smallest Pair Distance", source: "LeetCode 719", difficulty: "Hard", pattern: "on answer + two pointers count", scenario: "Count pairs <= mid", companies: "Google, Amazon",
    question: "<p>Integer array <code>nums</code>. Ella pairs (i &lt; j)-um <code>|nums[i] - nums[j]|</code> distance. Ella distances-layum k-th smallest return pannanum.</p>",
    example: "Input: nums = [1,3,1], k = 1\nOutput: 0\nWhy: distances = 2, 0, 2 → sorted 0,2,2 → 1st = 0",
    approach: "<ol><li>Brute: n² distances generate panni sort → O(n² log n), memory adhigam.</li><li>Sort nums. Distance range <code>0..max-min</code>-la binary search. <code>count(mid)</code> = pairs with distance &lt;= mid, two pointers O(n): ovvoru right-kum <code>nums[right] - nums[left] &gt; mid</code> aagura varaikkum left++, count += right - left.</li><li>count &gt;= k → hi = mid, illana lo = mid + 1 (first true, so answer real distance-a irukkum).</li><li><b>Dry run</b> sorted [1,1,3]: lo=0,hi=2. mid=1 → pairs (1,1) → count 1 &gt;= 1 → hi→1. mid=0 → count 1 → hi→0. → 0.</li></ol>",
    code: `int smallestDistancePair(int[] nums, int k) {
    Arrays.sort(nums);
    int n = nums.length, lo = 0, hi = nums[n - 1] - nums[0];
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        int count = 0, left = 0;
        for (int right = 0; right < n; right++) {
            while (nums[right] - nums[left] > mid) left++;   // window distance <= mid aakku
            count += right - left;                           // right-oda ella valid pairs
        }
        if (count >= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}`,
    time: "O(n log n + n log(range))", space: "O(1) (sort apart)",
  },
]);
