/* Interview questions + GFG problems for Two Pointers. */
DSAKit.interview({
  intro: "<p>Two pointers question-la code ezhudhuradhu easy, aana interviewer kekuradhu <b>yen pointer move pannra, yen idhu correct</b> nu. Ovvoru question-kum mudhalla neengale answer sollunga (sathama, interview maadhiri), apram open panni check pannunga. Kadaisila GFG classics irukku: LeetCode list-la illadha practice set.</p>",
  questions: [
    {
      q: "Two pointers technique-na enna? Eppo idhu O(n²)-a O(n)-a maathum?",
      a: "<p>Rendu index vachu array-a orey pass-la scan pannradhu. Brute force-la ovvoru pair <code>(i, j)</code>-um check pannrom, adhu O(n²). Sorted array-la oru comparison-la <b>oru full row/column of pairs-a</b> thooki podalam: sum chinnadha irundha <code>left</code>-oda ella pairs-um (current right-oda) chinnadhu dhaan, adhanala <code>left++</code>.</p><p>Ovvoru step-la left or right oru step move aagum, total moves &lt;= n, adhanala O(n). Analogy: cinema hall-la rendu usher rendu end-la irundhu nadandhu varuvaanga, meet aana udane mudinjidum.</p>",
      level: "Easy",
    },
    {
      q: "Two Sum sorted array-la two pointers correct nu eppadi prove pannuvinga?",
      a: "<p><code>arr[left] + arr[right] &lt; target</code> na, <code>arr[left]</code> + (right varaikkum irukura edhu vena) &lt;= <code>arr[left] + arr[right]</code> &lt; target. Adhanala <code>arr[left]</code> endha pair-layum answer aaga mudiyadhu, safe-a <code>left++</code>.</p><p>Same maadhiri sum &gt; target na <code>arr[right]</code>-a eliminate pannalam, <code>right--</code>. Ovvoru step-um oru element-a 'dead' nu prove panni thooki podrom, adhanala answer-a miss panna mudiyadhu. Idhu dhaan interviewer ketkura invariant: <i>answer irundha, adhu eppavume [left, right] range-kulla irukkum</i>.</p>",
      level: "Medium", askedBy: "Google",
    },
    {
      q: "Unsorted array-la Two Sum: sort + two pointers use pannalama, illa HashMap?",
      a: "<p>Original <b>indices</b> return pannanum na sort panna indices maarum, adhanala HashMap dhaan simple: O(n) time, O(n) space. Sort pannanum na <code>int[][] {value, index}</code> pair-a sort pannanum, O(n log n).</p><p>Values mattum podhum, or O(1) extra space venum na sort + two pointers better (O(n log n), O(1)). Interview-la rendaiyum sollunga, trade-off explain pannunga.</p>",
      level: "Easy", askedBy: "Amazon",
    },
    {
      q: "Two pointers vs Binary search: sorted array pair sum-ku edhu better?",
      a: "<p>Binary search approach: ovvoru <code>i</code>-ku <code>target - arr[i]</code>-a binary search pannrom, O(n log n). Two pointers: O(n). Rendum O(1) space.</p><p>Aana oru array romba chinnadhu (m), innoru array romba periya sorted (n) na, chinna array-oda ovvoru element-kum periya array-la binary search: O(m log n), idhu O(m + n)-a vida fast aagalam.</p>",
      level: "Medium",
    },
    {
      q: "Two pointers vs Sliding window: difference enna?",
      a: "<p>Sliding window two pointers-oda oru special case dhaan: rendu pointers-um <b>same direction</b>-la pogum, naduvula irukura <b>contiguous window</b>-oda state (sum, freq map) maintain pannrom.</p><p>Opposite-direction two pointers-la window illa, rendu end values mattum compare pannrom (pair sum, palindrome, container). Clue: 'subarray / substring with condition' na sliding window, 'pair / triplet in sorted array' na opposite two pointers.</p>",
      level: "Easy",
    },
    {
      q: "Same-direction (read/write or slow/fast) pointer pattern eppo use pannanum?",
      a: "<p>In-place-a array-a filter / compress pannanum na: remove element, remove duplicates, move zeroes. <code>read</code> ovvoru element-um paakum, <code>write</code> 'keep pannanum' nu decide aana element-a mattum ezhudhum.</p><pre class=\"kit-code\"><code>int write = 0;\nfor (int read = 0; read &lt; n; read++)\n    if (arr[read] != val) arr[write++] = arr[read]; // keep pannu\nreturn write; // pudhu length</code></pre><p>Invariant: <code>arr[0..write-1]</code> eppavume final answer-oda prefix.</p>",
      level: "Easy",
    },
    {
      q: "3Sum-la duplicate triplets yen varudhu? Eppadi skip pannuvinga?",
      a: "<p>Sorted array-la same value adutthadutthu irukkum. Fix panna <code>i</code> value repeat aana same triplets thirumba varum; inner left/right-um same value-la stop aana repeat aagum.</p><pre class=\"kit-code\"><code>if (i &gt; 0 &amp;&amp; nums[i] == nums[i - 1]) continue;   // outer skip\n...\nif (sum == 0) {\n    res.add(List.of(nums[i], nums[l], nums[r]));\n    while (l &lt; r &amp;&amp; nums[l] == nums[l + 1]) l++;   // inner skip\n    while (l &lt; r &amp;&amp; nums[r] == nums[r - 1]) r--;\n    l++; r--;\n}</code></pre><p>Common bug: <code>nums[i] == nums[i + 1]</code> check pannradhu; adhu <code>[-1,-1,2]</code> maadhiri valid triplet-a miss pannum.</p>",
      level: "Medium", askedBy: "Amazon, Facebook",
    },
    {
      q: "3Sum HashSet<List<Integer>> vachu duplicates remove pannalaame, yen skip logic?",
      a: "<p>Work aagum, aana extra O(k) space, list hashing cost, and interviewer-ku 'sorted order-a use pannala' nu theriyum. Skip logic O(1) extra-la same result tharum, and code clean-a irukkum. Set use pannina, 'idhu optimize pannalam' nu neengale sollunga.</p>",
      level: "Medium",
    },
    {
      q: "kSum (3Sum, 4Sum, 5Sum) general-a complexity enna? Recursion-la eppadi ezhudhuvinga?",
      a: "<p>Sort O(n log n), apram k-2 loops fix panni kadaisi 2-ku two pointers: O(n<sup>k-1</sup>). 3Sum O(n²), 4Sum O(n³).</p><p>Recursive kSum: <code>k == 2</code> na two pointers, illana ovvoru <code>i</code>-a fix panni <code>kSum(i+1, k-1, target - nums[i])</code>. 4Sum-la target periya values-a irundha sum <b>long</b>-la pannunga, illana int overflow.</p>",
      level: "Hard", askedBy: "Amazon",
    },
    {
      q: "Container With Most Water-la yen chinna height pointer-a move pannrom?",
      a: "<p>Area = <code>min(h[l], h[r]) * (r - l)</code>. <code>h[l] &lt; h[r]</code> nu vachukonga. <code>l</code>-a vachuttu <code>r</code>-a ulla nagarthina width kuraiyum, height <code>h[l]</code>-a thaanda mudiyadhu, so area better aagave aagadhu. Adhanala <code>l</code>-oda ella future pairs-um useless, <code>l++</code>.</p><p>Periya pointer-a move pannina best answer-a skip panna chance irukku. Equal na edhu vena move pannalam.</p>",
      level: "Medium", askedBy: "Google, Amazon",
    },
    {
      q: "Trapping Rain Water-la two pointers O(1) space eppadi work aagudhu?",
      a: "<p>Water at i = <code>min(maxLeft, maxRight) - h[i]</code>. Prefix arrays O(n) space. Two pointers trick: <code>leftMax &lt; rightMax</code> na, left side bar-ku right-la kandippa <code>&gt;= rightMax &gt; leftMax</code> wall irukku, adhanala left water = <code>leftMax - h[left]</code> fix-a theriyum, right max exact-a theriya vendaam.</p><pre class=\"kit-code\"><code>while (l &lt; r) {\n    if (h[l] &lt; h[r]) { lMax = Math.max(lMax, h[l]); water += lMax - h[l]; l++; }\n    else            { rMax = Math.max(rMax, h[r]); water += rMax - h[r]; r--; }\n}</code></pre>",
      level: "Hard", askedBy: "Amazon, Google, Microsoft",
    },
    {
      q: "Merge Sorted Array (nums1 has space at end)-la yen back-la irundhu fill pannrom?",
      a: "<p>Front-la irundhu ezhudhina nums1-oda innum merge aagadha values overwrite aagidum. Back-la empty slots irukku, periya values-a <code>k = m + n - 1</code>-la irundhu ezhudhrom, overwrite aagave aagadhu.</p><p>Edge case: nums2 mudinjaa loop stop, nums1 values already correct place-la irukku. nums1 mudinjaa, nums2 remaining-a copy pannanum, adha marakkadheenga.</p>",
      level: "Easy", askedBy: "Microsoft, Meta",
    },
    {
      q: "Linked list-la two pointers: fast/slow vachu enna enna pannalam?",
      a: "<p>Middle node (fast 2 step, slow 1 step: fast end-ku poga slow middle-la), cycle detection (Floyd: meet aana cycle irukku), cycle start, nth node from end (fast-a n step munnadi anuppi apram rendu-um 1 step), palindrome list (middle find + second half reverse).</p><p>Linked list-la random access illa, adhanala opposite-end pointers difficult; doubly linked list-la mattum possible (tail-la irundhu prev).</p>",
      level: "Medium",
    },
    {
      q: "while (left < right) vs while (left <= right): eppo edhu?",
      a: "<p>Pair problems-la (two sum, palindrome, container) <b>rendu distinct</b> elements venum, adhanala <code>left &lt; right</code>. <code>&lt;=</code> pottaa same element-a rendu murai use panniduveenga (target = 2 * arr[i] case-la wrong answer).</p><p>Squares of Sorted Array maadhiri ovvoru element-aiyum process pannanum na <code>left &lt;= right</code>, illana middle element miss aagum.</p>",
      level: "Easy",
    },
    {
      q: "Dry run: arr = [1, 2, 3, 4, 6], target = 6. Two-sum pointers enna output?",
      a: "<p>l=0, r=4: 1+6=7 &gt; 6, r 4→3.<br>l=0, r=3: 1+4=5 &lt; 6, l 0→1.<br>l=1, r=3: 2+4=6 == 6, answer <b>[1, 3]</b> (0-based).</p><p>Total 3 steps. Brute force 10 pairs paathirukkum. Interview-la idha maadhiri table pottu sollunga: l, r, sum, decision.</p>",
      level: "Easy",
    },
    {
      q: "Pair sum-la duplicates irundha, ella pairs-oda count eppadi edupeenga?",
      a: "<p>Sum match aana, <code>arr[l] == arr[r]</code> na naduvula irukura ellam same value: count += <code>len * (len - 1) / 2</code>, break. Illana left-la same value ethana (cl), right-la ethana (cr) count panni <code>count += cl * cr</code>, rendu block-aiyum skip pannunga.</p><p>Example [1,1,2,2,2], target 3: cl=2, cr=3, answer 6. Simple <code>l++; r--;</code> pannina 2 mattum varum: common bug.</p>",
      level: "Medium",
    },
    {
      q: "Negative numbers irundha two pointers work aagumaa?",
      a: "<p>Opposite-direction pair sum-ku aagum, sorted-a irundha podhum; negatives order-a maathala. Aana <b>sliding window</b> 'sum &gt;= k' maadhiri problems-la negatives irundha window shrink pannumbodhu sum monotonic-a kuraiyaadhu, adhanala break aagum; angu prefix sum + HashMap / deque venum.</p><p>Squares of Sorted Array-la negatives dhaan twist: periya square rendu end-la edhaavadhu oru place-la irukkum.</p>",
      level: "Medium",
    },
    {
      q: "Overflow edge case two pointers-la enga varum?",
      a: "<p><code>arr[l] + arr[r]</code> rendu ~10<sup>9</sup> values-na int overflow. 4Sum-la naalu values add pannumbodhu definitely: <code>long sum = (long) a + b + c + d;</code>. Container-la <code>height * width</code> 10<sup>4</sup> * 10<sup>5</sup> safe, aana constraints check pannunga. Pythagorean triplet-la <code>a*a</code> square pannumbodhu long use pannunga.</p>",
      level: "Medium",
    },
    {
      q: "Valid Palindrome II (at most one delete): greedy-a skip panna correct-aa?",
      a: "<p>Mismatch varumbodhu rendu choices: left char-a skip or right char-a skip. Rendaiyum try pannanum (<code>isPal(l+1, r) || isPal(l, r-1)</code>); oru side mattum greedy-a choose pannina 'abcbca'-type cases-la fail.</p><p>Oru mismatch-ku mattum branch pannrom, adhanala total O(n), O(1) space. 'At most k deletes' follow-up vandha adhu DP (LCS with reverse) aagum.</p>",
      level: "Medium", askedBy: "Meta",
    },
    {
      q: "Is Subsequence follow-up: billions of s strings, orey t. Eppadi optimize pannuvinga?",
      a: "<p>Normal two pointers ovvoru s-kum O(|t|). Follow-up-la t-a preprocess pannunga: ovvoru character-kum adhoda indices list (<code>Map&lt;Character, List&lt;Integer&gt;&gt;</code>). Apram s-oda ovvoru char-kum 'current position-a vida periya first index'-a binary search pannrom.</p><p>Per query O(|s| log |t|). Two pointers + preprocessing + binary search combo: idhu dhaan expected answer.</p>",
      level: "Hard", askedBy: "Google",
    },
    {
      q: "Boats to Save People-la heaviest + lightest pairing yen greedy-a correct?",
      a: "<p>Sort pannunga. Heaviest person (right) kandippa oru boat edukkanum. Avanoda pair aaga best candidate lightest (left): lightest kooda fit aagala na yaarum fit aaga maattaanga. Fit aana rendu perum, illana heaviest mattum: <code>right--</code> eppavume, <code>left++</code> fit aana mattum. Exchange argument vachu prove pannalam. O(n log n).</p>",
      level: "Medium",
    },
    {
      q: "Common bugs two pointers code-la enna enna?",
      a: "<ul><li>Pointer move pannave marandhu infinite loop (match aana udane <code>l++; r--</code> illama).</li><li>Unsorted array-la opposite pointers apply pannradhu.</li><li>Duplicate skip loop-la <code>l &lt; r</code> bound check illama index out of range.</li><li>Merge-la oru array mudinja apram innoru array-oda remaining-a copy pannama vidradhu.</li><li><code>&lt;</code> vs <code>&lt;=</code> confusion (same element rendu murai).</li></ul>",
      level: "Easy",
    },
    {
      q: "Interviewer: 'O(1) extra space-la pannunga'. Two pointers eppadi help pannum?",
      a: "<p>HashMap / extra array use pannra solutions-a two pointers in-place-a maathalam: remove duplicates (write pointer), reverse array (swap ends), Dutch flag sort 0/1/2 (low, mid, high), rotate array (3 reversals), trapping water (leftMax/rightMax variables). Sort allowed na pair problems kooda HashMap illama. Note: Java <code>Arrays.sort(int[])</code> quicksort, O(log n) stack, adha mention pannunga.</p>",
      level: "Medium", askedBy: "Microsoft",
    },
    {
      q: "Dutch National Flag (0, 1, 2 sort)-la mid pointer yen 2-a swap pannumbodhu increment aagadhu?",
      a: "<p><code>arr[mid] == 2</code> na <code>high</code>-oda swap pannrom; <code>high</code>-la irundhu vandha value innum check pannala (0, 1, 2 edhu vena irukkalam), adhanala <code>mid</code> same place-la irukkanum, <code>high--</code> mattum. 0 swap-la <code>low</code>-la irundhu varadhu already processed 1 dhaan, adhanala <code>low++, mid++</code> rendum safe.</p>",
      level: "Medium", askedBy: "Amazon, Microsoft",
    },
    {
      q: "Count pairs with sum < target: two pointers-la eppadi oru step-la niraya pairs count pannrom?",
      a: "<p>Sorted array-la <code>arr[l] + arr[r] &lt; target</code> na, <code>l</code>-oda <code>l+1 .. r</code> ellam kooda pair valid (avanga ellam <code>arr[r]</code>-a vida chinna or equal). Adhanala <code>count += r - l; l++</code>. Illana <code>r--</code>.</p><pre class=\"kit-code\"><code>while (l &lt; r) {\n    if (arr[l] + arr[r] &lt; target) { count += r - l; l++; }\n    else r--;\n}</code></pre><p>Idhe trick 3Sum Smaller, Count Triangles-la use aagum.</p>",
      level: "Medium",
    },
    {
      q: "Two sorted arrays merge-la stable merge-na enna? Merge sort-ku yen mukkiyam?",
      a: "<p>Equal values vandha left array element-a mudhalla podanum: <code>if (a[i] &lt;= b[j])</code>, <code>&lt;</code> illa. Appo equal keys-oda original order maaradhu (stable). Objects-a multiple keys-la sort pannumbodhu (first by name, then by age) stability illana previous order kettupoidum.</p>",
      level: "Easy",
    },
  ],
  gfg: [
    {
      no: 1, title: "Segregate 0s and 1s", source: "GFG: Segregate 0s and 1s", difficulty: "Easy", pattern: "opposite ends swap", scenario: "Binary array-a in-place-a partition pannradhu",
      question: "<p>0 and 1 mattum irukura array kudupaanga. Ella 0-um left side, ella 1-um right side varanum, in-place, oru pass-la.</p>",
      example: "Input: arr = [0,0,1,1,0]\nOutput: [0,0,0,1,1]",
      approach: "<ol><li>Brute: 0-s count panni overwrite pannalam (2 pass). Interviewer one pass kekpaanga.</li><li><code>left = 0</code>, <code>right = n-1</code>. <code>arr[left] == 0</code> na correct place, <code>left++</code>. <code>arr[right] == 1</code> na <code>right--</code>.</li><li>Rendum thappaana place-la (left-la 1, right-la 0) irundha swap panni rendaiyum move pannunga.</li></ol>",
      code: `void segregate0and1(int[] arr) {
    int left = 0, right = arr.length - 1;
    while (left < right) {
        if (arr[left] == 0) left++;          // already correct side
        else if (arr[right] == 1) right--;   // idhuvum correct side
        else {                               // left-la 1, right-la 0: swap
            arr[left] = 0; arr[right] = 1;
            left++; right--;
        }
    }
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 2, title: "Union of 2 Sorted with Duplicates", source: "GFG: Union of 2 Sorted with Duplicates", difficulty: "Easy", pattern: "merge two arrays", scenario: "Rendu sorted arrays-a merge panni distinct values",
      question: "<p>Rendu sorted arrays (duplicates irukkalam). Union-la irukura distinct elements-a sorted order-la return pannanum.</p>",
      example: "Input: a = [1,2,2,3,4], b = [2,3,5]\nOutput: [1,2,3,4,5]",
      approach: "<ol><li>Brute: TreeSet-la ellathaiyum podunga, O((n+m) log(n+m)).</li><li>Merge step: <code>i</code>, <code>j</code>. Chinna value-a eduthu, result-oda last value-ku equal illana mattum add pannunga.</li><li>Equal na onna add panni rendu pointer-um move. Kadaisila remaining elements-um same duplicate check-oda add.</li></ol>",
      code: `List<Integer> findUnion(int[] a, int[] b) {
    List<Integer> res = new ArrayList<>();
    int i = 0, j = 0;
    while (i < a.length || j < b.length) {
        int v;
        if (j == b.length || (i < a.length && a[i] <= b[j])) v = a[i++];
        else v = b[j++];
        // last add pannadhukku equal illana mattum add
        if (res.isEmpty() || res.get(res.size() - 1) != v) res.add(v);
    }
    return res;
}`,
      time: "O(n + m)", space: "O(1) extra (output thavira)",
    },
    {
      no: 3, title: "Intersection of Two Sorted Arrays", source: "GFG: Intersection of Two Sorted Arrays", difficulty: "Easy", pattern: "merge two arrays", scenario: "Rendu arrays-layum common values",
      question: "<p>Rendu sorted arrays. Rendulaiyum irukura distinct common elements-a sorted order-la return pannanum.</p>",
      example: "Input: a = [1,1,2,2,2,4], b = [2,2,4,4]\nOutput: [2,4]",
      approach: "<ol><li>Brute: a-oda ovvoru element-kum b-la search, O(n·m).</li><li>Two pointers: <code>a[i] &lt; b[j]</code> na <code>i++</code> (a[i] b-la varave varaadhu), <code>&gt;</code> na <code>j++</code>.</li><li>Equal na last add pannadhu illana add, rendu pointer-um move.</li></ol>",
      code: `List<Integer> intersection(int[] a, int[] b) {
    List<Integer> res = new ArrayList<>();
    int i = 0, j = 0;
    while (i < a.length && j < b.length) {
        if (a[i] < b[j]) i++;
        else if (a[i] > b[j]) j++;
        else {
            if (res.isEmpty() || res.get(res.size() - 1) != a[i]) res.add(a[i]);
            i++; j++;
        }
    }
    return res;
}`,
      time: "O(n + m)", space: "O(1) extra",
    },
    {
      no: 4, title: "Common in 3 Sorted Arrays", source: "GFG: Common in 3 Sorted Arrays", difficulty: "Easy", pattern: "three pointers", scenario: "Moonu sorted arrays-la common values",
      question: "<p>Moonu sorted arrays. Moonu-layum irukura common elements (distinct) sorted-a return pannunga. Illana empty list.</p>",
      example: "Input: a = [1,5,10,20,40,80], b = [6,7,20,80,100], c = [3,4,15,20,30,70,80,120]\nOutput: [20,80]",
      approach: "<ol><li>Moonu pointers <code>i, j, k</code>.</li><li>Moonum equal na add (duplicate illama), moonaiyum move.</li><li>Illana smallest value-oda pointer-a mattum move pannunga: adhu matha rendu arrays-la kandippa varaadhu (avanga current value already periyadhu).</li></ol>",
      code: `List<Integer> commonElements(int[] a, int[] b, int[] c) {
    List<Integer> res = new ArrayList<>();
    int i = 0, j = 0, k = 0;
    while (i < a.length && j < b.length && k < c.length) {
        if (a[i] == b[j] && b[j] == c[k]) {
            if (res.isEmpty() || res.get(res.size() - 1) != a[i]) res.add(a[i]);
            i++; j++; k++;
        } else {
            int min = Math.min(a[i], Math.min(b[j], c[k]));
            if (a[i] == min) i++;   // smallest-a mattum munnaadi anuppu
            if (b[j] == min) j++;
            if (c[k] == min) k++;
        }
    }
    return res;
}`,
      time: "O(n1 + n2 + n3)", space: "O(1) extra",
    },
    {
      no: 5, title: "Pair with given sum in a sorted array", source: "GFG: Pair with given sum in a sorted array", difficulty: "Easy", pattern: "opposite ends + counting duplicates", scenario: "Duplicates irukkumbodhu ella pairs-aiyum count pannradhu",
      question: "<p>Sorted array and <code>target</code>. <code>i &lt; j</code> and <code>arr[i] + arr[j] == target</code> aagura pairs ethana nu count pannunga (duplicates irukkalam).</p>",
      example: "Input: arr = [-1,1,5,5,7], target = 6\nOutput: 3\nWhy: (-1,7), (1,5), (1,5)",
      approach: "<ol><li>Sum chinnadhu na <code>l++</code>, periyadhu na <code>r--</code>.</li><li>Match aana: <code>arr[l] == arr[r]</code> na naduvula ellam same value, <code>len*(len-1)/2</code> add panni stop.</li><li>Illana left same-value block size <code>cl</code>, right block size <code>cr</code> count panni <code>cl * cr</code> add, rendu block-aiyum thaandunga.</li></ol>",
      code: `int countPairs(int[] arr, int target) {
    int l = 0, r = arr.length - 1, count = 0;
    while (l < r) {
        int sum = arr[l] + arr[r];
        if (sum < target) l++;
        else if (sum > target) r--;
        else {
            if (arr[l] == arr[r]) {              // naduvula ellam same value
                int len = r - l + 1;
                count += len * (len - 1) / 2;
                break;
            }
            int cl = 1, cr = 1;
            while (l + 1 < r && arr[l + 1] == arr[l]) { l++; cl++; }
            while (r - 1 > l && arr[r - 1] == arr[r]) { r--; cr++; }
            count += cl * cr;
            l++; r--;
        }
    }
    return count;
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 6, title: "Sum Pair closest to target", source: "GFG: Sum Pair closest to target", difficulty: "Easy", pattern: "opposite ends + best tracking", scenario: "Exact match illama closest pair",
      question: "<p>Array (sorted illa) and <code>target</code>. Sum target-ku closest-a irukura pair return pannunga. Tie na absolute difference (<code>b - a</code>) periyadha irukura pair. Pair illana empty.</p>",
      example: "Input: arr = [10,30,20,5], target = 25\nOutput: [5,20]\nWhy: 5+20 = 25 exact",
      approach: "<ol><li>Sort pannunga.</li><li><code>l, r</code> ends-la. Ovvoru step-la <code>|sum - target|</code> best-a vida chinnadha (or equal and pair spread periyadhu) na update.</li><li>Sum &lt; target na <code>l++</code> (sum increase aaganum), illana <code>r--</code>. Exact match vandha adhu dhaan best diff, aana spread tie-break-ku first match-e periya spread (outer-most).</li></ol>",
      code: `List<Integer> sumClosest(int[] arr, int target) {
    int[] a = arr.clone();
    Arrays.sort(a);
    List<Integer> res = new ArrayList<>();
    int l = 0, r = a.length - 1, bestDiff = Integer.MAX_VALUE;
    while (l < r) {
        int sum = a[l] + a[r];
        int diff = Math.abs(sum - target);
        // first time a diff vandha adhu dhaan widest pair, so strictly chinnadha mattum update
        if (diff < bestDiff) {
            bestDiff = diff;
            res = new ArrayList<>(List.of(a[l], a[r]));
        }
        if (sum < target) l++;
        else if (sum > target) r--;
        else break;                           // exact match, idhukku mela better illa
    }
    return res;
}`,
      time: "O(n log n)", space: "O(n) copy (in-place sort pannina O(1))",
    },
    {
      no: 7, title: "Find Pair Given Difference", source: "GFG: Find Pair Given Difference", difficulty: "Easy", pattern: "same direction pointers", scenario: "Sum illa, difference kekumbodhu",
      question: "<p>Array and <code>x</code> (x &gt;= 0). <code>arr[j] - arr[i] == x</code> aagura pair (i != j) irukka nu sollunga.</p>",
      example: "Input: arr = [5,20,3,2,50,80], x = 78\nOutput: true\nWhy: 80 - 2 = 78",
      approach: "<ol><li>Difference-ku opposite ends work aagadhu: rendu end move pannina diff edhu pakkam pogum nu clear illa.</li><li>Sort panni rendu pointers-um left-la irundhu: <code>i = 0, j = 1</code>.</li><li><code>diff &lt; x</code> na <code>j++</code> (diff periyadhu aaganum), <code>diff &gt; x</code> na <code>i++</code>. <code>i == j</code> aana <code>j++</code> (same element venaam; x = 0 case).</li></ol>",
      code: `boolean findPair(int[] arr, int x) {
    int[] a = arr.clone();
    Arrays.sort(a);
    int i = 0, j = 1;
    while (j < a.length) {
        if (i == j) { j++; continue; }       // same index pair venaam
        long diff = (long) a[j] - a[i];
        if (diff == x) return true;
        if (diff < x) j++;                   // gap periyadhu aaganum
        else i++;                            // gap kuraiyanum
    }
    return false;
}`,
      time: "O(n log n)", space: "O(n) copy",
    },
    {
      no: 8, title: "Triplet Sum in Array", source: "GFG: Triplet Sum in Array", difficulty: "Medium", pattern: "fix one + two pointers", scenario: "Triplet irukka illaya nu mattum",
      question: "<p>Array and <code>target</code>. Moonu distinct index elements sum target aagudha nu true/false.</p>",
      example: "Input: arr = [1,4,45,6,10,8], target = 13\nOutput: true\nWhy: 1 + 4 + 8",
      approach: "<ol><li>Brute: 3 loops O(n³).</li><li>Sort. Ovvoru <code>i</code>-a fix panni, <code>i+1 .. n-1</code>-la two-sum for <code>target - a[i]</code>.</li><li>Existence mattum kekuraanga, adhanala duplicate skip optional; match vandha udane return.</li></ol>",
      code: `boolean hasTripletSum(int[] arr, int target) {
    int[] a = arr.clone();
    Arrays.sort(a);
    int n = a.length;
    for (int i = 0; i < n - 2; i++) {
        int l = i + 1, r = n - 1;
        while (l < r) {
            long sum = (long) a[i] + a[l] + a[r];
            if (sum == target) return true;
            if (sum < target) l++; else r--;
        }
    }
    return false;
}`,
      time: "O(n²)", space: "O(n) copy",
    },
    {
      no: 9, title: "Count the triplets", source: "GFG: Count the triplets", difficulty: "Medium", pattern: "fix largest + two pointers", scenario: "Sum target array-kulla irukkura value",
      question: "<p>Distinct integers array. <code>arr[i] + arr[j] == arr[k]</code> aagura triplets ethana nu count pannunga.</p>",
      example: "Input: arr = [1,5,3,2]\nOutput: 2\nWhy: 1+2 = 3, 2+3 = 5",
      approach: "<ol><li>Sort pannunga. Ippo <code>arr[k]</code> (sum) eppavume periya element.</li><li><code>k</code>-a right-la irundhu fix panni, <code>0 .. k-1</code>-la two-sum for target <code>arr[k]</code>.</li><li>Match aana count++, <code>l++, r--</code> (distinct values, so safe).</li></ol>",
      code: `int countTriplet(int[] arr) {
    int[] a = arr.clone();
    Arrays.sort(a);
    int count = 0;
    for (int k = a.length - 1; k >= 2; k--) {   // a[k] dhaan sum
        int l = 0, r = k - 1;
        while (l < r) {
            int sum = a[l] + a[r];
            if (sum == a[k]) { count++; l++; r--; }
            else if (sum < a[k]) l++;
            else r--;
        }
    }
    return count;
}`,
      time: "O(n²)", space: "O(n) copy",
    },
    {
      no: 10, title: "Count triplets with sum smaller than X", source: "GFG: Count triplets with sum smaller than X", difficulty: "Medium", pattern: "fix one + count range", scenario: "Exact illa, less-than count",
      question: "<p>Distinct integers array and <code>sum</code>. Sum-ai vida strictly chinna sum varura triplets ethana?</p>",
      example: "Input: arr = [-2,0,1,3], sum = 2\nOutput: 2\nWhy: (-2,0,1), (-2,0,3)",
      approach: "<ol><li>Sort. <code>i</code> fix.</li><li><code>a[i] + a[l] + a[r] &lt; sum</code> na <code>l</code>-oda <code>l+1..r</code> ellame valid: <code>count += r - l</code>, <code>l++</code>.</li><li>Illana <code>r--</code>. Oru step-la pala triplets count, adhanala O(n²).</li></ol>",
      code: `long countTriplets(int[] arr, int sum) {
    int[] a = arr.clone();
    Arrays.sort(a);
    int n = a.length;
    long count = 0;
    for (int i = 0; i < n - 2; i++) {
        int l = i + 1, r = n - 1;
        while (l < r) {
            if ((long) a[i] + a[l] + a[r] < sum) {
                count += r - l;   // l kooda l+1..r ellam valid
                l++;
            } else r--;
        }
    }
    return count;
}`,
      time: "O(n²)", space: "O(n) copy",
    },
    {
      no: 11, title: "Count the number of possible triangles", source: "GFG: Count the number of possible triangles", difficulty: "Medium", pattern: "fix largest + count range", scenario: "Inequality condition-a two pointers-la count pannradhu",
      question: "<p>Positive integers array (side lengths). Ethana triangles form pannalam? Condition: rendu chinna sides sum &gt; periya side.</p>",
      example: "Input: arr = [4,6,3,7]\nOutput: 3\nWhy: (3,4,6), (4,6,7), (3,6,7)",
      approach: "<ol><li>Sort panna, <code>a[l] + a[r] &gt; a[k]</code> (l &lt; r &lt; k) check pannina podhum; matha rendu inequalities automatic-a true.</li><li><code>k</code>-a largest-a fix, <code>l = 0, r = k-1</code>.</li><li><code>a[l] + a[r] &gt; a[k]</code> na <code>l..r-1</code> ellam <code>r</code> kooda valid: <code>count += r - l</code>, <code>r--</code>. Illana <code>l++</code>.</li></ol>",
      code: `int countTriangles(int[] arr) {
    int[] a = arr.clone();
    Arrays.sort(a);
    int count = 0;
    for (int k = a.length - 1; k >= 2; k--) {   // a[k] periya side
        int l = 0, r = k - 1;
        while (l < r) {
            if (a[l] + a[r] > a[k]) {
                count += r - l;   // l..r-1 ellam r kooda triangle
                r--;
            } else l++;
        }
    }
    return count;
}`,
      time: "O(n²)", space: "O(n) copy",
    },
    {
      no: 12, title: "Pythagorean Triplet", source: "GFG: Pythagorean Triplet", difficulty: "Medium", pattern: "fix largest + two pointers on squares", scenario: "Transform panni (square) apram two pointers",
      question: "<p>Array-la <code>a² + b² = c²</code> aagura triplet irukka nu sollunga.</p>",
      example: "Input: arr = [3,2,4,6,5]\nOutput: true\nWhy: 3² + 4² = 5²",
      approach: "<ol><li>Ovvoru element-aiyum square pannunga (<code>long</code>, overflow avoid), sort pannunga.</li><li>Ippo idhu 'Count the triplets' maadhiri: <code>c²</code>-a right-la irundhu fix, left part-la two-sum.</li><li>Negatives irundhalum square positive aagidum, adhanala sort correct.</li></ol>",
      code: `boolean checkTriplet(int[] arr) {
    int n = arr.length;
    long[] sq = new long[n];
    for (int i = 0; i < n; i++) sq[i] = (long) arr[i] * arr[i];
    Arrays.sort(sq);
    for (int k = n - 1; k >= 2; k--) {      // sq[k] = c square
        int l = 0, r = k - 1;
        while (l < r) {
            long s = sq[l] + sq[r];
            if (s == sq[k]) return true;
            if (s < sq[k]) l++; else r--;
        }
    }
    return false;
}`,
      time: "O(n²)", space: "O(n)",
    },
    {
      no: 13, title: "Find the closest pair from two arrays", source: "GFG: Find the closest pair from two arrays", difficulty: "Medium", pattern: "opposite ends across two arrays", scenario: "Oru element ovvoru array-la irundhu",
      question: "<p>Rendu sorted arrays <code>a</code>, <code>b</code> and <code>x</code>. <code>a</code>-la oru element, <code>b</code>-la oru element eduthu sum <code>x</code>-ku closest-a irukura pair return pannunga.</p>",
      example: "Input: a = [1,4,5,7], b = [10,20,30,40], x = 32\nOutput: [1,30]",
      approach: "<ol><li>Brute: ella pairs O(n·m).</li><li><code>i = 0</code> (a-oda start), <code>j = m-1</code> (b-oda end). Rendu arrays-um serndhu oru sorted array maadhiri behave aagum.</li><li>Best diff update. <code>sum &gt; x</code> na <code>j--</code>, illana <code>i++</code>.</li></ol>",
      code: `int[] closestPair(int[] a, int[] b, int x) {
    int i = 0, j = b.length - 1;
    int[] best = new int[2];
    long bestDiff = Long.MAX_VALUE;
    while (i < a.length && j >= 0) {
        long sum = (long) a[i] + b[j];
        long diff = Math.abs(sum - x);
        if (diff < bestDiff) { bestDiff = diff; best[0] = a[i]; best[1] = b[j]; }
        if (sum > x) j--;       // sum kuraiyanum
        else if (sum < x) i++;  // sum koodanum
        else break;             // exact
    }
    return best;
}`,
      time: "O(n + m)", space: "O(1)",
    },
    {
      no: 14, title: "Find pairs with given sum in doubly linked list", source: "GFG: Find pairs with given sum in doubly linked list", difficulty: "Medium", pattern: "opposite ends on DLL", scenario: "Array illa, sorted doubly linked list",
      question: "<p>Sorted doubly linked list (distinct values) and <code>target</code>. Sum target aagura ella pairs-aiyum list pannunga.</p>",
      example: "Input: 1 &lt;-&gt; 2 &lt;-&gt; 4 &lt;-&gt; 5 &lt;-&gt; 6 &lt;-&gt; 8 &lt;-&gt; 9, target = 7\nOutput: [[1,6],[2,5]]",
      approach: "<ol><li><code>left = head</code>, <code>right</code> = tail (oru walk-la poi kandupidinga).</li><li>Array maadhiri: sum chinnadhu na <code>left = left.next</code>, periyadhu na <code>right = right.prev</code>.</li><li>Stop condition: <code>left != right</code> and <code>right.next != left</code> (cross aagidakoodadhu).</li></ol>",
      code: `List<List<Integer>> findPairsWithGivenSum(Node head, int target) {
    List<List<Integer>> res = new ArrayList<>();
    if (head == null) return res;
    Node left = head, right = head;
    while (right.next != null) right = right.next;   // tail-ku po
    while (left != right && right.next != left) {     // cross aagura varaikkum
        int sum = left.val + right.val;
        if (sum == target) {
            res.add(List.of(left.val, right.val));
            left = left.next;
            right = right.prev;
        } else if (sum < target) left = left.next;
        else right = right.prev;
    }
    return res;
}`,
      time: "O(n)", space: "O(1) extra",
    },
    {
      no: 15, title: "Smallest Difference Triplet from Three arrays", source: "GFG: Smallest Difference triplet from three arrays", difficulty: "Medium", pattern: "three pointers, move the minimum", scenario: "Moonu arrays-la irundhu oru-oru element, max - min minimise",
      question: "<p>Moonu same-size arrays. Ovvoru array-la irundhu oru element eduthu, <code>max - min</code> minimum aagura triplet return pannunga (decreasing order-la).</p>",
      example: "Input: a = [5,2,8], b = [10,7,12], c = [9,14,6]\nOutput: [7,6,5]\nWhy: 7 - 5 = 2 smallest range",
      approach: "<ol><li>Moonaiyum sort. <code>i, j, k = 0</code>.</li><li>Current triplet-oda range = max - min, best-a vida chinnadha update.</li><li>Range kuraikka ore vazhi: <b>minimum</b>-a increase pannradhu (max-a kuraikka mudiyadhu, pointers munnaadi mattum pogum). Adhanala min irukura pointer-a move.</li><li>Ethavadhu oru array mudinjaa stop.</li></ol>",
      code: `int[] smallestDifferenceTriplet(int[] a, int[] b, int[] c) {
    a = a.clone(); b = b.clone(); c = c.clone();
    Arrays.sort(a); Arrays.sort(b); Arrays.sort(c);
    int i = 0, j = 0, k = 0;
    int[] best = new int[3];
    long bestRange = Long.MAX_VALUE;
    while (i < a.length && j < b.length && k < c.length) {
        int mx = Math.max(a[i], Math.max(b[j], c[k]));
        int mn = Math.min(a[i], Math.min(b[j], c[k]));
        if ((long) mx - mn < bestRange) {
            bestRange = (long) mx - mn;
            int mid = a[i] + b[j] + c[k] - mx - mn;   // naduvula irukura value
            best = new int[]{mx, mid, mn};
        }
        if (a[i] == mn) i++;              // minimum-a mattum munnaadi anuppu
        else if (b[j] == mn) j++;
        else k++;
    }
    return best;
}`,
      time: "O(n log n)", space: "O(n) copies",
    },
    {
      no: 16, title: "Merge Without Extra Space", source: "GFG: Merge Without Extra Space", difficulty: "Hard", pattern: "two pointers + gap method", scenario: "Rendu sorted arrays-a O(1) space-la merge",
      question: "<p>Rendu sorted arrays <code>a</code> (size n), <code>b</code> (size m). Extra array illama merge pannanum: final-la <code>a</code>-la first n smallest, <code>b</code>-la remaining, rendum sorted.</p>",
      example: "Input: a = [1,3,5,7], b = [0,2,6,8,9]\nOutput: a = [0,1,2,3], b = [5,6,7,8,9]",
      approach: "<ol><li>Simple O(1) approach: <code>i = n-1</code> (a-oda periya), <code>j = 0</code> (b-oda chinna). <code>a[i] &gt; b[j]</code> na swap, <code>i--, j++</code>; illana stop. Ippo a-la ellam b-a vida chinnadhu.</li><li>Apram rendaiyum thani-thaniya sort. Total O((n+m) log(n+m)).</li><li>Follow-up (Shell sort gap method): gap = ceil((n+m)/2), rendu array-um serndhu oru array maadhiri vachu gap distance-la compare + swap, gap paadhi aaganum, gap 1 varaikkum.</li></ol>",
      code: `void mergeArrays(int[] a, int[] b) {
    int i = a.length - 1, j = 0;
    // a-oda periya values-a b-oda chinna values kooda swap
    while (i >= 0 && j < b.length && a[i] > b[j]) {
        int t = a[i]; a[i] = b[j]; b[j] = t;
        i--; j++;
    }
    Arrays.sort(a);
    Arrays.sort(b);
}`,
      time: "O((n + m) log(n + m))", space: "O(1) extra (sort stack thavira)",
    },
  ],
});
