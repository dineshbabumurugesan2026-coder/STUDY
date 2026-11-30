/* Binary Search: interview questions + GeeksforGeeks practice cards (Tanglish, Java). */
DSAKit.interview({
  intro: "<p>Binary search interview-la rendu form-la varum: <b>sorted array-la thedradhu</b> (boundary, rotated, peak) and <b>answer range-la thedradhu</b> (minimum capacity, maximum minimum distance). Code ezhudhuradhu easy, aana interviewer kekkuradhu <b>loop invariant</b>, <b>lo/hi update yen</b>, <b>overflow</b>, <b>infinite loop</b> maadhiri details dhaan. Ovvoru question-kum mudhalla neengale aloud answer sollunga, apram open panni check pannunga.</p>",
  questions: [],
  gfg: [
    {
      no: 1, title: "Floor in a Sorted Array", source: "GFG: Floor in a Sorted Array", difficulty: "Easy", pattern: "boundary (last <= x)", scenario: "Target illana adhukku keezha irukkura periya value",
      companies: "Amazon, Paytm", mustDo: true,
      question: "<p>Sorted array <code>arr</code> and oru number <code>x</code> kudupaanga. <code>x</code>-oda <b>floor</b>, adhaavadhu <code>x</code>-a vida chinna or equal aana elements-la periya element-oda <b>index</b> return pannanum. Appadi onnum illana <code>-1</code>. Duplicates irundha last index.</p>",
      example: "Input: arr = [1,2,8,10,10,12,19], x = 5\nOutput: 1\nWhy: 5-ku keezha irukkura periya value 2, adhu index 1",
      approach: "<ol><li>Brute force: left to right scan panni <code>arr[i] &lt;= x</code> aana last index edukkalam, O(n).</li><li>Optimal: <code>arr[mid] &lt;= x</code> aana mid oru candidate. <code>ans = mid</code> save panni innum periya candidate-ku right side (<code>lo = mid + 1</code>) pogrom.</li><li><code>arr[mid] &gt; x</code> aana mid floor aaga mudiyadhu, <code>hi = mid - 1</code>.</li><li>Dry run x=5: lo=0,hi=6 → mid=3 (10&gt;5) hi=2 → mid=1 (2&lt;=5) ans=1, lo=2 → mid=2 (8&gt;5) hi=1 → loop stop, ans=1.</li></ol>",
      code: `int findFloor(int[] arr, int x) {
    int lo = 0, hi = arr.length - 1, ans = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] <= x) { ans = mid; lo = mid + 1; } // candidate, innum right-la paaru
        else hi = mid - 1;
    }
    return ans;
}`,
      time: "O(log n)", space: "O(1)",
      followUp: "Ceil-um sethu oru function-la return pannunga (next card).",
    },
    {
      no: 2, title: "Ceil in a Sorted Array", source: "GFG: Ceil in a Sorted Array", difficulty: "Easy", pattern: "lower bound (first >= x)", scenario: "Target illana adhukku mela irukkura chinna value",
      mustDo: true,
      question: "<p>Sorted array-la <code>x</code>-oda <b>ceil</b>, adhaavadhu <code>x</code>-a vida periya or equal aana elements-la chinna element-oda index return pannanum. Illana <code>-1</code>.</p>",
      example: "Input: arr = [1,2,8,10,11,12,19], x = 5\nOutput: 2\nWhy: 5-ku mela irukkura chinna value 8, index 2",
      approach: "<ol><li>Idhu exact-a <b>lower bound</b> dhaan: first index where <code>arr[i] &gt;= x</code>.</li><li><code>arr[mid] &gt;= x</code> aana candidate, <code>ans = mid</code>, innum left-la chinna index irukka nu <code>hi = mid - 1</code>.</li><li>Illana <code>lo = mid + 1</code>.</li><li>Ellaa element-um x-a vida chinnadhu na ans -1-aave irukkum.</li></ol>",
      code: `int findCeil(int[] arr, int x) {
    int lo = 0, hi = arr.length - 1, ans = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] >= x) { ans = mid; hi = mid - 1; } // candidate, left-la chinna index thedu
        else lo = mid + 1;
    }
    return ans;
}`,
      time: "O(log n)", space: "O(1)",
    },
    {
      no: 3, title: "Number of occurrence", source: "GFG: Number of occurrence", difficulty: "Easy", pattern: "first / last occurrence", scenario: "Duplicates count O(log n)-la",
      companies: "Amazon", mustDo: true,
      question: "<p>Sorted array (duplicates irukkum) and <code>x</code> kudupaanga. <code>x</code> ethana murai varudhu nu O(log n)-la sollanum.</p>",
      example: "Input: arr = [1,1,2,2,2,2,3], x = 2\nOutput: 4",
      approach: "<ol><li>Brute force: full scan panni count, O(n). All same element irundha binary search panni rendu side expand pannalum O(n) dhaan aagum.</li><li>Optimal: <code>lower(x)</code> = first index &gt;= x, <code>lower(x+1)</code> = first index &gt;= x+1. Count = <code>lower(x+1) - lower(x)</code>.</li><li>Dry run: lower(2)=2, lower(3)=6, count = 6 - 2 = 4.</li><li>x illana rendum same index return pannum, count 0 automatic-a varum.</li></ol>",
      code: `int countFreq(int[] arr, int x) {
    return lower(arr, x + 1) - lower(arr, x);
}
int lower(int[] arr, int x) {
    int lo = 0, hi = arr.length;          // hi = n: ellaam chinnadhu na n return
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] < x) lo = mid + 1; else hi = mid;
    }
    return lo;
}`,
      time: "O(log n)", space: "O(1)",
      followUp: "x = Integer.MAX_VALUE aana x + 1 overflow aagum. Appo upper bound (first &gt; x) separate-a ezhudhunga.",
    },
    {
      no: 4, title: "Find Transition Point", source: "GFG: Find Transition Point", difficulty: "Easy", pattern: "first true (monotonic predicate)", scenario: "0s apram 1s: first 1 enga",
      question: "<p>Sorted binary array (first ellaam 0, apram ellaam 1) kudupaanga. First <code>1</code>-oda index return pannanum. 1 illana <code>-1</code>.</p>",
      example: "Input: arr = [0,0,0,1,1]\nOutput: 3",
      approach: "<ol><li>Idhu dhaan 'first true' pattern: <code>arr[i] == 1</code> oru monotonic predicate (false false ... true true).</li><li><code>arr[mid] == 1</code> aana ans = mid, left-la innum munnadi 1 irukka nu <code>hi = mid - 1</code>.</li><li>0 aana <code>lo = mid + 1</code>.</li><li>Indha template-a nalla purinjikittaa 'First Bad Version', 'Koko' ellaam same skeleton.</li></ol>",
      code: `int transitionPoint(int[] arr) {
    int lo = 0, hi = arr.length - 1, ans = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] == 1) { ans = mid; hi = mid - 1; } // first 1 left-la irukkalaam
        else lo = mid + 1;
    }
    return ans;
}`,
      time: "O(log n)", space: "O(1)",
    },
    {
      no: 5, title: "Square root of a number", source: "GFG: Square root of a number", difficulty: "Easy", pattern: "binary search on answer", scenario: "Answer range 0..n-la search",
      companies: "Amazon, Flipkart", mustDo: true,
      question: "<p><code>n</code> kudupaanga. <code>Math.sqrt</code> illama <code>floor(sqrt(n))</code> return pannanum.</p>",
      example: "Input: n = 11\nOutput: 3\nWhy: 3*3 = 9 &lt;= 11, 4*4 = 16 &gt; 11",
      approach: "<ol><li>Brute force: i = 1, 2, 3... <code>i*i &lt;= n</code> varaikkum, O(sqrt n).</li><li>Predicate <code>mid*mid &lt;= n</code> monotonic: true true ... false false. Last true dhaan answer.</li><li><code>mid*mid</code> int-la overflow aagum (mid ~ 10<sup>9</sup>), adhanala <code>long</code>.</li><li>Dry run n=11: lo=0,hi=11 → mid=5 (25&gt;11) hi=4 → mid=2 (4&lt;=11) ans=2, lo=3 → mid=3 (9) ans=3, lo=4 → mid=4 (16) hi=3 → stop, ans=3.</li></ol>",
      code: `long floorSqrt(long n) {
    long lo = 0, hi = n, ans = 0;
    while (lo <= hi) {
        long mid = lo + (hi - lo) / 2;
        if (mid * mid <= n) { ans = mid; lo = mid + 1; } // fit aagudhu, periya try pannu
        else hi = mid - 1;
    }
    return ans;
}`,
      time: "O(log n)", space: "O(1)",
      followUp: "Decimal precision (e.g. 3 decimal places) venum na? Integer part apram 0.1, 0.01 step-la extend pannalam, illa double-la fixed iterations binary search.",
    },
    {
      no: 6, title: "Find Nth root of M", source: "GFG: Find Nth root of M", difficulty: "Easy", pattern: "binary search on answer + early stop", scenario: "Power compute pannum podhu overflow avoid",
      question: "<p><code>n</code> and <code>m</code> kudupaanga. <code>x<sup>n</sup> == m</code> aagura integer <code>x</code> irundha return pannunga, illana <code>-1</code>.</p>",
      example: "Input: n = 3, m = 27\nOutput: 3\nInput: n = 3, m = 9\nOutput: -1",
      approach: "<ol><li>Answer 1..m range-la. mid<sup>n</sup>-a compute pannanum.</li><li>mid<sup>n</sup> romba periya number aagum, overflow aagum. Adhanala multiply pannum podhe <code>m</code>-a thaandina udane stop panni '2' (bigger) nu return pannrom.</li><li>Helper: 0 = chinnadhu, 1 = equal, 2 = periyadhu. Equal aana answer, chinnadhu na <code>lo = mid + 1</code>, periyadhu na <code>hi = mid - 1</code>.</li></ol>",
      code: `int nthRoot(int n, int m) {
    int lo = 1, hi = m;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        int c = compare(mid, n, m);
        if (c == 1) return mid;
        if (c == 0) lo = mid + 1; else hi = mid - 1;
    }
    return -1;
}
// 0: mid^n < m, 1: equal, 2: mid^n > m (m thaandina udane stop)
int compare(long mid, int n, int m) {
    long p = 1;
    for (int i = 0; i < n; i++) {
        p *= mid;
        if (p > m) return 2;
    }
    return p == m ? 1 : 0;
}`,
      time: "O(n log m)", space: "O(1)",
    },
    {
      no: 7, title: "Find Kth Rotation", source: "GFG: Find Kth Rotation", difficulty: "Easy", pattern: "rotated array (min index)", scenario: "Ethana murai rotate aachu",
      companies: "Amazon",
      question: "<p>Distinct elements ulla sorted array-a right side-la <code>k</code> murai rotate pannirukkaanga. <code>k</code> enna nu kandupidikkanum.</p>",
      example: "Input: arr = [5,1,2,3,4]\nOutput: 1\nInput: arr = [1,2,3,4,5]\nOutput: 0",
      approach: "<ol><li>Key observation: rotation count = minimum element-oda index.</li><li><code>arr[mid] &gt; arr[hi]</code> aana minimum right half-la irukku (break point right-la), <code>lo = mid + 1</code>.</li><li>Illana mid-um minimum aagalam, adhanala <code>hi = mid</code> (mid-a thooki podakoodadhu).</li><li><code>lo &lt; hi</code> loop, end-la lo = min index.</li><li>Dry run [5,1,2,3,4]: lo=0,hi=4 → mid=2 (2&lt;=4) hi=2 → mid=1 (1&lt;=2) hi=1 → mid=0 (5&gt;1) lo=1 → stop, answer 1.</li></ol>",
      code: `int findKRotation(int[] arr) {
    int lo = 0, hi = arr.length - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] > arr[hi]) lo = mid + 1; // break point right-la
        else hi = mid;                        // mid-um min aagalam
    }
    return lo;
}`,
      time: "O(log n)", space: "O(1)",
      followUp: "Duplicates irundha <code>arr[mid] == arr[hi]</code> case-la <code>hi--</code> pannanum; worst case O(n).",
    },
    {
      no: 8, title: "Bitonic Point", source: "GFG: Bitonic Point", difficulty: "Easy", pattern: "peak in bitonic array", scenario: "Increase aagi apram decrease aagura array",
      companies: "Amazon, Microsoft",
      question: "<p>Array mudhalla strictly increasing, apram strictly decreasing. Maximum element return pannanum.</p>",
      example: "Input: arr = [1,15,25,45,42,21,17,12,11]\nOutput: 45",
      approach: "<ol><li>Brute force: max scan O(n).</li><li><code>arr[mid] &lt; arr[mid+1]</code> aana naama ascending slope-la irukkom, peak right-la: <code>lo = mid + 1</code>.</li><li>Illana descending slope (or peak dhaan), <code>hi = mid</code>.</li><li><code>lo &lt; hi</code> loop; mid+1 eppovum valid index, yena mid &lt; hi.</li></ol>",
      code: `int findMaximum(int[] arr) {
    int lo = 0, hi = arr.length - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] < arr[mid + 1]) lo = mid + 1; // mela yeridhu, peak right-la
        else hi = mid;                              // keezha irangudhu, peak idhu or left
    }
    return arr[lo];
}`,
      time: "O(log n)", space: "O(1)",
      followUp: "Bitonic array-la oru key thedanum na: peak kandupidi, apram ascending part-la normal BS, descending part-la reverse BS. Total O(log n).",
    },
    {
      no: 9, title: "Search in an almost sorted array", source: "GFG: Search in an almost sorted array", difficulty: "Medium", pattern: "modified classic BS", scenario: "Element thannoda correct position-la illa, pakkathu position-la irukkalaam",
      companies: "Amazon",
      question: "<p>Sorted array, aana ovvoru element-um <code>i</code>, <code>i-1</code> illa <code>i+1</code> position-la irukkalaam (konjam kalanji pochu). <code>x</code>-oda index return pannanum, illana <code>-1</code>.</p>",
      example: "Input: arr = [10,3,40,20,50,80,70], x = 40\nOutput: 2",
      approach: "<ol><li>mid, mid-1, mid+1 moonaiyum check pannrom (bounds check-oda).</li><li>Moonum illana: <code>arr[mid] &gt; x</code> aana x left-la, <code>hi = mid - 2</code> (mid-1 already check aachu).</li><li>Illana <code>lo = mid + 2</code>.</li><li>Ovvoru step-um 3 compare, still O(log n).</li></ol>",
      code: `int findTarget(int[] arr, int x) {
    int lo = 0, hi = arr.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] == x) return mid;
        if (mid > lo && arr[mid - 1] == x) return mid - 1;
        if (mid < hi && arr[mid + 1] == x) return mid + 1;
        if (arr[mid] > x) hi = mid - 2; // mid-1 already paathaachu
        else lo = mid + 2;
    }
    return -1;
}`,
      time: "O(log n)", space: "O(1)",
    },
    {
      no: 10, title: "Row with max 1s", source: "GFG: Row with max 1s", difficulty: "Medium", pattern: "BS per row / staircase", scenario: "2D matrix, ovvoru row-um sorted",
      companies: "Amazon, Microsoft, Flipkart", mustDo: true,
      question: "<p>Binary matrix, ovvoru row-um sorted (0s apram 1s). Maximum 1s irukkura row-oda index (first such row) return pannanum. 1 illana <code>-1</code>.</p>",
      example: "Input: [[0,1,1,1],[0,0,1,1],[1,1,1,1],[0,0,0,0]]\nOutput: 2",
      approach: "<ol><li>Brute force: ellaa cell-um count, O(n·m).</li><li>Better: ovvoru row-la first 1 index binary search (lower bound of 1), count = m - idx. O(n log m).</li><li>Best: top-right corner-la start. 1 aana left move panni ans = indha row; 0 aana keezha move. O(n + m). Interview-la rendum sollunga.</li></ol>",
      code: `int rowWithMax1s(int[][] mat) {
    int n = mat.length, m = mat[0].length;
    int best = 0, ans = -1;
    for (int r = 0; r < n; r++) {
        int lo = 0, hi = m;                 // first 1-oda index thedu
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (mat[r][mid] == 1) hi = mid; else lo = mid + 1;
        }
        int ones = m - lo;
        if (ones > best) { best = ones; ans = r; }
    }
    return ans;
}`,
      time: "O(n log m)", space: "O(1)",
      followUp: "Staircase (top-right) approach O(n + m), n periya illana better.",
    },
    {
      no: 11, title: "Aggressive Cows", source: "GFG: Aggressive Cows", difficulty: "Medium", pattern: "binary search on answer (maximize minimum)", scenario: "Maximum minimum distance",
      companies: "Google, Amazon, Flipkart", mustDo: true,
      question: "<p>Stall positions array and <code>k</code> cows kudupaanga. Cows-a stalls-la vekkanum, rendu cow-ku naduvula irukkura <b>minimum distance</b>-a <b>maximum</b> pannanum. Andha value return pannunga.</p>",
      example: "Input: stalls = [1,2,4,8,9], k = 3\nOutput: 3\nWhy: 1, 4, 8 (or 1, 4, 9)-la vecha min gap 3",
      approach: "<ol><li>'Maximum minimum' = binary search on answer clue.</li><li>Sort stalls. <code>canPlace(d)</code>: greedy-a first stall-la oru cow, apram last cow-la irundhu <code>&gt;= d</code> gap ulla next stall-la adutha cow. k cows vecha true.</li><li>Monotonic: d work aana d-1-um work aagum (true true ... false). Last true venum.</li><li>Range: lo = 1, hi = max - min. Dry run: d=4 → 1, 8 mattum (2 cows) false; d=3 → 1,4,8 true. Answer 3.</li></ol>",
      code: `int aggressiveCows(int[] stalls, int k) {
    Arrays.sort(stalls);
    int n = stalls.length;
    int lo = 1, hi = stalls[n - 1] - stalls[0], ans = 0;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (canPlace(stalls, k, mid)) { ans = mid; lo = mid + 1; } // periya gap try
        else hi = mid - 1;
    }
    return ans;
}
boolean canPlace(int[] stalls, int k, int d) {
    int count = 1, last = stalls[0];
    for (int i = 1; i < stalls.length; i++) {
        if (stalls[i] - last >= d) { count++; last = stalls[i]; }
        if (count >= k) return true;
    }
    return count >= k;
}`,
      time: "O(n log n + n log(max-min))", space: "O(1) extra (sort apart)",
      followUp: "Idhe skeleton 'Magnetic Force Between Two Balls' (LeetCode 1552)-kum.",
    },
    {
      no: 12, title: "K-th element of two Arrays", source: "GFG: K-th element of two Arrays", difficulty: "Medium", pattern: "partition binary search", scenario: "Rendu sorted array merge pannama kth element",
      companies: "Microsoft, Flipkart, Google",
      question: "<p>Rendu sorted arrays <code>a</code>, <code>b</code> and <code>k</code> kudupaanga. Rendaiyum merge panna varum array-la <code>k</code>-th element (1-based) return pannanum.</p>",
      example: "Input: a = [2,3,6,7,9], b = [1,4,8,10], k = 5\nOutput: 6\nWhy: merged = [1,2,3,4,6,7,8,9,10]",
      approach: "<ol><li>Brute force: merge panni k-1 index, O(n + m) time, O(1) space with two pointers.</li><li>Optimal: chinna array <code>a</code>-la evvalavu elements (<code>cut1</code>) edukkurom nu binary search. <code>cut2 = k - cut1</code>.</li><li>Valid partition: <code>l1 &lt;= r2</code> and <code>l2 &lt;= r1</code>. Answer = max(l1, l2).</li><li><code>l1 &gt; r2</code> aana a-la romba edutthutom, <code>hi = cut1 - 1</code>; illana <code>lo = cut1 + 1</code>.</li><li>Range: lo = max(0, k - m), hi = min(k, n): cut2 valid range-la irukkanum.</li></ol>",
      code: `int kthElement(int[] a, int[] b, int k) {
    if (a.length > b.length) return kthElement(b, a, k); // chinna array-la BS
    int n = a.length, m = b.length;
    int lo = Math.max(0, k - m), hi = Math.min(k, n);
    while (lo <= hi) {
        int cut1 = lo + (hi - lo) / 2, cut2 = k - cut1;
        int l1 = cut1 == 0 ? Integer.MIN_VALUE : a[cut1 - 1];
        int l2 = cut2 == 0 ? Integer.MIN_VALUE : b[cut2 - 1];
        int r1 = cut1 == n ? Integer.MAX_VALUE : a[cut1];
        int r2 = cut2 == m ? Integer.MAX_VALUE : b[cut2];
        if (l1 <= r2 && l2 <= r1) return Math.max(l1, l2);
        if (l1 > r2) hi = cut1 - 1; // a-la irundhu kammi edu
        else lo = cut1 + 1;         // a-la irundhu adhigam edu
    }
    return -1;
}`,
      time: "O(log min(n, m))", space: "O(1)",
      followUp: "Median of Two Sorted Arrays idhoda special case: k = (n+m+1)/2.",
    },
    {
      no: 13, title: "Median in a row-wise sorted Matrix", source: "GFG: Median in a row-wise sorted Matrix", difficulty: "Hard", pattern: "binary search on value + count", scenario: "Matrix flatten pannama median",
      companies: "Amazon",
      question: "<p><code>r x c</code> matrix, ovvoru row-um sorted, <code>r*c</code> odd. Full matrix-oda median return pannanum, extra array illama.</p>",
      example: "Input: [[1,3,5],[2,6,9],[3,6,9]]\nOutput: 5\nWhy: sorted = 1 2 3 3 5 6 6 9 9, middle = 5",
      approach: "<ol><li>Brute force: ellaam oru list-la pottu sort, O(rc log rc) time, O(rc) space.</li><li>Optimal: answer <b>value</b> range-la (min..max) binary search. <code>countLE(mid)</code> = matrix-la mid-a vida chinna or equal ethana; ovvoru row-la upper bound.</li><li>Median-ku <code>countLE &gt;= (r*c)/2 + 1</code> aaganum. Adhu true aagura smallest value dhaan median.</li><li>Dry run: need = 5. mid=5 → count = 3+1+1 = 5 &gt;= 5 so hi = 5; mid=4 → count 4 &lt; 5 so lo = 5. Answer 5.</li></ol>",
      code: `int median(int[][] mat) {
    int r = mat.length, c = mat[0].length;
    int lo = Integer.MAX_VALUE, hi = Integer.MIN_VALUE;
    for (int[] row : mat) { lo = Math.min(lo, row[0]); hi = Math.max(hi, row[c - 1]); }
    int need = (r * c) / 2 + 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        int cnt = 0;
        for (int[] row : mat) cnt += upper(row, mid);
        if (cnt >= need) hi = mid;  // mid median aagalam, innum chinna try
        else lo = mid + 1;
    }
    return lo;
}
// row-la x-a vida chinna or equal ethana
int upper(int[] row, int x) {
    int lo = 0, hi = row.length;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (row[mid] <= x) lo = mid + 1; else hi = mid;
    }
    return lo;
}`,
      time: "O(r · log c · log(max - min))", space: "O(1)",
    },
    {
      no: 14, title: "Minimize Max Distance to Gas Station", source: "GFG: Minimize Max Distance to Gas Station", difficulty: "Hard", pattern: "binary search on real-valued answer", scenario: "Answer double-a irukkum podhu",
      companies: "Google",
      question: "<p>Sorted gas station positions <code>stations</code> and <code>k</code> kudupaanga. <code>k</code> pudhu stations add panni, adjacent stations naduvula irukkura <b>maximum distance</b>-a <b>minimum</b> pannanum. Answer 10<sup>-6</sup> precision-la.</p>",
      example: "Input: stations = [1,2,3,4,5,6,7,8,9,10], k = 9\nOutput: 0.5\nWhy: ovvoru gap naduvulayum oru station",
      approach: "<ol><li>Answer <code>D</code> (double) fix pannina, ovvoru gap <code>g</code>-kum venum stations = <code>ceil(g / D) - 1</code>. Total &lt;= k aana D possible.</li><li>Monotonic: D possible na periya D-um possible. Smallest possible D venum.</li><li>Double-la <code>lo &lt;= hi</code> use panna mudiyadhu; <code>hi - lo &gt; 1e-6</code> varaikkum loop, illa fixed 100 iterations.</li><li>Possible na <code>hi = mid</code>, illana <code>lo = mid</code> (+1 / -1 illa, real numbers).</li></ol>",
      code: `double findSmallestMaxDist(int[] stations, int k) {
    double lo = 0, hi = 0;
    for (int i = 1; i < stations.length; i++) hi = Math.max(hi, stations[i] - stations[i - 1]);
    for (int iter = 0; iter < 100 && hi - lo > 1e-6; iter++) {
        double mid = (lo + hi) / 2;
        int need = 0;
        for (int i = 1; i < stations.length; i++) {
            double gap = stations[i] - stations[i - 1];
            need += (int) Math.ceil(gap / mid) - 1; // indha gap-ku ethana pudhu station
        }
        if (need <= k) hi = mid;  // possible, innum chinna D try
        else lo = mid;
    }
    return hi;
}`,
      time: "O(n · log(maxGap / 1e-6))", space: "O(1)",
      followUp: "Heap approach (ovvoru step-la periya gap-a split) O(k log n), aana k periya na binary search better.",
    },
  ],
});
