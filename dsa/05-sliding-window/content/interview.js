/* Sliding Window: interview questions + GeeksforGeeks practice cards */
DSAKit.interview({
  intro: "<p>Sliding window question-la interviewer code mattum paakka maattaanga: <b>yen window valid</b>, <b>eppo shrink pannrom</b>, <b>yen O(n)</b> nu neenga aloud-a explain pannanum. Ovvoru question-kum mudhalla neengale answer sollunga, apram open panni check pannunga. Kadaisila irukura GFG problems ellam README LeetCode list-la illadha classics, practice-ku.</p>",
  questions: [
    {
      q: "Sliding window na enna? Oru line-la sollunga.",
      a: "<p>Contiguous subarray / substring-a oru <b>jannal (window)</b> maadhiri vachu, right side-la oru element add panni, left side-la oru element remove panni, previous window-oda result-a reuse pannradhu. Adhanala ovvoru window-kum fresh-a sum / count calculate panna vendiyadhu illa.</p><p>Analogy: train jannal vazhiya paakkum podhu, puthu scene right-la varudhu, pazhaya scene left-la poyidum. Full view-a thirumba paakka vendaam.</p>",
      level: "Easy",
    },
    {
      q: "Question-la endha clues paatha sliding window nu kandupidikkalam?",
      a: "<ul><li><b>Contiguous</b> subarray / substring (subsequence illa).</li><li>\"Longest / shortest / count / max sum\" with oru condition.</li><li>Size k fixed-a kudutha (fixed window).</li><li>Condition monotonic: window perusaanaa \"invalid\" aagi, chinnadhaanaa thirumba \"valid\" aagudhu (positive numbers sum, distinct count, char frequency).</li></ul><p>Subsequence nu sonna, or negatives-oda exact sum kettaa, window illa: DP or prefix sum yosinga.</p>",
      level: "Easy",
    },
    {
      q: "Fixed window vs variable window: enna difference?",
      a: "<p><b>Fixed:</b> size k already theriyum. Right-a add pannrom, <code>right &gt;= k</code> aana <code>arr[right - k]</code>-a remove pannrom. Left pointer thaniya thevai illa.</p><p><b>Variable:</b> size theriyadhu. Right-a expand pannrom, window invalid aana <code>while</code> loop-la left-a shrink pannrom, valid aanadhum answer update.</p><pre class=\"kit-code\"><code>int left = 0;\nfor (int right = 0; right &lt; n; right++) {\n    add(arr[right]);\n    while (invalid()) { remove(arr[left]); left++; }\n    best = Math.max(best, right - left + 1);\n}</code></pre>",
      level: "Easy",
    },
    {
      q: "Nested loop (for + while) irukku, appo yen O(n²) illa, O(n)?",
      a: "<p>Amortized analysis. <code>right</code> 0 to n-1 varaikkum oru thadava mattum move aagudhu. <code>left</code>-um 0 to n varaikkum <b>munnaadi mattum</b> pogum, pinnaadi varave varaadhu. So total left moves ≤ n. Rendu pointer-um serthu max 2n steps, adhanala O(n).</p><p>Ovvoru element-um window-kulla oru thadava varum, oru thadava veliya pogum. Idha interview-la sonna interviewer happy.</p>",
      level: "Medium",
      askedBy: "Google",
    },
    {
      q: "Shrink pannum podhu 'if' podalaama, 'while' venuma?",
      a: "<p><b>while</b> dhaan venum. Oru puthu element add pannumbodhu window pala step invalid aagalam (example: sum target-a romba thaandidum). <code>if</code> potta oru element mattum remove aagum, window innum invalid-a irukkum, apram wrong answer update aagum.</p><p>Exception: \"longest window\" type-la window size-a kuraikkaama slide pannra trick (Character Replacement-la) <code>if</code> work aagum, yena answer chinnadhaaga thevai illa. Aana adha explain panna theriyalana <code>while</code> podunga.</p>",
      level: "Easy",
    },
    {
      q: "Answer update shrink-ku munnaadiya, apram-a?",
      a: "<p>Question type-a poruthu:</p><ul><li><b>Longest valid window:</b> shrink <b>apram</b> update (window valid aana appuram dhaan length edukkalam).</li><li><b>Shortest valid window:</b> shrink loop-<b>kulla</b> update (valid-a irukkum varaikkum length edu, apram left-a move pannu).</li></ul><pre class=\"kit-code\"><code>// shortest: sum &gt;= target\nwhile (sum &gt;= target) {\n    best = Math.min(best, right - left + 1); // valid-a irukkum podhe edu\n    sum -= arr[left++];\n}</code></pre><p>Common bug: invalid window-oda length-a answer-a pottuduvaanga.</p>",
      level: "Medium",
    },
    {
      q: "Array-la negative numbers irundha sliding window yen fail aagum?",
      a: "<p>Window logic oru assumption-la ninnu irukku: right-a expand panna sum <b>increase</b>, left-a shrink panna sum <b>decrease</b>. Negatives irundha idhu udanjidum. Sum target-a vida jaasthi-nu left-a move pannalaam, aana adutha negative vandhu sum kuraiyalam, apram correct window miss aagidum.</p><p>Example: arr = [2, -1, 2], target sum = 3. Window approach full array-a miss pannalam. Fix: <b>prefix sum + HashMap</b>: <code>sum - k</code> munnaadi vandhirukka nu check pannu, O(n).</p>",
      level: "Medium",
      askedBy: "Amazon",
    },
    {
      q: "Subarray sum equals K (negatives allowed): window-ku badhila enna use pannuvinga?",
      a: "<p>Prefix sum + HashMap. <code>prefix[j] - prefix[i] = k</code> aana i+1..j oru answer. So ovvoru step-layum <code>sum - k</code> evlo thadava vandhirukku nu map-la paakrom.</p><pre class=\"kit-code\"><code>int subarraySum(int[] arr, int k) {\n    Map&lt;Integer, Integer&gt; freq = new HashMap&lt;&gt;();\n    freq.put(0, 1); // empty prefix\n    int sum = 0, count = 0;\n    for (int x : arr) {\n        sum += x;\n        count += freq.getOrDefault(sum - k, 0);\n        freq.merge(sum, 1, Integer::sum);\n    }\n    return count;\n}</code></pre><p><code>freq.put(0, 1)</code> marandha index 0-la start aagura subarrays miss aagum.</p>",
      level: "Medium",
      askedBy: "Microsoft",
    },
    {
      q: "'Exactly K' count-a 'at most K' vachu eppadi kandupidikkalam? Yen direct-a mudiyadhu?",
      a: "<p>\"Exactly K distinct\" condition monotonic illa: window shrink pannum podhu distinct K-la irundhu K-1-ku poyidum, appo count pannra window-a skip pannidrom. Aana \"at most K\" monotonic, easy-a count pannalam: ovvoru right-kum <code>right - left + 1</code> valid subarrays.</p><p>So <b>exactly(K) = atMost(K) - atMost(K - 1)</b>.</p><pre class=\"kit-code\"><code>int atMost(int[] arr, int k) {\n    Map&lt;Integer, Integer&gt; freq = new HashMap&lt;&gt;();\n    int left = 0, count = 0;\n    for (int right = 0; right &lt; arr.length; right++) {\n        freq.merge(arr[right], 1, Integer::sum);\n        while (freq.size() &gt; k) {\n            if (freq.merge(arr[left], -1, Integer::sum) == 0) freq.remove(arr[left]);\n            left++;\n        }\n        count += right - left + 1; // right-la mudiyura ella valid subarrays\n    }\n    return count;\n}</code></pre>",
      level: "Hard",
      askedBy: "Amazon",
    },
    {
      q: "Count pannum podhu 'count += right - left + 1' yen?",
      a: "<p>[left, right] valid-na, adhoda ella suffix-um valid (at-most condition-la chinna window-um valid). Right-la mudiyura suffixes: [right..right], [right-1..right], ..., [left..right] = <b>right - left + 1</b> subarrays. Ovvoru right-kum puthusa mudiyura subarrays mattum count pannrom, adhanala duplicate count aagadhu.</p><p>Dry run: [1,2,3], ella window-um valid → 1 + 2 + 3 = 6 subarrays. Correct.</p>",
      level: "Medium",
    },
    {
      q: "Sliding window maximum-ku heap use pannalaama? Deque yen better?",
      a: "<p>Max-heap use pannalam, aana window-la irundhu veliya pona element-a heap-la irundhu remove panna O(k) aagum, illana lazy deletion venum (index store panni top stale-a irundha pop). Lazy heap: O(n log n).</p><p><b>Monotonic deque:</b> index-a decreasing value order-la vachukrom. Puthu element vandha, adha vida chinna values-a back-la irundhu pop (avanga inimel max aagave mudiyadhu). Front window-ku veliya pona poll. Ovvoru index-um oru thadava push, oru thadava pop → O(n).</p><pre class=\"kit-code\"><code>while (!dq.isEmpty() &amp;&amp; arr[dq.peekLast()] &lt;= arr[right]) dq.pollLast();\ndq.addLast(right);\nif (dq.peekFirst() &lt;= right - k) dq.pollFirst();\nif (right &gt;= k - 1) res[right - k + 1] = arr[dq.peekFirst()];</code></pre>",
      level: "Hard",
      askedBy: "Google",
    },
    {
      q: "Deque-la value store pannanuma, index store pannanuma?",
      a: "<p><b>Index</b> store pannunga. Front element window-ku veliya poyiducha nu check panna <code>dq.peekFirst() &lt;= right - k</code> venum, adhukku index thevai. Value mattum vachaa duplicates irukkum podhu edhu pochu nu theriyadhu. Value venumna <code>arr[index]</code> eduthukkalam.</p>",
      level: "Medium",
    },
    {
      q: "Longest substring without repeating characters: HashSet vs last-index map, edhu better?",
      a: "<p><b>HashSet:</b> duplicate vandha, adhu poga varaikkum left-a oru oru step-a move pannrom. Still O(n), aana 2n steps.</p><p><b>Last index map / int[128]:</b> duplicate vandha left-a direct-a <code>lastSeen + 1</code>-ku jump. Aana <code>Math.max</code> marakkadheenga, illana left pinnaadi poyidum:</p><pre class=\"kit-code\"><code>int lengthOfLongest(String s) {\n    int[] last = new int[128];\n    Arrays.fill(last, -1);\n    int left = 0, best = 0;\n    for (int right = 0; right &lt; s.length(); right++) {\n        char c = s.charAt(right);\n        left = Math.max(left, last[c] + 1); // pinnaadi poga koodadhu\n        last[c] = right;\n        best = Math.max(best, right - left + 1);\n    }\n    return best;\n}</code></pre><p>Dry run \"abba\": right=3-la 'a' last = 0, Math.max illana left 2-la irundhu 1-ku poyidum, wrong.</p>",
      level: "Medium",
      askedBy: "Amazon",
    },
    {
      q: "Character Replacement-la maxFreq-a shrink pannum podhu yen update pannama vidrom?",
      a: "<p>Condition: <code>windowLen - maxFreq &gt; k</code> aana invalid. Shrink pannum podhu maxFreq kuraiyalam, aana adha update pannala. Yen? Namakku <b>longest</b> answer mattum venum. Answer increase aaganumna maxFreq idhuvara paatha max-a vida <b>perusaa</b> aaganum. So stale (perusaana) maxFreq vachaa window size kuraiyaadhu, wrong answer varaadhu, aana window \"slide\" mattum aagum.</p><p>Idha explain panna mudiyalana, safe-a 26 letters-la max recompute pannunga: O(26·n), still linear.</p>",
      level: "Hard",
      askedBy: "Google",
    },
    {
      q: "Minimum Window Substring-la 'formed' / 'matched' counter yen? Map compare panna enna?",
      a: "<p>Ovvoru step-la rendu map-a compare panna O(26) or O(charset) cost. Adha thavirkka <code>need</code> counter vachukrom: oru char-oda window count required count-a reach aana <code>matched++</code>. <code>matched == required distinct chars</code> aana window valid. Remove pannum podhu count required-a vida keezha pona <code>matched--</code>. Ovvoru step-um O(1).</p><pre class=\"kit-code\"><code>if (++win[c] == need[c]) matched++;      // add\nif (win[d]-- == need[d]) matched--;      // remove, required-la irundhu keezha pochu</code></pre>",
      level: "Hard",
      askedBy: "Meta",
    },
    {
      q: "Edge cases enna ellam check pannanum?",
      a: "<ul><li>Empty array / empty string → 0 or -1 (question sollura maadhiri).</li><li><code>k &gt; n</code> → fixed window form aagave aagadhu, handle pannunga.</li><li><code>k == 0</code> or <code>k == 1</code> (product &lt; k-la k ≤ 1 na answer 0).</li><li>Ella elements same (duplicates) → distinct count 1.</li><li>Negatives / zeros → window logic valid-a nu yosinga.</li><li>Sum overflow → <code>long</code> use pannunga.</li><li>Valid window illave illa → <code>Integer.MAX_VALUE</code>-a return pannama 0 / -1 convert pannunga.</li></ul>",
      level: "Easy",
    },
    {
      q: "Dry run: arr = [2, 1, 5, 1, 3, 2], k = 3. Max sum window enna? Ovvoru step-la sum enna?",
      a: "<p>First window [2,1,5] sum = 8. Slide:</p><ul><li>right=3: +1 -2 → sum 8 → 7 ([1,5,1])</li><li>right=4: +3 -1 → sum 7 → 9 ([5,1,3]), best 8 → 9</li><li>right=5: +2 -5 → sum 9 → 6 ([1,3,2])</li></ul><p>Answer <b>9</b>. Brute force-la ovvoru window-kum k additions = O(n·k); window-la ovvoru step-kum oru add, oru subtract = O(n).</p>",
      level: "Easy",
    },
    {
      q: "Output predict pannunga: indha code-la enna bug?",
      a: "<pre class=\"kit-code\"><code>int minLen(int[] arr, int target) {\n    int left = 0, sum = 0, best = Integer.MAX_VALUE;\n    for (int right = 0; right &lt; arr.length; right++) {\n        sum += arr[right];\n        if (sum &gt;= target) {\n            best = Math.min(best, right - left + 1);\n            sum -= arr[left++];\n        }\n    }\n    return best;\n}</code></pre><p>Rendu bug: (1) <code>if</code> irukku, <code>while</code> venum. arr = [1,1,1,10], target 10: right=3-la sum 13, oru step mattum shrink aagi [1,1,10] len 3 edukkum, aana answer [10] len 1. (2) Valid window illana <code>Integer.MAX_VALUE</code> return aagum, 0 return pannanum.</p>",
      level: "Medium",
    },
    {
      q: "Two pointers vs sliding window: same dhaana?",
      a: "<p>Sliding window two pointers-oda oru special case. <b>Sliding window:</b> rendu pointer-um same direction-la pogum, naduvula irukura <b>ella elements</b>-um (window state) namakku mukkiyam. <b>Opposite two pointers</b> (sorted array-la pair sum, container with most water): onnu start-la, onnu end-la, naduvula pakkam vara; naduvula irukura elements-oda state maintain pannradhu illa.</p>",
      level: "Easy",
    },
    {
      q: "Data stream-a vandha (full array illa), window max / average eppadi?",
      a: "<p>Kadaisi k elements-a <code>ArrayDeque</code>-la vachukonga. Puthu value vandha <code>addLast</code>, size k-a thaandina <code>pollFirst</code> panni sum-la irundhu kazhichudunga. Average O(1). Max venumna adhe monotonic deque, but index badhila (value, arrival-number) store pannunga.</p><pre class=\"kit-code\"><code>class MovingAverage {\n    Deque&lt;Integer&gt; q = new ArrayDeque&lt;&gt;();\n    int size; long sum = 0;\n    MovingAverage(int size) { this.size = size; }\n    double next(int val) {\n        q.addLast(val); sum += val;\n        if (q.size() &gt; size) sum -= q.pollFirst(); // pazhaya value veliya\n        return (double) sum / q.size();\n    }\n}</code></pre>",
      level: "Medium",
      askedBy: "Google",
    },
    {
      q: "Rate limiter (oru user-ku 1 minute-la max 100 requests) design pannunga, sliding window vachu.",
      a: "<p><b>Sliding window log:</b> ovvoru user-kum request timestamps-a oru Deque-la vachukrom. Puthu request vandha, <code>now - 60s</code>-ku munnaadi irukura timestamps-a front-la irundhu poll pannrom (window-ku veliya). Apram size &lt; 100 aana allow panni add pannrom, illana reject.</p><pre class=\"kit-code\"><code>boolean allow(Deque&lt;Long&gt; log, long now, long windowMs, int limit) {\n    while (!log.isEmpty() &amp;&amp; log.peekFirst() &lt;= now - windowMs) log.pollFirst();\n    if (log.size() &gt;= limit) return false;\n    log.addLast(now);\n    return true;\n}</code></pre><p>Memory kammi venumna <b>sliding window counter</b>: current minute count + previous minute count × overlap fraction. Approximate aana O(1) memory.</p>",
      level: "Hard",
      askedBy: "Atlassian",
    },
    {
      q: "Circular array-la window eppadi handle pannuvinga?",
      a: "<p>Rendu vazhi: (1) index-a <code>% n</code> pannunga, right-a <code>n + k - 1</code> varaikkum odavidunga. (2) Array-a double pannunga (arr + arr). Example: \"Maximum Points You Can Obtain from Cards\" mathiri edges-la irundhu edukkura question-la, <b>complement</b> trick: naduvula <code>n - k</code> size window-oda <b>minimum</b> sum kandupidichu total-la irundhu kazhichudunga.</p>",
      level: "Medium",
    },
    {
      q: "Window state-ku HashMap vs int[26] array: edhu use pannuvinga?",
      a: "<p>Input lowercase letters mattum na <code>int[26]</code>: fast, no boxing, O(1) space (fixed 26). ASCII na <code>int[128]</code> / <code>int[256]</code>. Integers or unicode na <code>HashMap</code>. HashMap-la distinct count venumna <code>freq.size()</code> use pannalam, aana count 0 aana <code>remove</code> pannanum, illana size thappa varum.</p>",
      level: "Easy",
    },
    {
      q: "Space complexity enna? Window-la ella elements-um store pannrom-a?",
      a: "<p>Sum / count mattum na O(1). Frequency map na O(distinct chars in window), alphabet fixed-a irundha O(1) (26). Monotonic deque O(k). Output list O(n - k + 1), adhu usually extra space-la count pannradhu illa nu sollunga.</p>",
      level: "Easy",
    },
    {
      q: "Largest subarray with sum ≤ K, numbers positive. Brute force-la irundhu optimal varaikkum explain pannunga.",
      a: "<p><b>Brute:</b> ella (i, j) pair, sum calculate: O(n²) (prefix sum vachu). <b>Better:</b> prefix sum sorted (positives-la increasing), ovvoru j-kum binary search: O(n log n). <b>Optimal:</b> sliding window: sum &gt; K aana left shrink, apram <code>best = max(best, right - left + 1)</code>: O(n), O(1).</p><p>Interview-la indha 3 step journey sollunga, interviewer optimization thinking-a paakkuraanga.</p>",
      level: "Medium",
      askedBy: "Flipkart",
    },
    {
      q: "Permutation in String-la fixed window yen, variable illa?",
      a: "<p>Permutation-oda length = pattern length (m). So window size exactly m. Fixed window m slide panni, ovvoru step-la 26 counts compare (O(26)) or matched counter (O(1)). Total O(n). Variable window thevai illa, yena length change aagave aagadhu.</p>",
      level: "Medium",
      askedBy: "Microsoft",
    },
  ],
  gfg: [
    {
      no: 1, title: "First negative in every window of size k", source: "GFG: First negative in every window of size k", difficulty: "Easy",
      pattern: "fixed window + queue", scenario: "Window-la first element tracking (queue)",
      question: "<p>Array <code>arr</code> and <code>k</code> kudupaanga. Ovvoru size k window-kum, adhula first negative number enna nu sollanum. Negative illana 0.</p>",
      example: "Input: arr = [-8, 2, 3, -6, 10], k = 2\nOutput: [-8, 0, -6, -6]\nWhy: [-8,2] → -8, [2,3] → 0, [3,-6] → -6, [-6,10] → -6",
      approach: "<ol><li>Brute: ovvoru window-kum k elements scan, O(n·k).</li><li>Optimal: negative numbers-oda <b>index</b>-a oru queue-la podunga (order maintain aagum).</li><li>Window [right-k+1, right] form aana, front index window-ku veliya irundha (<code>&lt;= right - k</code>) poll pannunga.</li><li>Front irundha adhu dhaan first negative, illana 0.</li></ol>",
      code: `List<Integer> firstNegInt(int[] arr, int k) {
    List<Integer> res = new ArrayList<>();
    Deque<Integer> negs = new ArrayDeque<>(); // window-la irukura negative index-kal
    for (int right = 0; right < arr.length; right++) {
        if (arr[right] < 0) negs.addLast(right);
        if (right >= k - 1) {
            // window-ku veliya pona index-a remove pannu
            while (!negs.isEmpty() && negs.peekFirst() <= right - k) negs.pollFirst();
            res.add(negs.isEmpty() ? 0 : arr[negs.peekFirst()]);
        }
    }
    return res;
}`,
      time: "O(n)", space: "O(k)",
    },
    {
      no: 2, title: "Chocolate Distribution Problem", source: "GFG: Chocolate Distribution Problem", difficulty: "Easy",
      pattern: "sort + fixed window", scenario: "Sort panna apram fixed window",
      question: "<p>Ovvoru packet-la evlo chocolates irukku nu array kudupaanga. <code>m</code> students-ku ovvoruthar-kum oru packet. Kudukkura packets-la max - min difference minimum aaganum. Adha return pannanum.</p>",
      example: "Input: arr = [3, 4, 1, 9, 56, 7, 9, 12], m = 5\nOutput: 6\nWhy: sorted [1,3,4,7,9,9,12,56], window [3,4,7,9,9] → 9 - 3 = 6",
      approach: "<ol><li>Sort pannitta, best m packets eppovum <b>adjacent</b>-a irukkum (naduvula oru packet skip panna difference kuraiyaadhu).</li><li>Size m window slide pannunga: difference = <code>arr[left + m - 1] - arr[left]</code>.</li><li>Minimum edunga. m == 0 or empty na 0.</li></ol>",
      code: `int findMinDiff(int[] arr, int m) {
    int n = arr.length;
    if (m == 0 || n == 0 || m > n) return 0;
    Arrays.sort(arr);
    int best = Integer.MAX_VALUE;
    for (int left = 0; left + m - 1 < n; left++) {
        // window [left, left+m-1]: last - first dhaan difference
        best = Math.min(best, arr[left + m - 1] - arr[left]);
    }
    return best;
}`,
      time: "O(n log n)", space: "O(1)",
    },
    {
      no: 3, title: "Smallest window containing 0, 1 and 2", source: "GFG: Smallest window containing 0, 1 and 2", difficulty: "Easy",
      pattern: "variable window, shortest", scenario: "Shortest valid window (count array)",
      question: "<p>'0', '1', '2' mattum irukura string kudupaanga. Moonu character-um irukura smallest substring length return pannanum. Illana -1.</p>",
      example: "Input: s = \"10212\"\nOutput: 3\nWhy: \"102\" or \"021\" or \"212\"? \"212\"-la 0 illa; \"102\" length 3",
      approach: "<ol><li><code>int[3] cnt</code> window counts.</li><li>Right-a add pannunga. Moonu count-um &gt; 0 aana window valid.</li><li>Valid-a irukkum varaikkum (<b>while</b>) length-a answer-la update panni left-a shrink pannunga.</li><li>Shortest type, so update shrink loop-kulla.</li></ol>",
      code: `int smallestSubstring(String s) {
    int[] cnt = new int[3];
    int left = 0, best = Integer.MAX_VALUE;
    for (int right = 0; right < s.length(); right++) {
        cnt[s.charAt(right) - '0']++;
        while (cnt[0] > 0 && cnt[1] > 0 && cnt[2] > 0) {
            best = Math.min(best, right - left + 1); // valid-a irukkum podhe edu
            cnt[s.charAt(left) - '0']--;
            left++;
        }
    }
    return best == Integer.MAX_VALUE ? -1 : best;
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 4, title: "Count distinct elements in every window", source: "GFG: Count distinct elements in every window", difficulty: "Easy",
      pattern: "fixed window + HashMap", scenario: "Window state HashMap-la",
      question: "<p>Array and k kudupaanga. Ovvoru size k window-layum ethana distinct elements irukku nu list return pannanum.</p>",
      example: "Input: arr = [1, 2, 1, 3, 4, 2, 3], k = 4\nOutput: [3, 4, 4, 3]",
      approach: "<ol><li>Brute: ovvoru window-kum HashSet, O(n·k).</li><li>Optimal: oru frequency map maintain pannunga. Right element add (count++).</li><li><code>right &gt;= k</code> aana <code>arr[right - k]</code> count-- ; 0 aana map-la irundhu <b>remove</b> (illana size thappu).</li><li>Window full aana <code>freq.size()</code> dhaan distinct count.</li></ol>",
      code: `List<Integer> countDistinct(int[] arr, int k) {
    List<Integer> res = new ArrayList<>();
    Map<Integer, Integer> freq = new HashMap<>();
    for (int right = 0; right < arr.length; right++) {
        freq.merge(arr[right], 1, Integer::sum);
        if (right >= k) {
            int out = arr[right - k];
            // count 0 aana key-a remove pannu, illana size thappa varum
            if (freq.merge(out, -1, Integer::sum) == 0) freq.remove(out);
        }
        if (right >= k - 1) res.add(freq.size());
    }
    return res;
}`,
      time: "O(n)", space: "O(k)",
    },
    {
      no: 5, title: "Indexes of Subarray Sum", source: "GFG: Indexes of Subarray Sum", difficulty: "Medium",
      pattern: "variable window, exact sum (non-negative)", scenario: "Non-negative array-la exact sum",
      companies: "Amazon, Google, Visa",
      question: "<p>Non-negative integers array and <code>target</code> kudupaanga. Sum target-ku equal aagura <b>first</b> continuous subarray-oda 1-based start, end index return pannanum. Illana [-1].</p>",
      example: "Input: arr = [1, 2, 3, 7, 5], target = 12\nOutput: [2, 4]\nWhy: 2 + 3 + 7 = 12",
      approach: "<ol><li>Numbers non-negative, so expand panna sum increase, shrink panna decrease: window work aagum.</li><li>Right add. <code>sum &gt; target</code> aana left shrink (while, <code>left &lt; right</code> guard).</li><li><code>sum == target</code> aana [left+1, right+1] return.</li><li>Negatives irundha idhu fail; appo prefix sum + HashMap.</li></ol>",
      code: `List<Integer> subarraySum(int[] arr, int target) {
    long sum = 0;
    int left = 0;
    for (int right = 0; right < arr.length; right++) {
        sum += arr[right];
        while (sum > target && left < right) { // jaasthi aana left-a shrink pannu
            sum -= arr[left];
            left++;
        }
        if (sum == target) return Arrays.asList(left + 1, right + 1);
    }
    return Arrays.asList(-1);
}`,
      time: "O(n)", space: "O(1)",
      followUp: "Negatives irundha? Prefix sum + HashMap (first occurrence of sum - target).",
    },
    {
      no: 6, title: "Longest K unique characters substring", source: "GFG: Longest K unique characters substring", difficulty: "Medium",
      pattern: "variable window, longest", scenario: "Exactly K distinct, longest",
      companies: "Amazon, Microsoft",
      question: "<p>Lowercase string and k kudupaanga. Exactly k distinct characters irukura longest substring length return pannanum. Illana -1.</p>",
      example: "Input: s = \"aabacbebebe\", k = 3\nOutput: 7\nWhy: \"cbebebe\" (c, b, e)",
      approach: "<ol><li><code>int[26] freq</code> and <code>distinct</code> counter.</li><li>Right add: count 0 → 1 aana distinct++.</li><li><code>distinct &gt; k</code> aana while loop-la left shrink: count 1 → 0 aana distinct--.</li><li>Ippo distinct ≤ k. <code>distinct == k</code> aana mattum answer update.</li></ol>",
      code: `int longestKSubstr(String s, int k) {
    int[] freq = new int[26];
    int left = 0, distinct = 0, best = -1;
    for (int right = 0; right < s.length(); right++) {
        if (freq[s.charAt(right) - 'a']++ == 0) distinct++;
        while (distinct > k) { // too many distinct, shrink
            if (--freq[s.charAt(left) - 'a'] == 0) distinct--;
            left++;
        }
        if (distinct == k) best = Math.max(best, right - left + 1);
    }
    return best;
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 7, title: "Minimum swaps and K together", source: "GFG: Minimum swaps and K together", difficulty: "Medium",
      pattern: "fixed window (size = count of good)", scenario: "Window size-a naame kandupidikkanum",
      companies: "Amazon",
      question: "<p>Array and k kudupaanga. k-ku ≤ aana ella elements-um oru continuous block-la vara minimum ethana swaps venum?</p>",
      example: "Input: arr = [2, 1, 5, 6, 3], k = 3\nOutput: 1\nWhy: good = {2,1,3}, count 3. Window [1,5,6]? best window [2,1,5] → 5-a 3-oda swap",
      approach: "<ol><li><code>good</code> = k-ku ≤ elements count. Final block size adhu dhaan, so fixed window size = good.</li><li>Ovvoru size-good window-layum ethana <b>bad</b> (&gt; k) elements irukku nu count pannunga. Ovvoru bad-kum oru swap.</li><li>Slide panni minimum bad edunga.</li></ol>",
      code: `int minSwap(int[] arr, int k) {
    int n = arr.length, good = 0;
    for (int x : arr) if (x <= k) good++;
    if (good <= 1) return 0;
    int bad = 0;
    for (int i = 0; i < good; i++) if (arr[i] > k) bad++;
    int best = bad;
    for (int right = good; right < n; right++) {
        if (arr[right] > k) bad++;          // puthusa vandhadhu bad-a?
        if (arr[right - good] > k) bad--;   // veliya ponadhu bad-a?
        best = Math.min(best, bad);
    }
    return best;
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 8, title: "Count the subarrays having product less than k", source: "GFG: Count the subarrays having product less than k", difficulty: "Medium",
      pattern: "variable window, counting", scenario: "Product window + right - left + 1 count",
      question: "<p>Positive integers array and k kudupaanga. Product strictly k-a vida chinna-va irukura contiguous subarrays ethana?</p>",
      example: "Input: arr = [1, 2, 3, 4], k = 10\nOutput: 7\nWhy: [1],[2],[3],[4],[1,2],[2,3],[1,2,3]",
      approach: "<ol><li>Positive numbers, so product expand panna increase, shrink panna decrease.</li><li>Right-a multiply. <code>prod &gt;= k</code> aana while loop-la left-a divide panni shrink.</li><li>Ippo [left, right] valid, adhoda ella suffixes-um valid: <code>count += right - left + 1</code>.</li><li><code>k &lt;= 1</code> na edhuvum valid illa, 0 return (illana infinite shrink).</li></ol>",
      code: `long countSubArrayProductLessThanK(int[] arr, long k) {
    if (k <= 1) return 0;
    long prod = 1, count = 0;
    int left = 0;
    for (int right = 0; right < arr.length; right++) {
        prod *= arr[right];
        while (prod >= k) { // product jaasthi, left-a divide panni shrink
            prod /= arr[left];
            left++;
        }
        count += right - left + 1; // right-la mudiyura valid subarrays
    }
    return count;
}`,
      time: "O(n)", space: "O(1)",
      followUp: "Zero irundha? Zero irukura ella subarray product 0 < k, so zero-a separate-a handle pannanum.",
    },
    {
      no: 9, title: "Substrings of length k with k-1 distinct elements", source: "GFG: Substrings of length k with k-1 distinct elements", difficulty: "Medium",
      pattern: "fixed window + distinct counter", scenario: "Fixed window-la distinct count",
      question: "<p>Lowercase string and k. Length k aana substrings-la exactly k-1 distinct characters (adhaavadhu oru char mattum repeat) irukura substrings ethana?</p>",
      example: "Input: s = \"abcc\", k = 2\nOutput: 1\nWhy: \"ab\", \"bc\", \"cc\" → \"cc\" mattum 1 distinct",
      approach: "<ol><li><code>int[26]</code> + distinct counter.</li><li>Right add (0 → 1 aana distinct++). <code>right &gt;= k</code> aana <code>s[right - k]</code> remove (1 → 0 aana distinct--).</li><li>Window full and distinct == k - 1 aana count++.</li></ol>",
      code: `int countOfSubstrings(String s, int k) {
    int[] freq = new int[26];
    int distinct = 0, count = 0;
    for (int right = 0; right < s.length(); right++) {
        if (freq[s.charAt(right) - 'a']++ == 0) distinct++;
        if (right >= k) {
            // window-ku veliya pona char
            if (--freq[s.charAt(right - k) - 'a'] == 0) distinct--;
        }
        if (right >= k - 1 && distinct == k - 1) count++;
    }
    return count;
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 10, title: "Smallest distinct window", source: "GFG: Smallest distinct window", difficulty: "Medium",
      pattern: "variable window, shortest + matched counter", scenario: "Ella distinct chars-um irukura shortest window",
      companies: "Amazon",
      question: "<p>String kudupaanga. Adhula irukura <b>ella distinct characters</b>-um at least oru thadava irukura smallest substring length return pannanum.</p>",
      example: "Input: s = \"aabcbcdbca\"\nOutput: 4\nWhy: \"dbca\"",
      approach: "<ol><li>First pass: total distinct chars count (<code>total</code>).</li><li>Window-la <code>have</code> = ethana distinct chars irukku. Right add: 0 → 1 aana have++.</li><li><code>have == total</code> aana valid: answer update panni left shrink (1 → 0 aana have--).</li><li>Minimum Window Substring-oda simpler version: pattern = string-oda distinct chars.</li></ol>",
      code: `int findSubString(String s) {
    if (s.isEmpty()) return 0;
    boolean[] seen = new boolean[256];
    int total = 0;
    for (char c : s.toCharArray()) if (!seen[c]) { seen[c] = true; total++; }
    int[] freq = new int[256];
    int left = 0, have = 0, best = Integer.MAX_VALUE;
    for (int right = 0; right < s.length(); right++) {
        if (freq[s.charAt(right)]++ == 0) have++;
        while (have == total) { // ella distinct-um irukku, shrink panni chinnadhaakku
            best = Math.min(best, right - left + 1);
            if (--freq[s.charAt(left)] == 0) have--;
            left++;
        }
    }
    return best;
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 11, title: "Largest Sum Subarray of Size at least K", source: "GFG: Largest Sum Subarray of Size at least K", difficulty: "Medium",
      pattern: "fixed window + Kadane", scenario: "Window + DP combination (negatives irukku)",
      question: "<p>Array (negatives irukkalam) and k kudupaanga. Size <b>at least</b> k irukura subarray-oda maximum sum return pannanum.</p>",
      example: "Input: arr = [-4, -2, 1, -3], k = 2\nOutput: -1\nWhy: [-2, 1] = -1",
      approach: "<ol><li>Kadane vachu <code>best[i]</code> = i-la mudiyura max subarray sum.</li><li>Size k window sum slide pannunga. Window [right-k+1, right] alone oru candidate.</li><li>Window-ku munnaadi positive-a extend panna: <code>win + best[right - k]</code> candidate.</li><li>Rendu-la max. Negatives irundhum window size fixed, adhanala sliding sum safe.</li></ol>",
      code: `long maxSumWithK(int[] arr, int k) {
    int n = arr.length;
    long[] best = new long[n]; // best[i] = i-la mudiyura max subarray sum (Kadane)
    long cur = arr[0];
    best[0] = cur;
    for (int i = 1; i < n; i++) {
        cur = Math.max(arr[i], cur + arr[i]);
        best[i] = cur;
    }
    long win = 0;
    for (int i = 0; i < k; i++) win += arr[i];
    long ans = win;
    for (int right = k; right < n; right++) {
        win += arr[right] - arr[right - k];
        // window alone, illa window + munnaadi best extension
        ans = Math.max(ans, Math.max(win, win + best[right - k]));
    }
    return ans;
}`,
      time: "O(n)", space: "O(n)",
    },
    {
      no: 12, title: "Longest Sub-Array with Sum K", source: "GFG: Longest Sub-Array with Sum K", difficulty: "Medium",
      pattern: "prefix sum + HashMap (window fails)", scenario: "Negatives irukkum podhu window-ku badhila prefix sum",
      companies: "Amazon, Microsoft",
      question: "<p>Integers array (negatives irukkalam) and k. Sum exactly k aagura longest subarray length return pannanum.</p>",
      example: "Input: arr = [10, 5, 2, 7, 1, -10], k = 15\nOutput: 6\nWhy: full array sum = 15",
      approach: "<ol><li>Negatives irukku, so sliding window fail (sum monotonic illa).</li><li>Prefix sum: <code>sum[i] - sum[j] = k</code> aana (j, i] length i - j.</li><li>Ovvoru sum-oda <b>first</b> index mattum store (putIfAbsent), adhu dhaan longest kudukkum.</li><li><code>sum == k</code> aana index 0-la irundhu start: length i + 1.</li></ol>",
      code: `int longestSubarray(int[] arr, int k) {
    Map<Long, Integer> first = new HashMap<>();
    long sum = 0;
    int best = 0;
    for (int i = 0; i < arr.length; i++) {
        sum += arr[i];
        if (sum == k) best = i + 1;            // start-la irundhe
        Integer j = first.get(sum - k);
        if (j != null) best = Math.max(best, i - j);
        first.putIfAbsent(sum, i);              // first index mattum, longest-ku
    }
    return best;
}`,
      time: "O(n)", space: "O(n)",
    },
    {
      no: 13, title: "Sum of minimum and maximum elements of all subarrays of size k", source: "GFG: Sum of minimum and maximum elements of all subarrays of size k", difficulty: "Hard",
      pattern: "two monotonic deques", scenario: "Window max and min together",
      question: "<p>Array and k. Ovvoru size k window-oda (max + min) kandupidichu, ella windows-kum serthu total sum return pannanum.</p>",
      example: "Input: arr = [2, 5, -1, 7, -3, -1, -2], k = 4\nOutput: 18\nWhy: (7 + -1) + (7 + -3) + (7 + -3) + (7 + -3) = 6 + 4 + 4 + 4 = 18",
      approach: "<ol><li>Rendu deque (index): <code>maxQ</code> decreasing values, <code>minQ</code> increasing values.</li><li>Puthu index varum podhu maxQ back-la irundhu chinna values pop, minQ back-la irundhu periya values pop.</li><li>Front window-ku veliya (<code>&lt;= right - k</code>) aana poll.</li><li>Window full aana fronts dhaan max and min; total-la add (long).</li></ol>",
      code: `long sumOfKsubArray(int[] arr, int k) {
    Deque<Integer> maxQ = new ArrayDeque<>(), minQ = new ArrayDeque<>();
    long total = 0;
    for (int right = 0; right < arr.length; right++) {
        while (!maxQ.isEmpty() && arr[maxQ.peekLast()] <= arr[right]) maxQ.pollLast();
        while (!minQ.isEmpty() && arr[minQ.peekLast()] >= arr[right]) minQ.pollLast();
        maxQ.addLast(right);
        minQ.addLast(right);
        // window-ku veliya pona front-a remove pannu
        if (maxQ.peekFirst() <= right - k) maxQ.pollFirst();
        if (minQ.peekFirst() <= right - k) minQ.pollFirst();
        if (right >= k - 1) total += arr[maxQ.peekFirst()] + arr[minQ.peekFirst()];
    }
    return total;
}`,
      time: "O(n)", space: "O(k)",
    },
    {
      no: 14, title: "Longest Bounded-Difference Subarray", source: "GFG: Longest Bounded-Difference Subarray", difficulty: "Hard",
      pattern: "variable window + two monotonic deques", scenario: "Window max - min ≤ x, longest",
      companies: "Google, Amazon",
      question: "<p>Array and x kudupaanga. <code>max - min &lt;= x</code> aagura longest subarray-a return pannanum (same length pala irundha first one).</p>",
      example: "Input: arr = [8, 4, 2, 6, 7], x = 4\nOutput: [4, 2, 6]\nWhy: max 6 - min 2 = 4",
      approach: "<ol><li>Variable window. Window max and min O(1)-la venum, so rendu monotonic deques.</li><li>Right add panni rendu deque-um update.</li><li><code>max - min &gt; x</code> aana while loop: left++, deque fronts <code>&lt; left</code> aana poll.</li><li>Valid window length strictly perusaa irundha mattum best update (first longest).</li></ol>",
      code: `List<Integer> longestSubarray(int[] arr, int x) {
    Deque<Integer> maxQ = new ArrayDeque<>(), minQ = new ArrayDeque<>();
    int left = 0, bestL = 0, bestLen = 0;
    for (int right = 0; right < arr.length; right++) {
        while (!maxQ.isEmpty() && arr[maxQ.peekLast()] < arr[right]) maxQ.pollLast();
        while (!minQ.isEmpty() && arr[minQ.peekLast()] > arr[right]) minQ.pollLast();
        maxQ.addLast(right);
        minQ.addLast(right);
        while (arr[maxQ.peekFirst()] - arr[minQ.peekFirst()] > x) { // invalid, shrink
            left++;
            if (maxQ.peekFirst() < left) maxQ.pollFirst();
            if (minQ.peekFirst() < left) minQ.pollFirst();
        }
        if (right - left + 1 > bestLen) { bestLen = right - left + 1; bestL = left; }
    }
    List<Integer> res = new ArrayList<>();
    for (int i = bestL; i < bestL + bestLen; i++) res.add(arr[i]);
    return res;
}`,
      time: "O(n)", space: "O(n)",
    },
  ],
});
