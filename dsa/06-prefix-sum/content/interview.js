/* Prefix Sum: interview questions + GeeksforGeeks practice cards (Tanglish, Java). */
DSAKit.interview({
  intro: "<p>Prefix sum interview-la romba common: \"range sum\", \"subarray count\", \"negatives irukku\" nu kettale idhu dhaan. Code ezhudhuradhu mattum illa, <b>yen</b> <code>pre[r+1] - pre[l]</code>, <b>yen</b> <code>map.put(0, 1)</code> nu explain pannanum. Ovvoru question-kum neenga answer sollittu, apram open panni check pannunga.</p>",
  questions: [
    {
      q: "Prefix sum-na enna? Range sum query-ku eppadi O(1) aagudhu?",
      a: "<p><code>pre[i]</code> = first i elements-oda sum (index 0 to i-1). Bus ticket-la total distance board maadhiri: stop 2 to stop 5 distance = board[5] - board[2]. Same-a <code>sum(l..r) = pre[r+1] - pre[l]</code>. Build panna O(n) oru murai, apram ovvoru query-um oru subtraction, O(1) dhaan.</p><pre class=\"kit-code\"><code>int[] pre = new int[n + 1];\nfor (int i = 0; i &lt; n; i++) pre[i + 1] = pre[i] + arr[i];\nint rangeSum = pre[r + 1] - pre[l];</code></pre>",
      level: "Easy",
    },
    {
      q: "Prefix array size n + 1 yen? Size n vechaa enna problem?",
      a: "<p>Size n vechaa <code>pre[i] = arr[0..i]</code> aagum, appo <code>sum(l..r) = pre[r] - pre[l-1]</code>; l = 0 aana <code>pre[-1]</code> varum, separate if venum. Size n + 1 la <code>pre[0] = 0</code> nu oru \"empty prefix\" irukkurathala l = 0 case-um same formula-la varum. Off-by-one bugs kammi aagum.</p>",
      level: "Easy",
    },
    {
      q: "Brute force range sum vs prefix sum: q queries irundha complexity compare pannunga.",
      a: "<p>Brute force: ovvoru query-kum l to r loop, worst O(n), total O(n·q). Prefix sum: build O(n) + query O(1), total O(n + q), extra space O(n). n = q = 10<sup>5</sup> aana brute force 10<sup>10</sup> ops (TLE), prefix 2×10<sup>5</sup> dhaan.</p>",
      level: "Easy", askedBy: "Amazon",
    },
    {
      q: "Overflow eppo varum? Eppadi handle pannuvenga?",
      a: "<p>Prefix sum values add aagite pogum. n = 10<sup>5</sup>, ovvoru value 10<sup>9</sup> na total 10<sup>14</sup>, int (≈2.1×10<sup>9</sup>) thaandidum. Adhanala <code>long[] pre</code> use pannunga. HashMap key-um <code>Map&lt;Long, Integer&gt;</code> aaganum. Count answer-um n² range-la pogum (n(n+1)/2), adhuvum long.</p>",
      level: "Easy",
    },
    {
      q: "Subarray sum equals k-ku sliding window yen work aagadhu? Prefix sum + HashMap yen work aagudhu?",
      a: "<p>Sliding window-ku monotonic property venum: window expand pannina sum increase, shrink pannina decrease. Negatives irundha adhu break aagum: right add pannina sum kuraiyalam, so eppo shrink pannanum nu theriyadhu. Prefix sum-la <code>sum(j+1..i) = pre[i] - pre[j] = k</code> → <code>pre[j] = pre[i] - k</code>. Mudhalla paatha prefix-a HashMap-la count vechaa, ovvoru i-kum O(1)-la ethana j irukku nu theriyum. Sign pathi kavalai illa.</p>",
      level: "Medium", askedBy: "Google",
    },
    {
      q: "Subarray sum k count pannumbodhu map.put(0, 1) yen mudhalla podrom?",
      a: "<p>Index 0-la irundhe start aagura subarray-ku <code>pre[i] = k</code>, appo <code>pre[i] - k = 0</code>. Adhu \"empty prefix\" (sum 0, ethuvumae edukkala). Adha map-la podala na arr = [3], k = 3 ku answer 0 varum, correct answer 1. Longest-length version-la idhe idea <code>first.put(0, -1)</code> aagum.</p><pre class=\"kit-code\"><code>Map&lt;Integer, Integer&gt; freq = new HashMap&lt;&gt;();\nfreq.put(0, 1); // empty prefix\nint sum = 0, count = 0;\nfor (int x : arr) {\n    sum += x;\n    count += freq.getOrDefault(sum - k, 0);\n    freq.merge(sum, 1, Integer::sum);\n}</code></pre>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Count pannumbodhu map-la lookup first-a, insert first-a? Order maarina enna aagum?",
      a: "<p>Lookup first, apram current sum insert. Insert first pannina k = 0 case-la current prefix thannoda match aagi empty subarray-a count pannidum. Example arr = [1], k = 0: correct answer 0, aana insert-first panna 1 varum. Rule: map-la irukkuradhu ellam strictly previous prefixes mattum.</p>",
      level: "Medium",
    },
    {
      q: "Count subarrays-ku frequency store pannrom, longest subarray-ku first index store pannrom. Yen?",
      a: "<p>Count-ku ethana previous j match aagudhu nu venum, adhanala frequency. Longest-ku same prefix value paatha <b>first</b> index dhaan venum, yena adhu dhaan longest distance kudukkum. Adhanala <code>putIfAbsent(sum, i)</code>, already irundha update pannakoodadhu. Shortest venum na latest index store pannanum (overwrite).</p>",
      level: "Medium",
    },
    {
      q: "Subarray sum divisible by k: negative numbers irundha enna bug varum?",
      a: "<p>Java-la <code>-7 % 5 = -2</code>, but math-la remainder 3. Same remainder rendu prefix-ku vandha difference k-ala divisible. -2 and 3 same class aana map-la different key aagidum, count miss aagum. Fix: <code>int r = ((sum % k) + k) % k;</code>. <code>map.put(0, 1)</code> innum venum (start-la irundhe divisible subarray-ku).</p>",
      level: "Medium", askedBy: "Microsoft",
    },
    {
      q: "Continuous Subarray Sum (length ≥ 2, multiple of k)-la length condition eppadi enforce pannuvenga?",
      a: "<p>Remainder-oda <b>first index</b> store pannunga, <code>first.put(0, -1)</code> start-la. Same remainder i-la thirumba vandha <code>i - first.get(r) &gt;= 2</code> check. First index-a overwrite pannakoodadhu, illana long subarray miss aagum. Edge: arr = [0, 0], k = 1 → true (length 2, sum 0).</p>",
      level: "Medium", askedBy: "Meta",
    },
    {
      q: "Contiguous array (equal 0s and 1s) problem-a prefix sum-ku eppadi convert pannuvenga?",
      a: "<p>0-a -1 aakidunga. Appo equal 0s and 1s = sum 0 subarray. Ippo \"longest subarray with sum 0\" dhaan: running sum-oda first index map-la, same sum thirumba vandha <code>i - first.get(sum)</code> length. Idhu romba common transformation: \"equal count\" kettale +1 / -1 trick.</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "2D prefix sum formula sollunga. Yen oru corner-a add pannrom?",
      a: "<p><code>P[i+1][j+1] = M[i][j] + P[i][j+1] + P[i+1][j] - P[i][j]</code>. Mela irukkura block + left block add pannumbodhu top-left overlap rendu murai count aagum, adhanala oru murai minus. Query (r1,c1)-(r2,c2): <code>P[r2+1][c2+1] - P[r1][c2+1] - P[r2+1][c1] + P[r1][c1]</code>. Rendu strip remove pannumbodhu corner rendu murai remove aagudhu, adhanala add back. Inclusion-exclusion dhaan.</p>",
      level: "Medium", askedBy: "Google",
    },
    {
      q: "Difference array enna? Range update-ku yen useful?",
      a: "<p>\"l to r-ku v add pannu\" nu q updates vandha, brute force ovvonnum O(n). Difference array-la <code>diff[l] += v; diff[r+1] -= v;</code> mattum, O(1). Ellam mudinja apram prefix sum edutha final array. Total O(n + q). Analogy: cinema-la \"seat 3-la irundhu 7 varaikkum ticket\" nu entry/exit mark pannradhu maadhiri; running count dhaan occupancy.</p><pre class=\"kit-code\"><code>int[] diff = new int[n + 1];\nfor (int[] u : updates) { diff[u[0]] += u[2]; diff[u[1] + 1] -= u[2]; }\nfor (int i = 1; i &lt; n; i++) diff[i] += diff[i - 1];</code></pre>",
      level: "Medium", askedBy: "Flipkart",
    },
    {
      q: "Difference array-la updates-um queries-um mix-a vandha (online) enna pannuvenga?",
      a: "<p>Difference array offline-ku mattum best: ellam update panni kadaisila oru murai prefix edukkurom. Update and query interleave aana, ovvoru query-kum prefix rebuild O(n) aagum. Appo Fenwick tree (BIT) or Segment tree with lazy propagation: update and query rendum O(log n). Array change aagadhu (immutable) na plain prefix sum dhaan best.</p>",
      level: "Hard", askedBy: "Google",
    },
    {
      q: "Prefix XOR eppadi work aagudhu? Range XOR query?",
      a: "<p><code>px[i+1] = px[i] ^ arr[i]</code>. XOR-ku inverse adhe dhaan (<code>a ^ a = 0</code>), adhanala <code>xor(l..r) = px[r+1] ^ px[l]</code>. Subtraction badhil XOR. Count subarrays with XOR k: <code>px[j] = px[i] ^ k</code> nu map-la thedunga, same <code>map.put(0, 1)</code> trick.</p>",
      level: "Medium",
    },
    {
      q: "Prefix product use panni range product edukkalama? Enna problem?",
      a: "<p>Theoretically <code>pre[r+1] / pre[l]</code>, aana 0 irundha division by zero, overflow romba fast-a varum, modulo-la division-ku modular inverse venum. Adhanala Product of Array Except Self maadhiri problem-la division illama left product × right product (prefix and suffix) use pannrom. Sum, XOR maadhiri invertible operation-ku mattum prefix trick clean-a work aagum; max/min-ku range query panna mudiyadhu (sparse table venum).</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Prefix max / suffix max epdi use aagudhu? Oru example sollunga.",
      a: "<p>Trapping Rain Water: ovvoru index-la water = <code>min(leftMax[i], rightMax[i]) - h[i]</code>. leftMax oru left-to-right pass, rightMax oru right-to-left pass, O(n) time O(n) space. Leaders in array, Maximum Index, best time to buy-sell stock ellam idhe \"precompute from both sides\" idea. Space optimize panna two pointers use pannalam.</p>",
      level: "Medium",
    },
    {
      q: "Dry run: arr = [1, 2, 3], k = 3. Subarray sum equals k count ennavaa varum? Map state sollunga.",
      a: "<p>Start map {0:1}, sum 0. i=0: sum 0→1, need 1-3=-2 illa, map {0:1,1:1}. i=1: sum 1→3, need 0 irukku count 0→1 ([1,2]), map {0:1,1:1,3:1}. i=2: sum 3→6, need 3 irukku count 1→2 ([3]), map-la 6 add. Answer <b>2</b>.</p>",
      level: "Easy",
    },
    {
      q: "Output predict pannunga: arr = [0, 0, 0], k = 0, count subarrays with sum k?",
      a: "<p>Ellaa 6 subarrays-um sum 0 (n(n+1)/2 = 6). Map: {0:1} → i=0 count += 1 (map 0→2) → i=1 count += 2 (map 0→3) → i=2 count += 3. Total <b>6</b>. Zeros irukkura case-la two pointer / sliding window fail aagum, prefix map correct-a count pannum. Lookup-before-insert order inga critical.</p>",
      level: "Medium",
    },
    {
      q: "Only positive numbers irundha subarray sum k-ku better space solution irukka?",
      a: "<p>Irukku. Positives mattum na prefix strictly increasing, so sliding window (two pointers) work aagum: sum &lt; k na right expand, sum &gt; k na left shrink. O(n) time, O(1) space. Interviewer \"O(1) space?\" nu kettaa first \"positive-a?\" nu clarify pannunga. Negatives irundha HashMap venum, O(n) space.</p>",
      level: "Medium", askedBy: "Microsoft",
    },
    {
      q: "Input stream-a vandha (elements one by one) subarray sum k count eppadi?",
      a: "<p>Same algorithm online-a work aagum: running sum and frequency map maintain pannunga, pudhu element vandha <code>count += freq.get(sum - k)</code> apram <code>freq.merge(sum, 1, ...)</code>. Array store panna venaam. Memory concern na: map size distinct prefix values alavu grow aagum; window-limited (last W elements) na old prefixes-a queue vachu map-la irundhu remove pannalam.</p>",
      level: "Hard",
    },
    {
      q: "Number of submatrices with sum target: approach and complexity?",
      a: "<p>Rendu rows (top, bottom) fix pannunga: O(R²) pairs. Andha strip-la ovvoru column-oda sum oru 1D array aagum, adhu mela \"subarray sum equals k\" HashMap trick, O(C). Total O(R²·C). R &gt; C na transpose panni smaller dimension-a square pannunga. Brute force O(R²C²) with 2D prefix.</p>",
      level: "Hard", askedBy: "Google",
    },
    {
      q: "Prefix sum array-a in-place (input array-laye) build pannalama? Trade-off?",
      a: "<p>Pannalam: <code>arr[i] += arr[i-1]</code>, O(1) extra space. Aana original values lose aagum, and size n version-la l = 0 special case handle pannanum. Interview-la input modify pannalama nu kelunga. Caller array-a reuse pannra API-la (immutable expected) idhu bug.</p>",
      level: "Easy",
    },
    {
      q: "Interview-la prefix sum solution-a 30 seconds-la eppadi explain pannuvenga?",
      a: "<p>\"Brute force ovvoru subarray-kum sum edukkuradhu O(n²). Naan running prefix sum maintain pannren; sum(j+1..i) = pre[i] - pre[j]. So target k-ku, pre[i] - k already paathirukkena nu HashMap-la O(1)-la check pannren. Empty prefix-ku map-la 0 → 1 start-la. Total O(n) time, O(n) space. Negatives irundhalum work aagum, sliding window maadhiri illa.\" Apram oru small dry run kaatunga.</p>",
      level: "Easy",
    },
  ],
  gfg: [
    {
      no: 1, title: "Subarray with 0 sum", source: "GFG: Subarray with 0 sum", difficulty: "Easy", pattern: "prefix sum + HashSet", scenario: "Sum 0 subarray irukka nu check",
      question: "<p>Integer array (negatives irukkalam) kudupaanga. Sum 0 aagura oru contiguous subarray irundha <code>true</code>, illana <code>false</code>.</p>",
      example: "Input: arr = [4, 2, -3, 1, 6]\nOutput: true\nWhy: [2, -3, 1] sum = 0",
      approach: "<ol><li>Brute force: ellaa (i, j) pair-kum sum, O(n²).</li><li>Rendu prefix sum same-a vandha, naduvula irukkura elements sum 0. Adhanala running sum-a HashSet-la podunga.</li><li>Set-la 0 start-la podunga (start-la irundhe sum 0 aana). Current sum already set-la irundha true.</li><li>Dry run: sums 4, 6, 3, 4 → 4 repeat, true.</li></ol>",
      code: `boolean findsum(int[] arr) {
    Set<Long> seen = new HashSet<>();
    seen.add(0L); // empty prefix
    long sum = 0;
    for (int x : arr) {
        sum += x;
        if (!seen.add(sum)) return true; // same prefix thirumba vandhuchu
    }
    return false;
}`,
      time: "O(n)", space: "O(n)",
      followUp: "Andha subarray-oda start, end index venum na? Set badhil Map<sum, index> vechu return pannunga.",
    },
    {
      no: 2, title: "Leaders in an array", source: "GFG: Leaders in an array", difficulty: "Easy", pattern: "suffix max", scenario: "Right side ellathayum vida periya element",
      question: "<p>Oru element-ku right side-la irukkura ellaa elements-ayum vida adhu periyadhu or equal-a irundha adhu leader. Kadaisi element eppovum leader. Ellaa leaders-um left-to-right order-la return pannanum.</p>",
      example: "Input: arr = [16, 17, 4, 3, 5, 2]\nOutput: [17, 5, 2]",
      approach: "<ol><li>Brute force: ovvoru element-kum right-la scan, O(n²).</li><li>Right-la irundhu suffix max maintain pannunga. <code>arr[i] &gt;= maxRight</code> na leader, maxRight update.</li><li>Reverse order-la collect aagum, kadaisila reverse pannunga.</li></ol>",
      code: `List<Integer> leaders(int[] arr) {
    List<Integer> res = new ArrayList<>();
    int maxRight = Integer.MIN_VALUE;
    for (int i = arr.length - 1; i >= 0; i--) {
        if (arr[i] >= maxRight) { // right side ellathayum vida periyadhu
            res.add(arr[i]);
            maxRight = arr[i];
        }
    }
    Collections.reverse(res);
    return res;
}`,
      time: "O(n)", space: "O(1) extra (output thavira)",
    },
    {
      no: 3, title: "Split an array into two equal Sum subarrays", source: "GFG: Split an array into two equal Sum subarrays", difficulty: "Easy", pattern: "prefix vs total", scenario: "Oru cut point-la rendu side sum equal",
      question: "<p>Array-a oru point-la rendu non-empty contiguous parts-a cut panna mudiyuma, rendu part sum-um equal-a? true / false.</p>",
      example: "Input: arr = [1, 2, 3, 4, 5, 5]\nOutput: true\nWhy: [1,2,3,4] = 10, [5,5] = 10",
      approach: "<ol><li>Total sum edunga. Left prefix sum running-a add pannunga.</li><li>Cut i-kku apram: right = total - left. <code>left * 2 == total</code> na true.</li><li>Last element-ku apram cut pannakoodadhu (right empty aagum), so loop n - 1 varaikkum.</li></ol>",
      code: `boolean canSplit(int[] arr) {
    long total = 0;
    for (int x : arr) total += x;
    long left = 0;
    for (int i = 0; i < arr.length - 1; i++) {
        left += arr[i];
        if (left * 2 == total) return true; // left == right
    }
    return false;
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 4, title: "Sum of all Subarrays", source: "GFG: Sum of all Subarrays", difficulty: "Easy", pattern: "contribution technique", scenario: "Ellaa subarrays-oda sum total",
      question: "<p>Array-la irukkura ellaa subarrays-oda sum-ayum kooti total return pannanum.</p>",
      example: "Input: arr = [1, 4, 5, 3, 2]\nOutput: 116",
      approach: "<ol><li>Brute force with prefix sum: ellaa (l, r)-kum O(1) sum, total O(n²).</li><li>Better: arr[i] ethana subarrays-la varum? Start choice (i + 1) × end choice (n - i).</li><li>Answer = Σ arr[i] × (i + 1) × (n - i). Long use pannunga.</li></ol>",
      code: `long subarraySum(int[] arr) {
    int n = arr.length;
    long total = 0;
    for (int i = 0; i < n; i++) {
        total += (long) arr[i] * (i + 1) * (n - i); // arr[i] ethana subarray-la varudhu
    }
    return total;
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 5, title: "Largest subarray with 0 sum", source: "GFG: Largest subarray with 0 sum", difficulty: "Medium", pattern: "prefix sum + first index", scenario: "Longest sum 0 subarray", companies: "Amazon, Microsoft",
      question: "<p>Array-la sum 0 aagura longest subarray-oda length return pannanum.</p>",
      example: "Input: arr = [15, -2, 2, -8, 1, 7, 10, 23]\nOutput: 5\nWhy: [-2, 2, -8, 1, 7]",
      approach: "<ol><li>pre[i] == pre[j] na (j+1..i) sum 0.</li><li>Ovvoru prefix sum-oda <b>first</b> index map-la vachukonga, <code>first.put(0, -1)</code>.</li><li>Same sum thirumba vandha length = i - first index, max update. Already irundha overwrite pannakoodadhu.</li></ol>",
      code: `int maxLen(int[] arr) {
    Map<Long, Integer> first = new HashMap<>();
    first.put(0L, -1); // empty prefix
    long sum = 0;
    int best = 0;
    for (int i = 0; i < arr.length; i++) {
        sum += arr[i];
        if (first.containsKey(sum)) best = Math.max(best, i - first.get(sum));
        else first.put(sum, i); // first index mattum
    }
    return best;
}`,
      time: "O(n)", space: "O(n)",
    },
    {
      no: 6, title: "Zero Sum Subarrays", source: "GFG: Zero Sum Subarrays", difficulty: "Medium", pattern: "prefix sum + frequency", scenario: "Sum 0 subarrays count",
      question: "<p>Sum 0 aagura subarrays ethana nu count pannanum.</p>",
      example: "Input: arr = [0, 0, 5, 5, 0, 0]\nOutput: 6",
      approach: "<ol><li>Same prefix value f times vandha, adhula ethavadhu rendu pair oru 0-sum subarray.</li><li>Running-a: current sum munnadi ethana murai vandhuchu nu add pannunga, apram frequency increment.</li><li>freq-la 0 → 1 start-la.</li></ol>",
      code: `long findSubarray(int[] arr) {
    Map<Long, Integer> freq = new HashMap<>();
    freq.put(0L, 1);
    long sum = 0, count = 0;
    for (int x : arr) {
        sum += x;
        count += freq.getOrDefault(sum, 0); // munnadi same sum ethana murai
        freq.merge(sum, 1, Integer::sum);
    }
    return count;
}`,
      time: "O(n)", space: "O(n)",
    },
    {
      no: 7, title: "Count Subarrays with equal number of 1's and 0's", source: "GFG: Count subarrays with equal number of 1's and 0's", difficulty: "Medium", pattern: "+1 / -1 transform", scenario: "Binary array equal count",
      question: "<p>0 and 1 mattum irukkura array. 0s count = 1s count aagura subarrays ethana?</p>",
      example: "Input: arr = [1, 0, 0, 1, 0, 1, 1]\nOutput: 8",
      approach: "<ol><li>0-a -1 nu treat pannunga. Equal count = sum 0.</li><li>Ippo Zero Sum Subarrays count dhaan: frequency map with 0 → 1.</li></ol>",
      code: `long countSubarrWithEqualZeroAndOne(int[] arr) {
    Map<Integer, Integer> freq = new HashMap<>();
    freq.put(0, 1);
    int sum = 0;
    long count = 0;
    for (int x : arr) {
        sum += (x == 0) ? -1 : 1; // 0 -> -1
        count += freq.getOrDefault(sum, 0);
        freq.merge(sum, 1, Integer::sum);
    }
    return count;
}`,
      time: "O(n)", space: "O(n)",
    },
    {
      no: 8, title: "Longest subarray with sum divisible by K", source: "GFG: Longest subarray with sum divisible by K", difficulty: "Medium", pattern: "prefix remainder + first index", scenario: "Divisible + longest", companies: "Amazon",
      question: "<p>Array and k kudupaanga. Sum k-ala divisible aagura longest subarray length?</p>",
      example: "Input: arr = [2, 7, 6, 1, 4, 5], k = 3\nOutput: 4\nWhy: [7, 6, 1, 4] sum 18",
      approach: "<ol><li>Rendu prefix-oda remainder same na difference k-ala divisible.</li><li>Remainder-oda first index map-la, <code>first.put(0, -1)</code>.</li><li>Negatives-ku <code>((sum % k) + k) % k</code> normalise.</li></ol>",
      code: `int longestSubarrayDivK(int[] arr, int k) {
    Map<Integer, Integer> first = new HashMap<>();
    first.put(0, -1);
    long sum = 0;
    int best = 0;
    for (int i = 0; i < arr.length; i++) {
        sum += arr[i];
        int r = (int) (((sum % k) + k) % k); // negative remainder fix
        if (first.containsKey(r)) best = Math.max(best, i - first.get(r));
        else first.put(r, i);
    }
    return best;
}`,
      time: "O(n)", space: "O(min(n, k))",
    },
    {
      no: 9, title: "Longest subarray having count of 1s one more than count of 0s", source: "GFG: Longest subarray having count of 1s one more than count of 0s", difficulty: "Medium", pattern: "+1 / -1 + first index", scenario: "Target sum 1 longest",
      question: "<p>Binary array-la 1s count = 0s count + 1 aagura longest subarray length?</p>",
      example: "Input: arr = [0, 1, 1, 0, 0, 1]\nOutput: 5\nWhy: [0, 1, 1, 0, 1]... index 1 to 5: 1,1,0,0,1 → 3 ones, 2 zeros",
      approach: "<ol><li>0 → -1. Ippo sum = 1 aagura longest subarray.</li><li>sum 1 aana i + 1 whole prefix answer.</li><li>Illana <code>sum - 1</code>-oda first index irundha length i - first. Ovvoru sum-oda first index mattum store.</li></ol>",
      code: `int lenOfLongSubarr(int[] arr) {
    Map<Integer, Integer> first = new HashMap<>();
    int sum = 0, best = 0;
    for (int i = 0; i < arr.length; i++) {
        sum += (arr[i] == 0) ? -1 : 1;
        if (sum == 1) best = i + 1; // start-la irundhe
        else if (first.containsKey(sum - 1)) best = Math.max(best, i - first.get(sum - 1));
        first.putIfAbsent(sum, i);
    }
    return best;
}`,
      time: "O(n)", space: "O(n)",
    },
    {
      no: 10, title: "Maximum occured integer", source: "GFG: Maximum occured integer", difficulty: "Medium", pattern: "difference array", scenario: "Range-la ellaa numbers-um occur aagudhu",
      question: "<p>n ranges [L[i], R[i]] kudupaanga, ovvoru range-um andha numbers-a include pannum. Most times occur aagura integer-a return pannanum; tie na smallest. <code>maxx</code> = max R.</p>",
      example: "Input: L = [1, 4, 3, 1], R = [15, 8, 5, 4]\nOutput: 4\nWhy: 4 naalu range-la irukku",
      approach: "<ol><li>Brute force: ovvoru range-um loop, O(n × range).</li><li>Difference array: <code>diff[L]++</code>, <code>diff[R+1]--</code>.</li><li>Prefix sum edutha ovvoru number-oda count. First max index dhaan answer (strict &gt; check so smallest).</li></ol>",
      code: `int maxOccured(int[] L, int[] R, int n, int maxx) {
    int[] diff = new int[maxx + 2];
    for (int i = 0; i < n; i++) {
        diff[L[i]]++;
        diff[R[i] + 1]--; // range mudinja apram cancel
    }
    int best = 0, run = 0, bestCount = -1;
    for (int v = 0; v <= maxx; v++) {
        run += diff[v];
        if (run > bestCount) { bestCount = run; best = v; }
    }
    return best;
}`,
      time: "O(n + maxx)", space: "O(maxx)",
    },
    {
      no: 11, title: "Minimum Platforms", source: "GFG: Minimum Platforms", difficulty: "Medium", pattern: "difference array on time", scenario: "Ore time-la max overlap", companies: "Amazon, Microsoft, Flipkart",
      question: "<p>Trains-oda arrival and departure times (HHMM, 0000 to 2359) kudupaanga. Endha train-um wait pannama irukka minimum ethana platforms venum? Departure time varaikkum platform occupied.</p>",
      example: "Input: arr = [900, 940, 950, 1100, 1500, 1800]\n       dep = [910, 1200, 1120, 1130, 1900, 2000]\nOutput: 3",
      approach: "<ol><li>Usual way: rendu arrays sort panni two pointers, O(n log n).</li><li>Time range chinna (2400) na difference array: arrival-la +1, departure + 1-la -1 (departure minute inclusive).</li><li>Prefix sum-oda max = ore nerathula irukkura trains = platforms.</li></ol>",
      code: `int findPlatform(int[] arr, int[] dep) {
    int[] diff = new int[2402];
    for (int i = 0; i < arr.length; i++) {
        diff[arr[i]]++;
        diff[dep[i] + 1]--; // dep minute varaikkum occupied
    }
    int run = 0, best = 0;
    for (int t = 0; t < 2402; t++) {
        run += diff[t];
        best = Math.max(best, run);
    }
    return best;
}`,
      time: "O(n + 2400)", space: "O(2400)",
      followUp: "Time range periya (10^9) na? Sort + two pointers, illana TreeMap sweep line.",
    },
    {
      no: 12, title: "Maximum Index", source: "GFG: Maximum Index", difficulty: "Medium", pattern: "prefix min + suffix max", scenario: "Max j - i with arr[i] <= arr[j]", companies: "Amazon",
      question: "<p><code>arr[i] &lt;= arr[j]</code> and <code>i &lt;= j</code> aagura maximum <code>j - i</code> return pannanum.</p>",
      example: "Input: arr = [34, 8, 10, 3, 2, 80, 30, 33, 1]\nOutput: 6\nWhy: i = 1 (8), j = 7 (33)",
      approach: "<ol><li>Brute force O(n²).</li><li>leftMin[i] = arr[0..i] min, rightMax[j] = arr[j..n-1] max. Rendum non-increasing.</li><li>Two pointers: <code>leftMin[i] &lt;= rightMax[j]</code> na j - i candidate, j++. Illana i++.</li></ol>",
      code: `int maxIndexDiff(int[] arr) {
    int n = arr.length;
    int[] leftMin = new int[n], rightMax = new int[n];
    leftMin[0] = arr[0];
    for (int i = 1; i < n; i++) leftMin[i] = Math.min(leftMin[i - 1], arr[i]);
    rightMax[n - 1] = arr[n - 1];
    for (int j = n - 2; j >= 0; j--) rightMax[j] = Math.max(rightMax[j + 1], arr[j]);
    int i = 0, j = 0, best = 0;
    while (i < n && j < n) {
        if (leftMin[i] <= rightMax[j]) { best = Math.max(best, j - i); j++; } // innum right try
        else i++;
    }
    return best;
}`,
      time: "O(n)", space: "O(n)",
    },
    {
      no: 13, title: "Equal 0, 1 and 2", source: "GFG: Equal 0, 1 and 2", difficulty: "Hard", pattern: "prefix difference pair as key", scenario: "Moonu counts equal",
      question: "<p>0, 1, 2 mattum irukkura string. 0s, 1s, 2s moonum equal count-la irukkura substrings ethana?</p>",
      example: "Input: s = \"0102010\"\nOutput: 2\nWhy: \"102\" and \"201\"",
      approach: "<ol><li>Substring (j+1..i)-la counts equal na (c0 - c1) and (c1 - c2) rendum pre[i] and pre[j]-la same.</li><li>Adhanala pair (c0 - c1, c1 - c2)-a key-a vachu frequency map.</li><li>Start-la (0, 0) → 1. Pair-a oru long-a encode pannunga.</li></ol>",
      code: `long getSubstringWithEqual012(String s) {
    Map<Long, Integer> freq = new HashMap<>();
    long base = 2_000_003L;
    freq.put(0L, 1); // (0, 0) empty prefix
    int c0 = 0, c1 = 0, c2 = 0;
    long count = 0;
    for (int i = 0; i < s.length(); i++) {
        char ch = s.charAt(i);
        if (ch == '0') c0++; else if (ch == '1') c1++; else c2++;
        long key = (long) (c0 - c1) * base + (c1 - c2); // pair-a oru number aakkrom
        count += freq.getOrDefault(key, 0);
        freq.merge(key, 1, Integer::sum);
    }
    return count;
}`,
      time: "O(n)", space: "O(n)",
    },
    {
      no: 14, title: "Maximum sum Rectangle", source: "GFG: Maximum sum Rectangle", difficulty: "Hard", pattern: "row pair + column sums + Kadane", scenario: "2D max sum submatrix", companies: "Google, Amazon",
      question: "<p>R × C matrix-la (negatives irukkalam) maximum sum irukkura sub-rectangle-oda sum return pannanum.</p>",
      example: "Input: M = [[1, 2, -1, -4, -20],\n            [-8, -3, 4, 2, 1],\n            [3, 8, 10, 1, 3],\n            [-4, -1, 1, 7, -6]]\nOutput: 29",
      approach: "<ol><li>Brute force with 2D prefix: ellaa rectangle O(R²C²).</li><li>Top row fix, bottom row keezha pogumbodhu ovvoru column-oda strip sum <code>col[c]</code>-la add pannunga (column-wise prefix).</li><li>Andha 1D array mela Kadane: max subarray sum. Total O(R²·C).</li></ol>",
      code: `int maximumSumRectangle(int R, int C, int[][] M) {
    int best = Integer.MIN_VALUE;
    for (int top = 0; top < R; top++) {
        int[] col = new int[C];
        for (int bottom = top; bottom < R; bottom++) {
            for (int c = 0; c < C; c++) col[c] += M[bottom][c]; // strip sum
            int cur = 0;
            for (int c = 0; c < C; c++) { // Kadane
                cur = Math.max(col[c], cur + col[c]);
                best = Math.max(best, cur);
            }
        }
    }
    return best;
}`,
      time: "O(R² · C)", space: "O(C)",
    },
    {
      no: 15, title: "Largest rectangular sub-matrix whose sum is 0", source: "GFG: Largest rectangular sub-matrix whose sum is 0", difficulty: "Hard", pattern: "row pair + longest zero-sum subarray", scenario: "2D zero sum, max area",
      question: "<p>Matrix-la sum 0 aagura largest area sub-matrix-oda area return pannanum (illana 0).</p>",
      example: "Input: M = [[9, 7, 16, 5],\n            [1, -6, -7, 3],\n            [1, 8, 7, 9],\n            [7, -2, 0, 10]]\nOutput: 6\nWhy: rows 1..3, columns 1..2: -6-7+8+7-2+0 = 0",
      approach: "<ol><li>Top row fix, bottom row extend panni column strip sums build pannunga.</li><li>Strip mela \"Largest subarray with 0 sum\" (first-index map) → width.</li><li>Area = width × (bottom - top + 1), max update.</li></ol>",
      code: `int zeroSumSubmatrixArea(int[][] M) {
    int R = M.length, C = M[0].length, best = 0;
    for (int top = 0; top < R; top++) {
        long[] col = new long[C];
        for (int bottom = top; bottom < R; bottom++) {
            for (int c = 0; c < C; c++) col[c] += M[bottom][c];
            Map<Long, Integer> first = new HashMap<>();
            first.put(0L, -1);
            long sum = 0;
            for (int c = 0; c < C; c++) {
                sum += col[c];
                if (first.containsKey(sum)) {
                    int width = c - first.get(sum); // zero-sum width
                    best = Math.max(best, width * (bottom - top + 1));
                } else first.put(sum, c);
            }
        }
    }
    return best;
}`,
      time: "O(R² · C)", space: "O(C)",
    },
  ],
});
