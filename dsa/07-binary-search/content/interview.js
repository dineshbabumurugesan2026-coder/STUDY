/* Binary Search: interview questions + GeeksforGeeks practice cards (Tanglish, Java). */
DSAKit.interview({
  intro: "<p>Binary search interview-la rendu form-la varum: <b>sorted array-la thedradhu</b> (boundary, rotated, peak) and <b>answer range-la thedradhu</b> (minimum capacity, maximum minimum distance). Code ezhudhuradhu easy, aana interviewer kekkuradhu <b>loop invariant</b>, <b>lo/hi update yen</b>, <b>overflow</b>, <b>infinite loop</b> maadhiri details dhaan. Ovvoru question-kum mudhalla neengale aloud answer sollunga, apram open panni check pannunga.</p>",
  questions: [
    { q: "Binary search-oda core idea enna? Time complexity yen O(log n)?", level: "Easy",
      a: "<p>Dictionary-la oru word thedum podhu naduvula open panni, 'word munnadi-a pinnadi-a' paathu paadhi pages-a thooki podrom. Adhe dhaan binary search: ovvoru step-um search space <code>n → n/2 → n/4 ...</code> aagum. Ethana step-la 1 aagum? <code>n / 2<sup>k</sup> = 1</code> so <code>k = log<sub>2</sub> n</code>. n = 10<sup>9</sup> aana kooda ~30 comparisons dhaan. Space iterative-a O(1), recursive-a O(log n) call stack.</p>" },
    { q: "mid = (lo + hi) / 2 yen ezhudhakoodadhu?", level: "Easy", askedBy: "Google",
      a: "<p><code>lo</code> and <code>hi</code> rendum ~2×10<sup>9</sup> pakkathula irundha <code>lo + hi</code> int range (2<sup>31</sup>-1)-a thaandi negative aagidum, apram <code>arr[mid]</code> ArrayIndexOutOfBounds. Safe version:</p><pre class=\"kit-code\"><code>int mid = lo + (hi - lo) / 2;   // overflow aagadhu\nint mid2 = (lo + hi) &gt;&gt;&gt; 1;     // unsigned shift, idhuvum safe</code></pre><p>Java-oda <code>Arrays.binarySearch</code> kooda indha bug-oda irundhu, 2006-la fix pannanga. Idha sonna interviewer happy.</p>" },
    { q: "while (lo <= hi) vs while (lo < hi): eppo edhu use pannanum?", level: "Medium", askedBy: "Amazon",
      a: "<p><b>lo &lt;= hi</b>: search space <code>[lo, hi]</code> closed. Exact match thedumbodhu, illa <code>ans</code> variable-la candidate save pannum podhu. Update eppovum <code>lo = mid + 1</code> / <code>hi = mid - 1</code>.</p><p><b>lo &lt; hi</b>: loop mudiyum podhu <code>lo == hi</code>, adhu dhaan answer. Boundary / 'first true' / min in rotated / peak problems-ku. Update-la oru side <code>hi = mid</code> (mid-um answer aagalam).</p><p>Rule: <code>hi = mid</code> pannina <code>lo &lt; hi</code> use pannunga, illana <code>lo == hi == mid</code> aagi infinite loop.</p>" },
    { q: "lo = mid pannina yen infinite loop varum? Eppadi fix pannuvinga?", level: "Medium",
      a: "<p>lo = 4, hi = 5 nu vechukonga. <code>mid = 4 + (5-4)/2 = 4</code> (floor). Condition true aagi <code>lo = mid = 4</code>, adhe state. Loop nikkave nikkadhu.</p><p>Fix: <code>lo = mid</code> use pannumbodhu <b>upper mid</b> edunga:</p><pre class=\"kit-code\"><code>int mid = lo + (hi - lo + 1) / 2;  // lo=4,hi=5 aana mid=5\nif (ok(mid)) lo = mid; else hi = mid - 1;</code></pre><p>Simple rule: <code>lo = mid</code> → ceil mid; <code>hi = mid</code> → floor mid.</p>" },
    { q: "Lower bound and upper bound enna? Java-la eppadi ezhudhuvinga?", level: "Medium",
      a: "<p><b>lower_bound(x)</b> = first index where <code>arr[i] &gt;= x</code>. <b>upper_bound(x)</b> = first index where <code>arr[i] &gt; x</code>. Rendum element illana <code>n</code> return pannum. <code>upper - lower</code> = x-oda count.</p><pre class=\"kit-code\"><code>int lowerBound(int[] arr, int x) {\n    int lo = 0, hi = arr.length;          // hi = n, exclusive\n    while (lo &lt; hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (arr[mid] &lt; x) lo = mid + 1;   // upper bound-ku: arr[mid] &lt;= x\n        else hi = mid;\n    }\n    return lo;\n}</code></pre><p>Search Insert Position, first occurrence, ceil ellaam idhe dhaan.</p>" },
    { q: "Arrays.binarySearch duplicates irundha endha index return pannum? Element illana?", level: "Medium",
      a: "<p>Duplicates irundha <b>edhavadhu oru</b> matching index, first-o last-o guarantee illa. Adhanala first/last occurrence-ku adhai nambakoodadhu. Element illana <code>-(insertionPoint) - 1</code> return pannum, eppovum negative. Example: <code>[1,3,5]</code>-la 4 thedina insertion point 2, return <code>-3</code>. Insert index venum na <code>-(res + 1)</code>. <code>Collections.binarySearch</code> List-ku same rules.</p>" },
    { q: "Unsorted array-la binary search panna mudiyuma?", level: "Easy",
      a: "<p>Direct-a mudiyadhu, paadhi-a thooki poda oru order/monotonic property venum. Sort pannina O(n log n) + search O(log n). Oru thadava mattum search na linear O(n) dhaan better. Niraya queries (q periya) irundha sort once, apram ovvoru query O(log n): total O(n log n + q log n).</p><p>Exception: Find Peak Element maadhiri problems-la array sorted illa, aana 'mela yeridhaa keezha irangudhaa' nu oru local direction irukku, adhu podhum.</p>" },
    { q: "Binary search on answer eppo use pannanum? Eppadi identify pannuvinga?", level: "Medium", askedBy: "Google, Amazon",
      a: "<p>Clues: <b>'minimum capacity / speed / days'</b>, <b>'maximize the minimum'</b>, <b>'minimize the maximum'</b>, constraints-la answer 10<sup>9</sup> varaikkum. Steps:</p><ol><li>Answer range [lo, hi] fix pannu (true minimum and maximum possible answer).</li><li><code>possible(x)</code> greedy-a O(n)-la check pannu.</li><li>Monotonic-a irukkanum: x possible na x+1-um possible (FFFTTT). First T venum na minimize, last T venum na maximize.</li></ol><p>Total O(n log(range)). Koko, ship capacity, aggressive cows, book allocation ellaam idhe.</p>" },
    { q: "Binary search on answer-la lo, hi range thappa vecha enna aagum?", level: "Medium",
      a: "<p>Ship packages problem-la <code>lo = 1</code> vecha, capacity &lt; max(weights) aana oru package kooda edukka mudiyadhu, <code>possible()</code> loop-la stuck aagalam or wrong count. Correct: <code>lo = max(weights)</code>, <code>hi = sum(weights)</code>. Koko-la <code>lo = 1</code> (0 vecha divide by zero), <code>hi = max(piles)</code>. <code>hi</code> romba chinnadha vecha correct answer range-ku veliya poidum. Rule: lo = smallest answer that could ever work, hi = answer that definitely works.</p>" },
    { q: "Rotated sorted array-la search pannum podhu endha half sorted nu eppadi kandupidippinga?", level: "Medium", askedBy: "Microsoft, Amazon",
      a: "<p>Rotated array-la mid-la cut pannina <b>at least oru half</b> sorted-a irukkum. <code>arr[lo] &lt;= arr[mid]</code> aana left half sorted. Target andha sorted range-ukkulla irukka (<code>arr[lo] &lt;= target &lt; arr[mid]</code>) paaru: irundha <code>hi = mid - 1</code>, illana <code>lo = mid + 1</code>. Left sorted illana right half sorted, adhe logic mirror. <code>&lt;=</code> mukkiyam: lo == mid aana (2 elements) case-ku.</p>" },
    { q: "Follow-up: rotated array-la duplicates irundha enna maarum?", level: "Hard",
      a: "<p><code>[1,0,1,1,1]</code> maadhiri <code>arr[lo] == arr[mid] == arr[hi]</code> aana endha half sorted nu solla mudiyadhu. Appo <code>lo++; hi--;</code> panni shrink pannrom. Worst case (almost ellaam same) O(n) aagum, average O(log n). Interviewer idha kekkum podhu 'worst case O(n), yena information illa' nu clear-a sollunga.</p>" },
    { q: "Find minimum in rotated array-la arr[mid] > arr[hi] use pannrom, arr[lo] kooda compare panna enna problem?", level: "Medium",
      a: "<p>Array rotate aagama irundha (<code>[1,2,3,4,5]</code>) <code>arr[lo] &lt;= arr[mid]</code> true, 'left sorted so min right-la' nu thappa poivom. <code>arr[hi]</code> compare pannina: <code>arr[mid] &gt; arr[hi]</code> aana break point kandippa right-la (<code>lo = mid + 1</code>), illana mid-um min aagalam (<code>hi = mid</code>). Rendu case-um handle aagum.</p>" },
    { q: "Find Peak Element-la array sorted illa, appuram yen binary search work aagudhu?", level: "Medium", askedBy: "Google",
      a: "<p>Malai yerura maadhiri: <code>arr[mid] &lt; arr[mid+1]</code> aana right side mela pogudhu. Right-la endha point-la irangunaalum adhu oru peak; end varaikkum yerinaalum <code>arr[n] = -∞</code> nu assume pannrom, so last element peak. Adhanala right-la <b>kandippa oru peak irukku</b>, left-a safe-a thooki podalam. Binary search-ku sorted venam, 'answer endha side-la guarantee' nu oru rule podhum.</p>" },
    { q: "2D matrix-la binary search: 'Search a 2D Matrix' vs 'row-col sorted matrix' difference enna?", level: "Medium", askedBy: "Amazon, Microsoft",
      a: "<p><b>Type 1</b> (row sorted, next row first &gt; previous row last): full matrix oru sorted 1D array maadhiri. Index <code>i</code> → <code>mat[i / m][i % m]</code>, O(log(n·m)).</p><p><b>Type 2</b> (rows and columns sorted separately): 1D-a paaka mudiyadhu. Top-right corner-la start: periyadhu na left, chinnadhu na down. O(n + m) staircase. Ovvoru row-la BS pannina O(n log m).</p>" },
    { q: "Recursive vs iterative binary search: edhu better?", level: "Easy",
      a: "<p>Rendum O(log n) time. Recursive O(log n) stack space edukkum, iterative O(1). Java tail call optimize pannadhu. Adhanala interview-la iterative ezhudhunga, readable-um, StackOverflow risk-um illa. Recursive concept explain panna (divide and conquer) mattum use pannunga.</p>" },
    { q: "Dry run: arr = [1,3,5,7,9,11], target = 7. Ovvoru step-la lo, hi, mid enna?", level: "Easy",
      a: "<ol><li>lo=0, hi=5 → mid=2, arr[2]=5 &lt; 7 → lo = 3.</li><li>lo=3, hi=5 → mid=4, arr[4]=9 &gt; 7 → hi = 3.</li><li>lo=3, hi=3 → mid=3, arr[3]=7 == 7 → return 3.</li></ol><p>3 comparisons, log<sub>2</sub>6 ≈ 2.6, so ceil = 3. Target 8 thedina: step 3-la 7 &lt; 8 → lo = 4, lo &gt; hi aagi -1 return.</p>" },
    { q: "Output predict pannunga: indha code [2,4,4,4,8]-la x = 4-ku enna return pannum?", level: "Medium",
      a: "<pre class=\"kit-code\"><code>int lo = 0, hi = arr.length - 1, ans = -1;\nwhile (lo &lt;= hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (arr[mid] == x) { ans = mid; lo = mid + 1; }\n    else if (arr[mid] &lt; x) lo = mid + 1;\n    else hi = mid - 1;\n}\nreturn ans;</code></pre><p>mid=2 (4) ans=2, lo=3 → mid=3 (4) ans=3, lo=4 → mid=4 (8) hi=3 → stop. Answer <b>3</b>, adhaavadhu <b>last occurrence</b>. <code>lo = mid + 1</code>-ku badhila <code>hi = mid - 1</code> pottaa first occurrence (1).</p>" },
    { q: "Infinite / unknown size sorted array-la eppadi search pannuvinga?", level: "Medium", askedBy: "Amazon",
      a: "<p>n theriyaadhu, so hi theriyaadhu. <b>Exponential search</b>: <code>hi = 1</code>-la start panni <code>arr[hi] &lt; target</code> irukkura varaikkum <code>lo = hi; hi *= 2</code>. Range kidaichadhum normal binary search. Doubling O(log p), search O(log p), p = target position. Total O(log p).</p><pre class=\"kit-code\"><code>int lo = 0, hi = 1;\nwhile (reader.get(hi) &lt; target) { lo = hi; hi *= 2; }  // range double pannu\n// apram [lo, hi]-la normal binary search</code></pre>" },
    { q: "Linked list-la binary search panna mudiyuma? Yen worth illa?", level: "Easy",
      a: "<p>Panna mudiyum, aana mid-ku poga O(n/2) traverse pannanum. Total O(n/2 + n/4 + ...) = O(n), linear search-a vida better illa. Binary search-ku <b>O(1) random access</b> venum, adhanala array / ArrayList mattum. Linked list-la fast search venum na <b>skip list</b> (O(log n) expected) or BST/TreeMap use pannuvom.</p>" },
    { q: "Binary search vs HashMap lookup: eppo edhu?", level: "Medium",
      a: "<p>HashMap exact match O(1) average, aana order theriyaadhu. Binary search O(log n), aana <b>floor, ceil, range count, k-th smallest, nearest value</b> ellaam pannalam. 'x-ku pakkathula irukkura value' venum na HashMap use illa. Java-la sorted + dynamic venum na <code>TreeMap</code> (<code>floorKey</code>, <code>ceilingKey</code>) O(log n). Static array na sort + binary search, memory kammi.</p>" },
    { q: "Time Based Key-Value Store / version lookup maadhiri design question-la binary search enga varum?", level: "Hard", askedBy: "Google, Atlassian",
      a: "<p>Ovvoru key-kum <code>(timestamp, value)</code> list, timestamps increasing order-la dhaan varum so list already sorted. <code>get(key, t)</code> = <code>t</code>-ku <b>floor</b> timestamp-oda value. Binary search O(log n). Alternative: <code>TreeMap&lt;Integer,String&gt;.floorEntry(t)</code>. Same idea: git blame, stock price at time t, log search by time window, DB index (B-tree) ellaam 'sorted + floor search' dhaan.</p>" },
    { q: "Median of Two Sorted Arrays: idea enna? Yen chinna array-la search pannanum?", level: "Hard", askedBy: "Google, Amazon, Microsoft",
      a: "<p>Merge pannina O(n+m). Optimal: chinna array-la <code>cut1</code> binary search, <code>cut2 = (n+m+1)/2 - cut1</code>. Left half ellaam right half-a vida chinnadhu (<code>l1 &lt;= r2 &amp;&amp; l2 &lt;= r1</code>) aana correct partition. Odd na <code>max(l1,l2)</code>, even na avg of <code>max(l1,l2)</code>, <code>min(r1,r2)</code>.</p><p>Chinna array-la search pannina <code>cut2</code> eppovum valid range-la irukkum (negative aagadhu), time O(log min(n,m)). Boundary-la <code>Integer.MIN_VALUE / MAX_VALUE</code> sentinel use pannunga.</p>" },
    { q: "Single element in sorted array (ellaa others rendu murai): binary search eppadi?", level: "Medium",
      a: "<p>Single element-ku munnadi pairs <code>(even, odd)</code> index-la start aagum; adhukku apram <code>(odd, even)</code>. mid-a even aakkunga (<code>if (mid % 2 == 1) mid--</code>). <code>arr[mid] == arr[mid+1]</code> aana pair correct, single right-la: <code>lo = mid + 2</code>. Illana single mid or left: <code>hi = mid</code>. O(log n). XOR O(n) work aagum, aana sorted property waste.</p>" },
    { q: "Binary search code-la common bugs enna enna?", level: "Easy",
      a: "<ul><li><code>(lo + hi) / 2</code> overflow.</li><li><code>lo = mid</code> with floor mid → infinite loop.</li><li><code>hi = arr.length</code> vs <code>arr.length - 1</code> mix panni <code>lo &lt;= hi</code> use pannradhu → out of bounds.</li><li>Empty array check marandhu <code>arr[0]</code> access.</li><li>Answer-on-range-la <code>lo</code>/<code>hi</code> thappu, <code>mid * mid</code> int overflow (long use pannunga).</li><li>Loop mudinjadhum lo-va hi-va return pannanum nu confusion: invariant ezhudhi paarunga.</li></ul>" },
    { q: "Edge cases ennenna test pannuvinga?", level: "Easy",
      a: "<p>Empty array (<code>n = 0</code>), single element (match / no match), target first element-a, last element-a, ellaa element-ayum vida chinnadhu / periyadhu, ellaam duplicates (<code>[2,2,2,2]</code>), negative numbers, <code>Integer.MAX_VALUE</code> values (overflow), rotated array rotate aagama irukkura case (k = 0 or n). Interview-la code ezhudhina apram idhula 2-3 dry run panni kaattunga.</p>" },
    { q: "Ternary search vs binary search: ternary yen fast illa?", level: "Medium",
      a: "<p>Ternary 3 parts-a pirikkum, steps = log<sub>3</sub> n, aana ovvoru step-la 2 comparisons. Total ~2·log<sub>3</sub> n = 1.26·log<sub>2</sub> n, binary-a vida <b>adhigam</b>. Sorted search-ku binary dhaan best. Ternary use: unimodal function-oda max/min (real values) kandupidikka; aana integer array-la adhaiyum <code>arr[mid] &lt; arr[mid+1]</code> binary search-la pannalam.</p>" },
    { q: "Answer double-a irundha (e.g. precision 1e-6) binary search loop eppadi ezhudhuvinga?", level: "Hard",
      a: "<p>Double-la <code>mid + 1</code> meaning illa, <code>lo &lt;= hi</code> eppovum true aagi infinite loop aagalam. Rendu safe options:</p><pre class=\"kit-code\"><code>while (hi - lo &gt; 1e-6) { double mid = (lo + hi) / 2; if (ok(mid)) hi = mid; else lo = mid; }\n// illa fixed iterations: 100 murai paadhi pannina 2^-100 precision\nfor (int it = 0; it &lt; 100; it++) { ... }</code></pre><p>Fixed iterations safer, floating point epsilon issue-la stuck aagadhu.</p>" },
    { q: "Interview-la binary search solution-a 30 seconds-la eppadi explain pannuvinga?", level: "Easy",
      a: "<p>'Brute force linear scan O(n). Aana array sorted, adhanala ovvoru mid comparison-la paadhi range-a eliminate pannalam. Invariant: answer eppovum [lo, hi]-kulla irukkum. arr[mid] target-a vida chinnadhu na lo = mid + 1, periyadhu na hi = mid - 1. Overflow avoid panna mid = lo + (hi - lo) / 2. Time O(log n), space O(1). Edge cases: empty, single, duplicates.' Indha order: brute force → observation → invariant → update rule → complexity → edge cases.</p>" },
  ],
  gfg: [
    {
      no: 1, title: "Find the closest number", source: "GFG: Find the closest number", difficulty: "Easy", pattern: "lower bound + neighbour compare", scenario: "Target illana pakkathula irukkura nearest value",
      companies: "Amazon",
      question: "<p>Sorted array and <code>k</code> kudupaanga. <code>k</code>-ku <b>closest</b> aana element-a return pannanum. Rendu elements same distance-la irundha <b>periyadhu</b> return pannunga.</p>",
      example: "Input: arr = [1,3,6,7], k = 4\nOutput: 3\nInput: arr = [1,2,3,5,6,8,9], k = 4\nOutput: 5   (3-um 5-um distance 1, periyadhu 5)",
      approach: "<ol><li>Brute force: ellaa element-kum <code>|arr[i] - k|</code> paarthu min, O(n).</li><li>Observation: closest value eppovum <b>lower bound</b> (first &gt;= k) index-la illa adhukku munnadi index-la dhaan irukkum.</li><li><code>idx = lowerBound(k)</code>. idx == n na last element; idx == 0 na first element.</li><li>Illana <code>arr[idx] - k</code> vs <code>k - arr[idx-1]</code> compare; tie-na <code>arr[idx]</code> (periyadhu).</li><li>Dry run [1,3,6,7], k=4: lower bound idx = 2 (6). 6-4 = 2, 4-3 = 1, so answer 3.</li></ol>",
      code: `int findClosest(int[] arr, int k) {
    int n = arr.length, lo = 0, hi = n;
    while (lo < hi) {                       // first index arr[i] >= k
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] < k) lo = mid + 1; else hi = mid;
    }
    if (lo == n) return arr[n - 1];
    if (lo == 0) return arr[0];
    // tie aana periya value (arr[lo]) edu
    return (arr[lo] - k <= k - arr[lo - 1]) ? arr[lo] : arr[lo - 1];
}`,
      time: "O(log n)", space: "O(1)",
      followUp: "K closest elements venum na? Lower bound-la irundhu two pointers expand, or window start-a binary search (LeetCode 658).",
    },
    {
      no: 2, title: "Find a Fixed Point in a given array", source: "GFG: Find a Fixed Point (Value equal to index) in a given array", difficulty: "Easy", pattern: "monotonic transform (arr[i] - i)", scenario: "Value-um index-um compare pannra search",
      companies: "Amazon",
      question: "<p><b>Distinct</b> integers ulla sorted array (negatives irukkalaam). <code>arr[i] == i</code> aagura index return pannanum (pala irundha smallest). Illana <code>-1</code>.</p>",
      example: "Input: arr = [-10,-5,0,3,7]\nOutput: 3\nInput: arr = [-10,-5,3,4,7,9]\nOutput: -1",
      approach: "<ol><li>Brute force: scan, O(n).</li><li>Key trick: distinct sorted integers-na <code>arr[i+1] &gt;= arr[i] + 1</code>. Adhanala <code>arr[i] - i</code> <b>non-decreasing</b>. Ippo idhu sorted array-la 0 thedradhu maadhiri.</li><li><code>arr[mid] &lt; mid</code> aana left-la ellaam kooda <code>arr[j] &lt; j</code>, so <code>lo = mid + 1</code>.</li><li><code>arr[mid] &gt;= mid</code> aana candidate check panni, smallest venum so <code>hi = mid - 1</code>.</li><li>Duplicates irundha indha monotonic property break aagum, appo O(n) or skip trick venum.</li></ol>",
      code: `int fixedPoint(int[] arr) {
    int lo = 0, hi = arr.length - 1, ans = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] == mid) { ans = mid; hi = mid - 1; } // smallest venum, left-la thedu
        else if (arr[mid] < mid) lo = mid + 1;            // arr[i]-i negative, right-ku po
        else hi = mid - 1;
    }
    return ans;
}`,
      time: "O(log n)", space: "O(1)",
      followUp: "Duplicates allowed na? arr[mid] value vachu rendu side-layum range skip panni recursive search (worst O(n)).",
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
      no: 5, title: "Find Nth root of M", source: "GFG: Find Nth root of M", difficulty: "Easy", pattern: "binary search on answer + early stop", scenario: "Power compute pannum podhu overflow avoid",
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
      no: 6, title: "Find Kth Rotation", source: "GFG: Find Kth Rotation", difficulty: "Easy", pattern: "rotated array (min index)", scenario: "Ethana murai rotate aachu",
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
      no: 7, title: "Search in an almost sorted array", source: "GFG: Search in an almost sorted array", difficulty: "Medium", pattern: "modified classic BS", scenario: "Element thannoda correct position-la illa, pakkathu position-la irukkalaam",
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
      no: 8, title: "Counting elements in two arrays", source: "GFG: Counting elements in two arrays", difficulty: "Medium", pattern: "sort + upper bound per query", scenario: "Niraya queries: sort once, query O(log n)",
      companies: "Amazon",
      question: "<p>Rendu unsorted arrays <code>a</code>, <code>b</code>. <code>a</code>-la ovvoru element-kum, <code>b</code>-la adha vida chinna or equal ethana elements irukku nu list-a return pannanum.</p>",
      example: "Input: a = [1,2,3,4,7,9], b = [0,1,2,1,1,4]\nOutput: [4,5,5,6,6,6]",
      approach: "<ol><li>Brute force: ovvoru a[i]-kum full b scan, O(n·m). n, m 10<sup>5</sup> na TLE.</li><li><code>b</code>-a oru thadava sort pannu, O(m log m).</li><li>Ovvoru <code>a[i]</code>-kum <b>upper bound</b> (first index &gt; a[i]) = count of elements &lt;= a[i]. O(log m) per query.</li><li>Sorted b = [0,1,1,1,2,4]; a = 2 → upper bound index 5, so 5.</li><li>Interview point: 'preprocess once, query fast' pattern, idhu dhaan sort + binary search-oda real use.</li></ol>",
      code: `List<Integer> countLessEq(int[] a, int[] b) {
    int[] sb = b.clone();
    Arrays.sort(sb);                          // oru thadava sort
    List<Integer> res = new ArrayList<>();
    for (int x : a) {
        int lo = 0, hi = sb.length;           // first index sb[i] > x
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (sb[mid] <= x) lo = mid + 1; else hi = mid;
        }
        res.add(lo);
    }
    return res;
}`,
      time: "O((n + m) log m)", space: "O(m) for sorted copy",
      followUp: "a-vaiyum sort panna mudinja (original order venum na index-oda), two pointers-la O(n + m) after sorting.",
    },
    {
      no: 9, title: "Row with max 1s", source: "GFG: Row with max 1s", difficulty: "Medium", pattern: "BS per row / staircase", scenario: "2D matrix, ovvoru row-um sorted",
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
      no: 10, title: "Sum of Middle elements of two sorted arrays", source: "GFG: Sum of Middle elements of two sorted arrays", difficulty: "Medium", pattern: "partition binary search", scenario: "Rendu equal size sorted arrays, merge pannama middle",
      companies: "Amazon, Microsoft",
      question: "<p>Same size <code>n</code> ulla rendu sorted arrays <code>a</code>, <code>b</code>. Rendaiyum merge pannina varum <code>2n</code> size array-oda rendu <b>middle elements</b> (index n-1 and n)-oda sum return pannanum.</p>",
      example: "Input: a = [1,2,4,6,10], b = [4,5,6,9,12]\nOutput: 11\nWhy: merged = [1,2,4,4,5,6,6,9,10,12], middle = 5 + 6",
      approach: "<ol><li>Brute force: merge panni index n-1, n, O(n) time (two pointers-la O(1) space).</li><li>Optimal: left half-la exact-a <code>n</code> elements venum. <code>a</code>-la irundhu <code>cut1</code> edutha, <code>b</code>-la irundhu <code>cut2 = n - cut1</code>.</li><li>Valid partition: <code>l1 &lt;= r2 &amp;&amp; l2 &lt;= r1</code>. Appo answer = <code>max(l1, l2) + min(r1, r2)</code>.</li><li><code>l1 &gt; r2</code> aana a-la romba edutthutom, <code>hi = cut1 - 1</code>; illana <code>lo = cut1 + 1</code>.</li><li>Dry run: cut1=2 → l1=2, r1=4, cut2=3 → l2=6, r2=9. l2 &gt; r1 so lo = 3. cut1=4 → l1=6, r1=10, l2=4, r2=5: l1 &gt; r2 so hi = 3. cut1=3 → l1=4, r1=6, l2=5, r2=6 valid. 5 + 6 = 11.</li></ol>",
      code: `int sumOfMiddleElements(int[] a, int[] b) {
    int n = a.length, lo = 0, hi = n;
    while (lo <= hi) {
        int cut1 = lo + (hi - lo) / 2, cut2 = n - cut1;
        int l1 = cut1 == 0 ? Integer.MIN_VALUE : a[cut1 - 1];
        int l2 = cut2 == 0 ? Integer.MIN_VALUE : b[cut2 - 1];
        int r1 = cut1 == n ? Integer.MAX_VALUE : a[cut1];
        int r2 = cut2 == n ? Integer.MAX_VALUE : b[cut2];
        if (l1 <= r2 && l2 <= r1) return Math.max(l1, l2) + Math.min(r1, r2);
        if (l1 > r2) hi = cut1 - 1;   // a-la kammi edu
        else lo = cut1 + 1;           // a-la adhigam edu
    }
    return -1;
}`,
      time: "O(log n)", space: "O(1)",
      followUp: "Different sizes na? Chinna array-la search panni Median of Two Sorted Arrays (LeetCode 4) aagidum; next card K-th element adhoda generalisation.",
    },
    {
      no: 11, title: "K-th element of two Arrays", source: "GFG: K-th element of two Arrays", difficulty: "Medium", pattern: "partition binary search", scenario: "Rendu sorted array merge pannama kth element",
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
      no: 12, title: "Longest Increasing Subsequence", source: "GFG: Longest Increasing Subsequence", difficulty: "Medium", pattern: "patience sorting (lower bound on tails)", scenario: "DP-a binary search vachu O(n log n) aakkradhu",
      companies: "Amazon, Microsoft, Google", mustDo: true,
      question: "<p>Array kudupaanga. <b>Strictly increasing</b> subsequence-oda maximum length return pannanum (elements continuous-a irukka vendiyadhilla, order maintain pannanum).</p>",
      example: "Input: arr = [5,8,3,7,9,1]\nOutput: 3\nWhy: [5,7,9] or [5,8,9] or [3,7,9]",
      approach: "<ol><li>DP: <code>dp[i]</code> = i-la mudiyura LIS length, ovvoru j &lt; i check, O(n<sup>2</sup>). n = 10<sup>4</sup>+ aana slow.</li><li>Optimal: <code>tails[len]</code> = length <code>len+1</code> ulla increasing subsequence-oda <b>smallest possible last element</b>. Idhu eppovum sorted-a irukkum.</li><li>Ovvoru <code>x</code>-kum <code>tails</code>-la <b>lower bound</b> (first &gt;= x) thedu. End-la na append (LIS length +1), illana andha position-a <code>x</code>-aala replace (chinna tail = future-ku better chance).</li><li>Dry run [5,8,3,7,9,1]: [5] → [5,8] → [3,8] → [3,7] → [3,7,9] → [1,7,9]. Length 3.</li><li>Note: tails array actual LIS illa, length mattum correct.</li></ol>",
      code: `int longestSubsequence(int[] arr) {
    int[] tails = new int[arr.length];
    int len = 0;
    for (int x : arr) {
        int lo = 0, hi = len;                 // tails[0..len)-la first >= x
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (tails[mid] < x) lo = mid + 1; else hi = mid;
        }
        tails[lo] = x;                        // replace or append
        if (lo == len) len++;                 // pudhu length kidaichudhu
    }
    return len;
}`,
      time: "O(n log n)", space: "O(n)",
      followUp: "Non-decreasing (equal allowed) venum na lower bound-ku badhila upper bound (first &gt; x). Actual sequence venum na parent index array maintain pannunga. Russian Doll Envelopes idhe trick.",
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
      no: 14, title: "Max min Height", source: "GFG: Max min Height", difficulty: "Hard", pattern: "binary search on answer + difference array greedy", scenario: "Maximize the minimum with range updates",
      companies: "Google",
      question: "<p><code>n</code> flowers heights <code>a[]</code>, <code>k</code> days, ovvoru naalum oru thadava <code>w</code> <b>continuous</b> flowers-ku thanni oothalam (avanga height +1). <code>k</code> days apram smallest flower-oda height-a <b>maximum</b> pannanum.</p>",
      example: "Input: a = [2,3,4,5,1], k = 2, w = 2\nOutput: 2\nWhy: last 2 flowers-ku 1 day: [2,3,4,6,2]; min = 2. 3 reach panna 3 days venum",
      approach: "<ol><li>'Maximize the minimum' = binary search on answer. Range: lo = min(a), hi = min(a) + k.</li><li><code>possible(target)</code>: left to right po. Flower i current height (with waterings) &lt; target aana <code>need = target - height</code> days, i-la start panni w window-ku water. <code>i + w</code>-la effect mudiyum.</li><li>Naive-a w flowers update pannina O(n·w). <b>Difference array</b> vachu O(1) update: <code>cur += need; diff[i + w] -= need</code>.</li><li>Total days &gt; k aana false. Monotonic: target possible na chinna target-um possible, so last true venum.</li></ol>",
      code: `int maxMinHeight(int[] a, int k, int w) {
    int n = a.length;
    long lo = Integer.MAX_VALUE;
    for (int x : a) lo = Math.min(lo, x);
    long hi = lo + k, ans = lo;
    while (lo <= hi) {
        long mid = lo + (hi - lo) / 2;
        if (canReach(a, k, w, mid)) { ans = mid; lo = mid + 1; } // periya min try
        else hi = mid - 1;
    }
    return (int) ans;
}
boolean canReach(int[] a, int k, int w, long target) {
    int n = a.length;
    long[] diff = new long[n + 1];
    long cur = 0, used = 0;                  // cur = i-la active-a irukkura waterings
    for (int i = 0; i < n; i++) {
        cur += diff[i];
        long h = a[i] + cur;
        if (h < target) {
            long need = target - h;
            used += need;
            if (used > k) return false;
            cur += need;                     // i to i+w-1 varaikkum +need
            if (i + w <= n) diff[i + w] -= need;
        }
    }
    return true;
}`,
      time: "O(n log k)", space: "O(n)",
      followUp: "Idhe 'BS on answer + difference array greedy' LeetCode 2528 (Maximize the Minimum Powered City)-layum varum.",
    },
  ],
});
