/* Sorting: interview questions + GFG problem cards (Tanglish, Java). */
DSAKit.interview({
  intro: "<p>Sorting interview-la rendu vidhama varum: <b>(1)</b> merge sort / quick sort from scratch ezhudhu, stability, worst case explain pannu; <b>(2)</b> sorting-a oru pre-processing step-a use panni greedy / two pointer problem solve pannu. Ovvoru question-kum mudhalla neengale answer sollunga, apram open panni check pannunga.</p>",
  questions: [
    { q: "Merge sort-oda time and space complexity enna? Yen ella case-lum O(n log n)?", a: "<p>Array-a ovvoru level-layum paadhiya split pannrom, adhanala <b>log n levels</b>. Ovvoru level-layum ella n elements-um merge aagum, adhu <b>O(n)</b> work. Total O(n log n), input sorted-a irundhalum reverse-a irundhalum same.</p><p>Space: merge panna oru temp array venum, adhu <b>O(n)</b> + recursion stack O(log n).</p><pre class=\"kit-code\"><code>T(n) = 2T(n/2) + O(n)  =&gt;  O(n log n)</code></pre>", level: "Easy", askedBy: "Amazon" },
    { q: "Quick sort worst case eppo varum? Adha eppadi avoid pannuvom?", a: "<p>Pivot ovvoru murai-um smallest or largest element-a irundha (sorted array-la last element pivot), partition <code>n-1</code> and <code>0</code>-a split aagum. Levels n aagum, total O(n²).</p><p>Fix: <b>random pivot</b> (or median-of-three). Random pivot-la expected O(n log n), oru specific input-um consistently worst case kudukka mudiyadhu.</p><pre class=\"kit-code\"><code>int r = lo + rnd.nextInt(hi - lo + 1);\nswap(arr, r, hi);   // random element-a pivot position-ku kondu vaa</code></pre>", level: "Medium", askedBy: "Google" },
    { q: "Stable sort na enna? Edhu stable, edhu illa?", a: "<p>Equal keys-oda <b>original relative order</b> sort-ku apram-um same-a irundha adhu stable. Cinema queue maadhiri: same ticket price-la irukura rendu per, munnadi vandhavar munnadi-ye irukkanum.</p><ul><li>Stable: Bubble, Insertion, Merge, Counting, Radix, Java <code>Arrays.sort(Object[])</code> (TimSort)</li><li>Not stable: Selection, Quick, Heap, Java <code>Arrays.sort(int[])</code> (dual-pivot quicksort, but primitives-ku stability matter aagadhu)</li></ul>", level: "Easy", askedBy: "Microsoft" },
    { q: "Stability eppo real-a mukkiyam?", a: "<p>Multi-key sort pannumbodhu. Example: employees-a first name-a sort pannitu, apram department-a <b>stable</b> sort panna, ovvoru department-kulla name order maaradhu. Radix sort-um idha dhaan depend pannudhu: ovvoru digit pass-um stable-a irukkanum, illana munnadi digit order kalanjidum.</p>", level: "Medium" },
    { q: "Java-la Arrays.sort(int[]) and Arrays.sort(Integer[]) enna difference?", a: "<p><code>int[]</code> → <b>Dual-Pivot Quicksort</b>, not stable, worst case theoretically O(n²) aana practically rare. <code>Integer[]</code> / objects → <b>TimSort</b> (merge + insertion), stable, O(n log n) guaranteed, aana O(n) extra space.</p><p>Comparator venum na <code>Integer[]</code> dhaan use pannanum, <code>int[]</code>-ku comparator overload illa.</p>", level: "Medium", askedBy: "Amazon" },
    { q: "Insertion sort O(n²) dhaane, yen adha innum use pannuraanga?", a: "<p>Almost sorted array-la insertion sort <b>O(n + inversions)</b>, adhavadhu nearly O(n). Small arrays-la (n &lt; ~32) constant factor romba kammi, cache friendly. Adhanala TimSort chinna runs-ku insertion sort use pannudhu. Online-a (stream-la oru oru element-a) vara data-kum nalla irukkum.</p>", level: "Easy" },
    { q: "Comparison sort-ku O(n log n) lower bound yen?", a: "<p>n elements-ku n! possible orders. Ovvoru comparison yes/no, adhu oru binary decision tree. n! leaves irukka tree height kammiyaa <b>log₂(n!) ≈ n log n</b> venum. Adhanala compare mattum panni sort panra endha algorithm-um worst case-la n log n-ku keela poga mudiyadhu.</p>", level: "Hard", askedBy: "Google" },
    { q: "Appo O(n) sorting eppadi possible? Counting / Radix / Bucket eppo use pannuvom?", a: "<p>Indha moonum compare pannama values-oda <b>range or digits</b>-a use pannudhu, adhanala lower bound apply aagadhu.</p><ul><li><b>Counting sort</b>: values chinna range k-la (age 0..120, marks 0..100). O(n + k).</li><li><b>Radix sort</b>: fixed digit integers (phone numbers). O(d·(n + base)).</li><li><b>Bucket sort</b>: values uniform-a spread aagi irundha (0..1 floats). Average O(n).</li></ul><p>Range romba periya (10⁹) na counting sort waste, memory pogum.</p>", level: "Medium" },
    { q: "Lomuto vs Hoare partition enna difference?", a: "<p><b>Lomuto</b>: last element pivot, oru pointer <code>i</code> 'pivot-a vida chinna' region-oda end-a track pannum. Easy to write, aana swaps adhigam, duplicates neraya irundha O(n²).</p><p><b>Hoare</b>: rendu pointers rendu end-la irundhu ulla varum, wrong side-la irukka elements-a swap pannum. Swaps ~3 madangu kammi. Aana return pannra index pivot-oda final position illa, recursion <code>(lo, p)</code> and <code>(p+1, hi)</code>.</p><pre class=\"kit-code\"><code>int lomuto(int[] arr, int lo, int hi) {\n    int pivot = arr[hi], i = lo;\n    for (int j = lo; j &lt; hi; j++)\n        if (arr[j] &lt; pivot) { int t = arr[i]; arr[i] = arr[j]; arr[j] = t; i++; }\n    int t = arr[i]; arr[i] = arr[hi]; arr[hi] = t;\n    return i;\n}</code></pre>", level: "Medium", askedBy: "Microsoft" },
    { q: "Ella elements-um same-a irundha quick sort enna aagum?", a: "<p>Lomuto-la <code>arr[j] &lt; pivot</code> eppovum false, pivot kadaisi-la poi utkarum, split n-1 / 0. Adhu <b>O(n²)</b>, random pivot kooda help pannadhu!</p><p>Fix: <b>3-way partition</b> (Dutch National Flag): &lt; pivot, == pivot, &gt; pivot. Equal block-a recursion-la serkka maattom, adhanala all-equal array O(n)-la mudinjidum.</p>", level: "Hard" },
    { q: "Merge sort vs Quick sort: interview-la edha choose pannuvenga?", a: "<p><b>Quick sort</b>: in-place (O(log n) stack), cache friendly, average-la fastest. Aana worst O(n²), not stable.</p><p><b>Merge sort</b>: guaranteed O(n log n), stable, <b>linked list-ku best</b> (extra array venaam, pointer maathina podhum), external sorting (disk-la irukka huge file). Aana array-ku O(n) extra space.</p><p>Sollunga: \"Memory tight, average speed venum na quick sort; stability or guarantee venum, or linked list na merge sort.\"</p>", level: "Medium", askedBy: "Amazon" },
    { q: "Heap sort-oda nalla vishayam enna, yen practically use kammi?", a: "<p>Heap sort <b>O(n log n) worst case + O(1) space</b>, rendum guarantee panra ore common algorithm. Aana elements index i and 2i+1 maadhiri dhooram dhooram jump pannum, cache miss adhigam, not stable. Adhanala practically quick sort-a vida slow. Introsort (C++ std::sort) quick sort romba deep aana heap sort-ku switch pannum.</p>", level: "Medium" },
    { q: "Quickselect enna? Kth smallest-ku yen full sort venaam?", a: "<p>Partition pannina pivot-oda final index <code>p</code> theriyum. <code>p == k</code> na answer; <code>k &lt; p</code> na left side mattum, illana right side mattum recurse. Oru side mattum pogradhaala average <b>n + n/2 + n/4 ... = O(n)</b>. Worst O(n²) (bad pivots), random pivot vachu avoid pannalam.</p><pre class=\"kit-code\"><code>int kthSmallest(int[] arr, int k) {   // k is 1-based\n    int lo = 0, hi = arr.length - 1, target = k - 1;\n    while (lo &lt;= hi) {\n        int p = lomuto(arr, lo, hi);\n        if (p == target) return arr[p];\n        if (p &lt; target) lo = p + 1; else hi = p - 1;\n    }\n    return -1;\n}</code></pre>", level: "Medium", askedBy: "Facebook" },
    { q: "Kth largest-ku Quickselect vs Min-heap of size k: edhu better?", a: "<p>Quickselect average O(n), aana array-a modify pannum, worst O(n²). Min-heap size k: O(n log k), array touch pannadhu, <b>stream-la data vandhalum work aagum</b>. Interviewer \"data stream\" or \"memory-la full array illa\" sonna heap; \"one-shot, fastest average\" na quickselect.</p>", level: "Medium", askedBy: "Amazon" },
    { q: "Custom comparator-la `return a - b` yen dangerous?", a: "<p><code>a = Integer.MIN_VALUE, b = 1</code> na <code>a - b</code> overflow aagi positive aagidum, order thappa varum. Safe-a <code>Integer.compare(a, b)</code> use pannunga.</p><pre class=\"kit-code\"><code>Arrays.sort(pairs, (x, y) -&gt; Integer.compare(x[0], y[0]));</code></pre>", level: "Easy", askedBy: "Google" },
    { q: "\"Comparison method violates its general contract!\" error yen varum?", a: "<p>Comparator <b>transitive / consistent</b>-a illa. Example: random value return pannradhu, or a&lt;b, b&lt;c aana c&lt;a nu solradhu, or <code>compare(a,b)</code> and <code>compare(b,a)</code> opposite sign illa. TimSort idha detect panni exception podum. Ovvoru comparator-um oru total order-a irukkanum.</p>", level: "Medium" },
    { q: "Merge sort-la count inversions eppadi? Yen merge step-la dhaan count pannrom?", a: "<p>Merge pannumbodhu left half and right half rendum sorted. <code>left[i] &gt; right[j]</code> na, left-la i-la irundhu mid varai irukkira ella elements-um right[j]-a vida periyadhu. Adhanala <code>count += mid - i + 1</code> oru shot-la add pannrom. Brute force O(n²), idhu O(n log n).</p>", level: "Medium", askedBy: "Flipkart" },
    { q: "Dry run: [5, 2, 4, 1] insertion sort-la ovvoru pass-kum apram array enna?", a: "<p>Pass 1 (key = 2): 5 right-ku shift → <code>[2, 5, 4, 1]</code><br>Pass 2 (key = 4): 5 shift → <code>[2, 4, 5, 1]</code><br>Pass 3 (key = 1): 5, 4, 2 moonum shift → <code>[1, 2, 4, 5]</code><br>Total shifts = 1 + 1 + 3 = 5 = inversions count. Adhanala dhaan insertion sort O(n + inversions).</p>", level: "Easy" },
    { q: "Bubble sort-a eppadi optimize panni sorted input-la O(n) aakuvom?", a: "<p>Oru pass-la <b>oru swap-um nadakkala</b> na array already sorted, break pannidunga. Sorted input-la first pass-laye break aagum, O(n).</p><pre class=\"kit-code\"><code>boolean swapped = false;\n// inner loop-la swap aana swapped = true\nif (!swapped) break;</code></pre>", level: "Easy" },
    { q: "Linked list-a sort pannanum: edhu best, yen?", a: "<p><b>Merge sort</b>. Middle-a slow/fast pointer-la kandupidi, rendu half-a sort pannu, merge pannu. Merge-ku extra array venaam, pointers mattum maathurom, adhanala O(1) extra (recursion stack thavira). Quick sort linked list-la random access illama pivot handling kashtam; heap sort-ku index access venum.</p>", level: "Medium", askedBy: "Microsoft" },
    { q: "Sorting-a pre-processing step-a eppo use pannuvom?", a: "<p>Question-la \"pair / triplet sum\", \"overlapping intervals\", \"minimum difference\", \"greedy: earliest finish first\", \"duplicates group pannu\" maadhiri clue irundha, mudhalla sort pannina two pointer / greedy easy aagidum. Cost O(n log n), adhanala final answer O(n log n)-a vida fast aagadhu nu sollidunga. Original index venum na <code>int[]{value, index}</code> pairs-a sort pannunga.</p>", level: "Medium" },
    { q: "Huge file (100 GB), RAM 4 GB: eppadi sort pannuvenga?", a: "<p><b>External merge sort</b>. File-a 4 GB chunks-a padichu, ovvoru chunk-a memory-la sort panni disk-la run-a ezhudhu (25 runs). Apram k-way merge: ovvoru run-la irundhu chinna buffer padichu, min-heap vachu smallest-a output-ku ezhudhu. Time O(N log N), disk I/O dhaan main cost.</p>", level: "Hard", askedBy: "Google" },
    { q: "Nearly sorted array: ovvoru element-um correct position-la irundhu max k dhooram. Eppadi sort pannuvenga?", a: "<p>Size <b>k+1 min-heap</b>. First k+1 elements-a heap-la podu; ovvoru step-um heap min-a output panni next element-a add pannu. Correct element eppovum indha window-kulla dhaan irukkum. Time O(n log k), space O(k). Insertion sort-um O(n·k)-la pannum.</p>", level: "Medium", askedBy: "Amazon" },
    { q: "Selection sort-oda oru advantage sollunga.", a: "<p>Swaps <b>max n-1</b> dhaan. Write romba costly-a irukka memory-la (flash / EEPROM) idhu useful. Aana comparisons eppovum O(n²), sorted input-layum, and not stable.</p>", level: "Easy" },
    { q: "Edge cases: sort function-ku enna ellam test pannuvenga?", a: "<p>Empty array, single element, already sorted, reverse sorted, all equal, duplicates neraya, negatives, <code>Integer.MIN_VALUE / MAX_VALUE</code> (comparator overflow), even/odd length (merge mid calculation). Quick sort-ku sorted + all-equal input dhaan worst case check.</p>", level: "Easy" },
    { q: "Merge sort-la mid = (lo + hi) / 2 or lo + (hi - lo) / 2? Recursion base case enna?", a: "<p><code>lo + (hi - lo) / 2</code>, overflow safe. Base case <code>lo &gt;= hi</code> (0 or 1 element already sorted). Common bug: <code>sort(lo, mid - 1)</code> and <code>sort(mid, hi)</code> ezhudhina 2 elements-la <code>mid = lo</code> aagi infinite recursion varalam. Correct: <code>(lo, mid)</code> and <code>(mid + 1, hi)</code>.</p>", level: "Easy" },
  ],
  gfg: [
    {
      no: 1, title: "Bubble Sort", source: "GFG: Bubble Sort", difficulty: "Easy", pattern: "adjacent swap", scenario: "Basic O(n²) sort, early exit optimisation",
      question: "<p>Integer array kudukkuraanga, adha <b>bubble sort</b> use panni in-place ascending order-la sort pannanum.</p>",
      example: "Input: arr = [4, 1, 3, 9, 7]\nOutput: [1, 3, 4, 7, 9]",
      approach: "<ol><li>Ovvoru pass-layum adjacent pair <code>arr[j] &gt; arr[j+1]</code> na swap pannrom. Periya value bubble maadhiri kadaisi-ku pogum.</li><li>Pass i mudinja apram last i elements already correct, adhanala inner loop <code>n - 1 - i</code> varai mattum.</li><li>Oru pass-la swap-e illa na array sorted, break. Sorted input-la O(n).</li><li>Dry run [4,1,3,9,7]: pass 1 → [1,3,4,7,9] (swaps 4↔1, 4↔3, 9↔7); pass 2 swap illa → stop.</li></ol>",
      code: `void bubbleSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        boolean swapped = false;
        for (int j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {          // thappu order, swap pannu
                int t = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = t;
                swapped = true;
            }
        }
        if (!swapped) break;                     // swap illa na already sorted
    }
}`,
      time: "O(n²) worst, O(n) best", space: "O(1)",
    },
    {
      no: 2, title: "Selection Sort", source: "GFG: Selection Sort", difficulty: "Easy", pattern: "select minimum", scenario: "Minimum swaps-oda O(n²) sort",
      question: "<p>Array-a <b>selection sort</b> use panni sort pannanum.</p>",
      example: "Input: arr = [64, 25, 12, 22, 11]\nOutput: [11, 12, 22, 25, 64]",
      approach: "<ol><li>Position i-ku, i to n-1 range-la minimum element-oda index kandupidi.</li><li>Adha arr[i] kooda swap pannu. Ippo 0..i sorted.</li><li>Pass 1: min 11 (index 4) ↔ 64 → [11,25,12,22,64]. Pass 2: min 12 ↔ 25 → [11,12,25,22,64]...</li><li>Swaps max n-1, aana comparisons eppovum n²/2. Not stable (long-distance swap equal elements order-a maathidum).</li></ol>",
      code: `void selectionSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++)
            if (arr[j] < arr[minIdx]) minIdx = j;   // pudhu minimum
        int t = arr[i]; arr[i] = arr[minIdx]; arr[minIdx] = t;
    }
}`,
      time: "O(n²)", space: "O(1)",
    },
    {
      no: 3, title: "Insertion Sort", source: "GFG: Insertion Sort", difficulty: "Easy", pattern: "shift and insert", scenario: "Almost sorted data-ku best simple sort",
      question: "<p>Array-a <b>insertion sort</b> use panni sort pannanum.</p>",
      example: "Input: arr = [4, 1, 3, 9, 7]\nOutput: [1, 3, 4, 7, 9]",
      approach: "<ol><li>Cards kaiyila adukkura maadhiri: left part eppovum sorted.</li><li><code>key = arr[i]</code> eduthu, left-la key-a vida periya elements-a oru step right-ku shift pannu.</li><li>Gap-la key-a vaiyi.</li><li>i=1: key 1, 4 shift → [1,4,3,9,7]. i=2: key 3, 4 shift → [1,3,4,9,7]. i=4: key 7, 9 shift → [1,3,4,7,9].</li><li>Stable (<code>&gt;</code> use pannrom, <code>&gt;=</code> illa), sorted input-la O(n).</li></ol>",
      code: `void insertionSort(int[] arr) {
    int n = arr.length;
    for (int i = 1; i < n; i++) {
        int key = arr[i], j = i - 1;
        while (j >= 0 && arr[j] > key) {   // periya elements right-ku shift
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;                   // gap-la key vaiyi
    }
}`,
      time: "O(n²) worst, O(n) best", space: "O(1)",
    },
    {
      no: 4, title: "Binary Array Sorting", source: "GFG: Binary Array Sorting", difficulty: "Easy", pattern: "counting", scenario: "Values range 0/1 mattum, counting sort idea",
      question: "<p>0 and 1 mattum irukkura array-a sort pannanum. Built-in sort use pannama O(n)-la.</p>",
      example: "Input: arr = [1, 0, 1, 1, 0]\nOutput: [0, 0, 1, 1, 1]",
      approach: "<ol><li>Brute: Arrays.sort, O(n log n), waste.</li><li>Values rendu dhaan, adhanala zeros count pannu (counting sort idea).</li><li>First <code>zeros</code> positions-la 0, meedhi 1. Example: zeros = 2 → [0,0,1,1,1].</li></ol>",
      code: `void binSort(int[] arr) {
    int zeros = 0;
    for (int x : arr) if (x == 0) zeros++;
    for (int i = 0; i < arr.length; i++)
        arr[i] = i < zeros ? 0 : 1;        // first zeros places-la 0
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 5, title: "Chocolate Distribution Problem", source: "GFG: Chocolate Distribution Problem", difficulty: "Easy", pattern: "sort + fixed window", companies: "Flipkart, Amazon", mustDo: true, scenario: "Sort pannina apram closest group adjacent-a irukkum",
      question: "<p>Ovvoru packet-layum ethana chocolates irukku nu array. m students-ku ovvoru packet kudukkanum, max packet - min packet <b>minimum</b>-a irukkanum. Andha minimum difference return pannu.</p>",
      example: "Input: arr = [3, 4, 1, 9, 56, 7, 9, 12], m = 5\nOutput: 6\nWhy: sorted [1,3,4,7,9,9,12,56], window [3,4,7,9,9] -> 9 - 3 = 6",
      approach: "<ol><li>Brute: ella m-size subsets, exponential.</li><li>Sort pannina, best group eppovum <b>continuous window</b> of size m (naduvula skip panna difference adhigam dhaan aagum).</li><li>Ovvoru window i..i+m-1-ku <code>arr[i+m-1] - arr[i]</code>, minimum eduthukko.</li><li>m == 0 or m &gt; n na 0 return (GFG convention).</li></ol>",
      code: `int findMinDiff(int[] arr, int m) {
    int n = arr.length;
    if (m == 0 || m > n) return 0;
    Arrays.sort(arr);
    int best = Integer.MAX_VALUE;
    for (int i = 0; i + m - 1 < n; i++)
        best = Math.min(best, arr[i + m - 1] - arr[i]);  // window max - min
    return best;
}`,
      time: "O(n log n)", space: "O(1)",
    },
    {
      no: 6, title: "Wave Array", source: "GFG: Wave Array", difficulty: "Easy", pattern: "sort + adjacent swap", scenario: "Sorted array-la pattern create pannradhu",
      question: "<p>Sorted array kudukkuraanga. Adha wave maadhiri maathanum: <code>arr[0] &gt;= arr[1] &lt;= arr[2] &gt;= arr[3] ...</code>. Lexicographically smallest wave venum.</p>",
      example: "Input: arr = [1, 2, 3, 4, 5]\nOutput: [2, 1, 4, 3, 5]",
      approach: "<ol><li>Array already sorted, adhanala ovvoru pair (0,1), (2,3), ... swap pannina even index periyadhu aagum.</li><li>Yen work aagudhu: swap apram arr[1] = old arr[0], adhu arr[2] (old arr[2]) vida chinna dhaan, sorted order.</li><li>Odd length na last element apdiye irukkum.</li><li>Unsorted-a irundha: mudhalla sort, or O(n)-la even index-a neighbours-a vida periya aakkalam.</li></ol>",
      code: `void convertToWave(int[] arr) {
    for (int i = 0; i + 1 < arr.length; i += 2) {
        int t = arr[i]; arr[i] = arr[i + 1]; arr[i + 1] = t;   // pair swap
    }
}`,
      time: "O(n)", space: "O(1)",
      followUp: "Unsorted array-la sort pannama O(n)-la? Even index-la arr[i] &lt; arr[i-1] na swap, arr[i] &lt; arr[i+1] na swap.",
    },
    {
      no: 7, title: "Minimum Difference Pair", source: "GFG: Minimum difference pair", difficulty: "Easy", pattern: "sort + adjacent compare", scenario: "Closest pair sort pannina adjacent-a varum",
      question: "<p>Array-la endha rendu elements-kum naduvula irukka <b>minimum absolute difference</b> return pannanum.</p>",
      example: "Input: arr = [2, 4, 5, 9, 7]\nOutput: 1\nWhy: 4 and 5",
      approach: "<ol><li>Brute: ella pairs, O(n²).</li><li>Sort pannina closest pair eppovum <b>adjacent</b>-a irukkum: a &lt; b &lt; c na c - a &gt;= b - a.</li><li>Sorted [2,4,5,7,9], adjacent diffs 2,1,2,2 → 1.</li><li>Negatives + periya values-la diff overflow aagalam, long use pannunga.</li></ol>",
      code: `int minimumDifference(int[] arr) {
    Arrays.sort(arr);
    long best = Long.MAX_VALUE;
    for (int i = 1; i < arr.length; i++)
        best = Math.min(best, (long) arr[i] - arr[i - 1]);   // adjacent mattum podhum
    return (int) best;
}`,
      time: "O(n log n)", space: "O(1)",
    },
    {
      no: 8, title: "Three Way Partitioning", source: "GFG: Three way partitioning", difficulty: "Easy", pattern: "Dutch National Flag", scenario: "Quick sort 3-way partition idea",
      question: "<p>Array and range [a, b] kudukkuraanga. a-a vida chinna elements first, apram [a, b]-kulla irukkuradhu, apram b-a vida periyadhu varra maadhiri one pass-la in-place partition pannanum.</p>",
      example: "Input: arr = [1, 2, 3, 3, 4], a = 1, b = 2\nOutput: [1, 2, 3, 3, 4] (valid)\nInput: arr = [1, 4, 3, 6, 2, 1], a = 1, b = 3\nOutput: something like [1, 3, 2, 1, 6, 4]",
      approach: "<ol><li>Mooonu pointers: <code>low</code> (chinna region end), <code>mid</code> (current), <code>high</code> (periya region start).</li><li><code>arr[mid] &lt; a</code>: low kooda swap, low++ mid++.</li><li><code>arr[mid] &gt; b</code>: high kooda swap, high-- (mid++ illa, vandha element-a innum check pannanum).</li><li>Illana mid++.</li><li>Idhu dhaan quick sort-oda 3-way partition, duplicates-ku O(n²) avoid pannum.</li></ol>",
      code: `void threeWayPartition(int[] arr, int a, int b) {
    int low = 0, mid = 0, high = arr.length - 1;
    while (mid <= high) {
        if (arr[mid] < a) {
            int t = arr[low]; arr[low] = arr[mid]; arr[mid] = t;
            low++; mid++;
        } else if (arr[mid] > b) {
            int t = arr[high]; arr[high] = arr[mid]; arr[mid] = t;
            high--;                          // pudhu arr[mid]-a innum check pannanum
        } else mid++;
    }
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 9, title: "Counting Sort", source: "GFG: Counting Sort", difficulty: "Easy", pattern: "counting sort", mustDo: true, scenario: "Chinna value range-la O(n) sort",
      question: "<p>Lowercase letters mattum irukkura string-a alphabetical order-la sort pannanum, counting sort use panni.</p>",
      example: "Input: s = \"edsab\"\nOutput: \"abdes\"",
      approach: "<ol><li>Range 26 mattum, compare sort venaam.</li><li><code>count[c - 'a']++</code> ella character-kum.</li><li>a to z order-la ovvoru character-ayum count times append pannu.</li><li>Time O(n + k), k = 26. Stable version venum na prefix sum + right-to-left placement (radix sort-ku adhu dhaan venum).</li></ol>",
      code: `String countSort(String s) {
    int[] count = new int[26];
    for (char c : s.toCharArray()) count[c - 'a']++;
    StringBuilder sb = new StringBuilder();
    for (int i = 0; i < 26; i++)
        for (int k = 0; k < count[i]; k++) sb.append((char) ('a' + i));
    return sb.toString();
}`,
      time: "O(n + 26)", space: "O(26)",
    },
    {
      no: 10, title: "Heap Sort", source: "GFG: Heap Sort", difficulty: "Medium", pattern: "max-heap + heapify", mustDo: true, scenario: "Worst case O(n log n) + O(1) space",
      question: "<p>Array-a <b>heap sort</b> use panni in-place ascending order-la sort pannanum.</p>",
      example: "Input: arr = [4, 1, 3, 9, 7]\nOutput: [1, 3, 4, 7, 9]",
      approach: "<ol><li><b>Build max-heap</b>: last non-leaf <code>n/2 - 1</code> la irundhu 0 varai heapify. Idhu O(n).</li><li>Root (max) and last element swap, heap size 1 kuraiyum, root-a heapify pannu.</li><li>Repeat. Ovvoru extract O(log n), total O(n log n).</li><li>Heapify: node i, children 2i+1, 2i+2; periya child-a vida chinna na swap panni keela po.</li></ol>",
      code: `void heapSort(int[] arr) {
    int n = arr.length;
    for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);   // max-heap build
    for (int end = n - 1; end > 0; end--) {
        int t = arr[0]; arr[0] = arr[end]; arr[end] = t;        // max-a kadaisi-ku
        heapify(arr, end, 0);
    }
}
void heapify(int[] arr, int size, int i) {
    while (true) {
        int largest = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < size && arr[l] > arr[largest]) largest = l;
        if (r < size && arr[r] > arr[largest]) largest = r;
        if (largest == i) return;                              // heap property ok
        int t = arr[i]; arr[i] = arr[largest]; arr[largest] = t;
        i = largest;
    }
}`,
      time: "O(n log n)", space: "O(1)",
    },
    {
      no: 11, title: "Minimum Platforms", source: "GFG: Minimum Platforms", difficulty: "Medium", pattern: "sort + two pointers (sweep)", companies: "Amazon, Microsoft, Paytm", mustDo: true, scenario: "Intervals overlap count, arrival/departure separate-a sort",
      question: "<p>Trains-oda arrival and departure times (same day) kudukkuraanga. Endha train-um wait pannama irukka <b>minimum ethana platforms</b> venum? Arrival == departure na rendu-kum separate platform venum.</p>",
      example: "Input: arr = [900, 940, 950, 1100, 1500, 1800]\n       dep = [910, 1200, 1120, 1130, 1900, 2000]\nOutput: 3",
      approach: "<ol><li>Brute: ovvoru train-kum adhoda overlap aagura trains count, O(n²).</li><li>Arrival and departure-a <b>thani thani-a sort</b> pannu. Bus stop-la vandhavanga/ponavanga count maadhiri.</li><li>Two pointers: <code>arr[i] &lt;= dep[j]</code> na pudhu train vandhuchu, platforms++, i++. Illana oru train pochu, platforms--, j++.</li><li>Max platforms dhaan answer. Example-la 950 time-la 3 trains station-la.</li></ol>",
      code: `int findPlatform(int[] arr, int[] dep) {
    int n = arr.length;
    Arrays.sort(arr);
    Arrays.sort(dep);
    int i = 0, j = 0, cur = 0, best = 0;
    while (i < n) {
        if (arr[i] <= dep[j]) { cur++; i++; }   // train vandhuchu
        else { cur--; j++; }                    // train pochu
        best = Math.max(best, cur);
    }
    return best;
}`,
      time: "O(n log n)", space: "O(1)",
    },
    {
      no: 12, title: "Sorting Elements of an Array by Frequency", source: "GFG: Sorting Elements of an Array by Frequency", difficulty: "Medium", pattern: "custom comparator", companies: "Amazon, Zoho", scenario: "Two-key comparator (frequency desc, value asc)",
      question: "<p>Integer array-a frequency <b>decreasing</b> order-la sort pannanum. Frequency same na chinna number first.</p>",
      example: "Input: arr = [5, 5, 4, 6, 4]\nOutput: [4, 4, 5, 5, 6]\nWhy: 4 and 5 rendum 2 times, 4 chinna adhanala first",
      approach: "<ol><li>HashMap-la frequency count.</li><li><code>Integer[]</code>-a comparator vachu sort: freq different na freq desc, illana value asc.</li><li>Comparator-la subtraction venaam, <code>Integer.compare</code> use pannu (overflow safe).</li><li>Bucket sort alternative: freq index-la list, O(n) + ovvoru bucket sort.</li></ol>",
      code: `ArrayList<Integer> sortByFreq(int[] arr) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int x : arr) freq.merge(x, 1, Integer::sum);
    Integer[] boxed = new Integer[arr.length];
    for (int i = 0; i < arr.length; i++) boxed[i] = arr[i];
    Arrays.sort(boxed, (a, b) -> {
        int fa = freq.get(a), fb = freq.get(b);
        if (fa != fb) return Integer.compare(fb, fa);   // adhiga freq first
        return Integer.compare(a, b);                   // tie na chinna value first
    });
    return new ArrayList<>(Arrays.asList(boxed));
}`,
      time: "O(n log n)", space: "O(n)",
    },
    {
      no: 13, title: "Minimum Swaps to Sort", source: "GFG: Minimum Swaps to Sort", difficulty: "Medium", pattern: "sort with index + cycle detection", companies: "Amazon, Microsoft", mustDo: true, scenario: "Original index track panni sort pannradhu",
      question: "<p>Distinct elements irukkura array-a ascending order-ku kondu vara <b>minimum ethana swaps</b> venum (endha rendu elements-um swap pannalam)?</p>",
      example: "Input: arr = [2, 8, 5, 4]\nOutput: 1\nWhy: 8 and 4 swap -> [2, 4, 5, 8]",
      approach: "<ol><li>(value, original index) pairs-a value-a sort pannu. Ippo sorted position i-la irukka element original-a <code>idx[i]</code>-la irundhuchu.</li><li>i → idx[i] oru graph; adhu cycles-a split aagum.</li><li>Size L cycle-a sari panna <b>L - 1 swaps</b>. Answer = sum(L - 1).</li><li>Example: sorted [2,4,5,8], idx = [0,3,2,1]. Cycle 1→3→1 size 2 → 1 swap. Mathadhu self loops.</li></ol>",
      code: `int minSwaps(int[] arr) {
    int n = arr.length;
    int[][] pairs = new int[n][2];
    for (int i = 0; i < n; i++) { pairs[i][0] = arr[i]; pairs[i][1] = i; }
    Arrays.sort(pairs, (x, y) -> Integer.compare(x[0], y[0]));
    boolean[] seen = new boolean[n];
    int swaps = 0;
    for (int i = 0; i < n; i++) {
        if (seen[i] || pairs[i][1] == i) continue;    // already correct place
        int len = 0, j = i;
        while (!seen[j]) { seen[j] = true; j = pairs[j][1]; len++; }
        swaps += len - 1;                             // cycle size L -> L-1 swaps
    }
    return swaps;
}`,
      time: "O(n log n)", space: "O(n)",
    },
    {
      no: 14, title: "Nuts and Bolts Problem", source: "GFG: Nuts and Bolts Problem", difficulty: "Medium", pattern: "quick sort partition (cross pivot)", companies: "Amazon, Flipkart", scenario: "Partition idea without same-type comparison",
      question: "<p>n nuts and n bolts, characters-a kudukkuraanga (<code>! # $ % &amp; * @ ^ ~</code>). Nut-a nut kooda, bolt-a bolt kooda compare panna koodadhu; nut-a bolt kooda mattum. Rendu array-ayum same order-la match pannanum (GFG order = ASCII order).</p>",
      example: "Input: nuts = [@, %, $, #, ^], bolts = [%, @, #, $, ^]\nOutput: nuts = [#, $, %, @, ^], bolts = [#, $, %, @, ^]",
      approach: "<ol><li>Brute: ovvoru nut-kum ella bolts-um try, O(n²).</li><li>Quick sort trick: bolts-la last bolt-a pivot-a vachu <b>nuts-a partition</b> pannu. Matching nut-oda final index p kidaikkum.</li><li>Andha nut <code>nuts[p]</code>-a pivot-a vachu <b>bolts-a partition</b> pannu, matching bolt-um p-la vandhidum.</li><li>Left (lo, p-1) and right (p+1, hi) recurse. Average O(n log n).</li><li>Partition-la pivot-ku equal element kandaa adha hi-ku move panni, j-- panni andha position-a re-check pannrom.</li></ol>",
      code: `void matchPairs(int n, char[] nuts, char[] bolts) {
    match(nuts, bolts, 0, n - 1);
}
void match(char[] nuts, char[] bolts, int lo, int hi) {
    if (lo >= hi) return;
    int p = partition(nuts, lo, hi, bolts[hi]);   // bolt vachu nuts partition
    partition(bolts, lo, hi, nuts[p]);            // adhe nut vachu bolts partition
    match(nuts, bolts, lo, p - 1);
    match(nuts, bolts, p + 1, hi);
}
int partition(char[] arr, int lo, int hi, char pivot) {
    int i = lo;
    for (int j = lo; j < hi; j++) {
        if (arr[j] < pivot) {
            char t = arr[i]; arr[i] = arr[j]; arr[j] = t; i++;
        } else if (arr[j] == pivot) {
            char t = arr[j]; arr[j] = arr[hi]; arr[hi] = t;  // match-a kadaisi-ku
            j--;                                              // vandha element-a re-check
        }
    }
    char t = arr[i]; arr[i] = arr[hi]; arr[hi] = t;
    return i;
}`,
      time: "O(n log n) average, O(n²) worst", space: "O(log n)",
    },
    {
      no: 15, title: "Count Inversions", source: "GFG: Count Inversions", difficulty: "Medium", pattern: "merge sort counting", companies: "Amazon, Microsoft, Flipkart, Adobe", mustDo: true, scenario: "Merge step-la pairs count pannradhu",
      question: "<p>Inversion = <code>i &lt; j</code> and <code>arr[i] &gt; arr[j]</code>. Array-la total inversions count pannanum. n up to 10⁵, answer long-a irukkalam.</p>",
      example: "Input: arr = [2, 4, 1, 3, 5]\nOutput: 3\nWhy: (2,1), (4,1), (4,3)",
      approach: "<ol><li>Brute: ella pairs check, O(n²), 10⁵-ku TLE.</li><li>Merge sort: left half and right half sorted. Merge-la <code>arr[i] &gt; arr[j]</code> (i left, j right) na left-la i..mid ellam arr[j]-a vida periyadhu, <code>count += mid - i + 1</code>.</li><li>Equal values inversion illa, adhanala <code>&lt;=</code> na left-la irundhu eduthukko.</li><li>Answer n(n-1)/2 varai pogum, <b>long</b> use pannunga.</li></ol>",
      code: `long inversionCount(int[] arr) {
    int[] tmp = new int[arr.length];
    return sortCount(arr, tmp, 0, arr.length - 1);
}
long sortCount(int[] arr, int[] tmp, int lo, int hi) {
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    long cnt = sortCount(arr, tmp, lo, mid) + sortCount(arr, tmp, mid + 1, hi);
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
        if (arr[i] <= arr[j]) tmp[k++] = arr[i++];
        else { cnt += mid - i + 1; tmp[k++] = arr[j++]; }   // left meedhi ellam periyadhu
    }
    while (i <= mid) tmp[k++] = arr[i++];
    while (j <= hi) tmp[k++] = arr[j++];
    for (k = lo; k <= hi; k++) arr[k] = tmp[k];
    return cnt;
}`,
      time: "O(n log n)", space: "O(n)",
    },
    {
      no: 16, title: "Merge Without Extra Space", source: "GFG: Merge Without Extra Space", difficulty: "Hard", pattern: "gap method (shell sort idea)", companies: "Amazon, Microsoft, Goldman Sachs", mustDo: true, scenario: "Rendu sorted arrays-a O(1) extra space-la merge",
      question: "<p>Rendu sorted arrays <code>a</code> (size n) and <code>b</code> (size m). Extra space illama merge pannanum: final-a a-la first n smallest elements sorted-a, b-la meedhi sorted-a irukkanum.</p>",
      example: "Input: a = [1, 3, 5, 7], b = [0, 2, 6, 8, 9]\nOutput: a = [0, 1, 2, 3], b = [5, 6, 7, 8, 9]",
      approach: "<ol><li>Brute: third array-la merge panni thirumba copy, O(n+m) space, allowed illa.</li><li>Rendu arrays-um oru virtual array (n+m) maadhiri yosinga. index k &lt; n na a[k], illana b[k-n].</li><li><b>Gap method</b>: gap = ceil((n+m)/2). i, i+gap compare, thappu order na swap. Gap-a ceil(gap/2) aakki repeat, gap 1 mudinja stop.</li><li>Shell sort maadhiri: periya gap dhooram irukka elements-a seekiram correct side-ku kondu varum.</li><li>Time O((n+m) log(n+m)), space O(1).</li></ol>",
      code: `void mergeArrays(int[] a, int[] b) {
    int n = a.length, m = b.length, total = n + m;
    int gap = (total + 1) / 2;
    while (gap > 0) {
        for (int i = 0, j = gap; j < total; i++, j++) {
            if (get(a, b, i) > get(a, b, j)) {           // thappu order, swap
                int t = get(a, b, i);
                set(a, b, i, get(a, b, j));
                set(a, b, j, t);
            }
        }
        if (gap == 1) break;
        gap = (gap + 1) / 2;                            // ceil(gap / 2)
    }
}
int get(int[] a, int[] b, int k) { return k < a.length ? a[k] : b[k - a.length]; }
void set(int[] a, int[] b, int k, int v) { if (k < a.length) a[k] = v; else b[k - a.length] = v; }`,
      time: "O((n+m) log(n+m))", space: "O(1)",
      followUp: "Simpler O(1) approach: a-oda end and b-oda start compare panni swap (a[n-1-i] &gt; b[i] na swap), apram rendaiyum thani-a sort. O((n+m) log(n+m)).",
    },
  ],
});
