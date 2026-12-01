/* Arrays: interview questions (Tanglish) + GeeksforGeeks classics (not repeated from problems.js). */
DSAKit.interview({
  intro: "<p>Arrays dhaan ella interview-oda first round. Code ezhudhuradhu mattum podhadhu: <b>brute force enna, yen slow, optimal eppadi, edge case enna</b> nu solla theriyanum. Ovvoru question-kum mudhalla neengale answer sollunga, apram open panni check pannunga. Kadaisila GFG classics irukku: problems.js-la irukura LeetCode staples-a repeat pannala.</p>",
  questions: [
    {
      q: "Array-la arr[i] access O(1) yen? Linked list-la yen O(n)?",
      a: `<p>Array <b>contiguous memory</b>-la irukkum. Address = <code>base + i × elementSize</code>: oru multiplication, oru addition, adhanala i evlo periya value-a irundhaalum O(1) dhaan. Theatre-la seat number theriyum na direct-a andha seat-ku poidalam, maadhiri.</p>
<p>Linked list nodes memory-la scatter-a irukkum, address formula illa, head-la irundhu <code>next</code> follow panni i steps poganum, so O(n). Bonus point: contiguous-a irukuradhaala array CPU cache-friendly kooda.</p>`,
      level: "Easy",
    },
    {
      q: "Array-la middle-la insert / delete panna cost enna? End-la?",
      a: `<p>Index <code>i</code>-la insert panna, <code>i..n-1</code> ellathaiyum oru step right-ku shift pannanum: worst case O(n). Delete-um same, left-ku shift. End-la insert / delete O(1) (space irundha).</p>
<pre class="kit-code"><code>// pos-la val insert pannu, size &lt; capacity nu assume
for (int i = size; i &gt; pos; i--) arr[i] = arr[i - 1];   // right-ku shift
arr[pos] = val;
size++;</code></pre>
<p>Cinema queue-la naduvula oruthar nozhanja, pinnaadi irukura ellarum oru step pinnadi poganum: adhe idea.</p>`,
      level: "Easy",
    },
    {
      q: "Java-la int[] vs ArrayList&lt;Integer&gt; enna difference? Eppo edhu use pannuveenga?",
      a: `<ul><li><code>int[]</code>: fixed size, primitives direct-a store aagum, fast, memory kammi.</li>
<li><code>ArrayList&lt;Integer&gt;</code>: dynamic size, aana Integer objects (boxing): ovvoru element-kum extra memory + unboxing cost.</li>
<li>Size munnadiye theriyum, performance mukkiyam na <code>int[]</code>. Size theriyaadhu, add/remove adikkadi na ArrayList.</li></ul>
<p>Trap: <code>list.get(i) == list.get(j)</code> Integer-la reference compare aagum: -128..127 range-ku mela false varalam. <code>.equals()</code> use pannunga.</p>`,
      level: "Easy",
    },
    {
      q: "ArrayList.add() amortized O(1) nu solraanga. Eppadi? Worst case enna?",
      a: `<p>Internal array full aana, Java 1.5× periya pudhu array create panni ellathaiyum copy pannum: andha oru add O(n). Aana resize rare-a dhaan nadakkum: n adds-ku mothama copy aana elements ≈ n + n/1.5 + n/2.25 + ... = O(n). Adhanala per add average O(1) = <b>amortized O(1)</b>.</p>
<p>Single add worst case O(n). Size munnadiye theriyum na <code>new ArrayList&lt;&gt;(n)</code> kuduthaa resize-e varaadhu.</p>`,
      level: "Medium",
    },
    {
      q: "Kadane's algorithm: ellame negative numbers irundha enna aagum? Common bug enna?",
      a: `<p>Bug: <code>maxSum = 0</code>-nu start pannradhu. <code>[-3, -1, -2]</code>-ku 0 return aagum, aana empty subarray allowed illa; correct answer -1.</p>
<pre class="kit-code"><code>int maxSubArray(int[] arr) {
    int cur = arr[0], best = arr[0];          // first element-la start
    for (int i = 1; i &lt; arr.length; i++) {
        cur = Math.max(arr[i], cur + arr[i]); // pudhusa start or extend
        best = Math.max(best, cur);
    }
    return best;
}</code></pre>
<p>Dry run <code>[-3,-1,-2]</code>: cur -3 → -1 → -2 (≥ -3, so -2), best -3 → -1 → -1. Answer -1.</p>`,
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Kadane follow-up: max sum mattum illa, andha subarray-oda start, end index-um venum.",
      a: `<p>Pudhusa start pannra moment-la (<code>cur + arr[i] &lt; arr[i]</code>) <code>tempStart = i</code> vachukonga. <code>best</code> update aagum podhu <code>start = tempStart, end = i</code>.</p>
<pre class="kit-code"><code>int cur = arr[0], best = arr[0], start = 0, end = 0, tempStart = 0;
for (int i = 1; i &lt; arr.length; i++) {
    if (arr[i] &gt; cur + arr[i]) { cur = arr[i]; tempStart = i; }   // reset
    else cur += arr[i];
    if (cur &gt; best) { best = cur; start = tempStart; end = i; }
}</code></pre>`,
      level: "Medium", askedBy: "Microsoft",
    },
    {
      q: "Maximum Product Subarray-ku Kadane direct-a yen work aagadhu?",
      a: `<p>Negative × negative = positive. Ippo romba chinna (most negative) product, adutha negative number vandha periya positive aagidum. Adhanala <b>max-um min-um rendum</b> track pannanum.</p>
<pre class="kit-code"><code>int maxP = arr[0], minP = arr[0], best = arr[0];
for (int i = 1; i &lt; arr.length; i++) {
    int x = arr[i];
    if (x &lt; 0) { int t = maxP; maxP = minP; minP = t; }  // negative-la swap
    maxP = Math.max(x, maxP * x);
    minP = Math.min(x, minP * x);
    best = Math.max(best, maxP);
}</code></pre>
<p>Zero vandha max, min rendum x (0)-ku reset aagidum: automatic-a pudhu start.</p>`,
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Dutch National Flag (Sort 0s 1s 2s): arr[mid]==2 swap pannina apram mid++ yen pannakoodadhu?",
      a: `<p>Three pointers: <code>[0..low-1]</code> = 0s, <code>[low..mid-1]</code> = 1s, <code>[high+1..n-1]</code> = 2s, <code>[mid..high]</code> = innum paakala.</p>
<ul><li>0: swap(low, mid), low++, mid++ (low-la irundhadhu already paatha 1 dhaan, safe).</li>
<li>1: mid++.</li>
<li>2: swap(mid, high), high-- mattum. High-la irundhu vandha value <b>innum check pannala</b>: adhu 0-a kooda irukkalam. mid++ pannina adha miss pannuvom.</li></ul>
<p>Loop condition <code>mid &lt;= high</code>, <code>&lt;</code> illa: last unknown element-um process aaganum.</p>`,
      level: "Medium", askedBy: "Microsoft",
    },
    {
      q: "Boyer-Moore majority vote eppadi work aagudhu? Majority guarantee illana enna pannanum?",
      a: `<p>Election maadhiri: different votes oruthar oruthara cancel pannum. Majority (&gt; n/2) element-ku matha ellarum serndhaalum full-a cancel panna mudiyaadhu, so kadaisila candidate adhu dhaan.</p>
<pre class="kit-code"><code>int cand = 0, count = 0;
for (int x : arr) {
    if (count == 0) cand = x;          // pudhu candidate
    count += (x == cand) ? 1 : -1;
}
// guarantee illana: rendaavadhu pass-la count panni &gt; n/2 aa nu verify pannu</code></pre>
<p>Majority illaadha array <code>[1,2,3]</code>-ku kooda edho candidate (3) varum, adhanala verification pass mukkiyam. Time O(n), space O(1).</p>`,
      level: "Medium", askedBy: "Google",
    },
    {
      q: "Elements appearing more than n/3 times: answer-la maximum ethana elements irukkum? Yen?",
      a: `<p>Maximum <b>2</b>. Moonu elements ovvonnum &gt; n/3 irundha mothama &gt; n aagidum: impossible. So Boyer-Moore-la 2 candidates + 2 counts vachu, kadaisila rendaiyum verify pannrom.</p>
<p>General rule: &gt; n/k times varra elements maximum k-1. Interviewer "n/4 na?" nu kettaa: 3 candidates nu sollunga.</p>`,
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Array-a k steps right-ku rotate pannanum, O(1) extra space-la. k &gt; n aana enna?",
      a: `<p>Reversal trick: full reverse, apram first k reverse, apram meedhi reverse. Mudhalla <code>k %= n</code>: illana k &gt; n-la index out of bounds.</p>
<pre class="kit-code"><code>void rotate(int[] arr, int k) {
    int n = arr.length;
    if (n == 0) return;
    k %= n;                          // k = n+2 na k = 2 dhaan
    reverse(arr, 0, n - 1);
    reverse(arr, 0, k - 1);
    reverse(arr, k, n - 1);
}
void reverse(int[] a, int l, int r) {
    while (l &lt; r) { int t = a[l]; a[l++] = a[r]; a[r--] = t; }
}</code></pre>
<p>Dry run <code>[1,2,3,4,5], k=2</code>: <code>[5,4,3,2,1]</code> → <code>[4,5,3,2,1]</code> → <code>[4,5,1,2,3]</code>. Left rotate na order maathi panninga podhum.</p>`,
      level: "Medium",
    },
    {
      q: "Missing Number (0..n): sum formula use panna overflow aagadha? Vera vazhi?",
      a: `<p><code>n*(n+1)/2</code> int-la n ≈ 65536 mela overflow aagum. Rendu fix: <code>long</code> use pannunga, illa <b>XOR</b>: x ^ x = 0, so pair aana ellam cancel aagi missing mattum nikkum.</p>
<pre class="kit-code"><code>int missingNumber(int[] arr) {
    int x = arr.length;                    // n-a mudhalle podu
    for (int i = 0; i &lt; arr.length; i++) x ^= i ^ arr[i];
    return x;
}</code></pre>
<p>XOR-la overflow pirachanaiye illa, O(n) time, O(1) space.</p>`,
      level: "Easy", askedBy: "Microsoft",
    },
    {
      q: "Find the Duplicate Number: array-a modify pannakoodadhu, O(1) space. Eppadi?",
      a: `<p>Values 1..n, size n+1. <code>i → arr[i]</code>-a edge-a paatha, idhu oru linked list maadhiri; duplicate value-ku rendu edges varradhaala <b>cycle</b> form aagum, cycle start dhaan duplicate. Floyd's tortoise-hare:</p>
<pre class="kit-code"><code>int findDuplicate(int[] arr) {
    int slow = arr[0], fast = arr[0];
    do { slow = arr[slow]; fast = arr[arr[fast]]; } while (slow != fast);
    slow = arr[0];
    while (slow != fast) { slow = arr[slow]; fast = arr[fast]; }  // cycle entry
    return slow;
}</code></pre>
<p>Sorting (modify aagum), HashSet (O(n) space), index marking (modify aagum): ellam constraint break pannum. Binary search on value range O(n log n) kooda valid alternative.</p>`,
      level: "Hard", askedBy: "Google",
    },
    {
      q: "Cyclic sort / index marking eppo use pannuveenga? While loop condition-la yen arr[arr[i]-1] != arr[i] check?",
      a: `<p>Clue: values <b>1..n range</b>-la, "missing / duplicate find pannu, O(1) extra space". Value v-a index v-1-la vaikkirom: array-ve HashMap maadhiri use aagudhu.</p>
<pre class="kit-code"><code>int i = 0;
while (i &lt; n) {
    int v = arr[i];
    if (v &gt;= 1 &amp;&amp; v &lt;= n &amp;&amp; arr[v - 1] != v) { arr[i] = arr[v - 1]; arr[v - 1] = v; }
    else i++;
}</code></pre>
<p><code>arr[i] != i+1</code> nu check pannina, duplicate irundha same rendu values swap aagi <b>infinite loop</b>. Target position-la already correct value irukka nu paakanum. Ovvoru swap oru element-a correct place-la podum, so mothama O(n).</p>`,
      level: "Hard", askedBy: "Amazon",
    },
    {
      q: "Product of Array Except Self: division yen use pannakoodadhu? Zero irundha?",
      a: `<p>Division approach: total product / arr[i]. Zero irundha divide by zero; rendu zero irundha ellam 0. Special cases niraya, interviewer "no division" nu solluvaanga.</p>
<p>Prefix × suffix: <code>res[i]</code> = left-la irukura ellaathoda product × right-la irukura ellaathoda product. Output array thavira O(1) extra:</p>
<pre class="kit-code"><code>int[] res = new int[n];
res[0] = 1;
for (int i = 1; i &lt; n; i++) res[i] = res[i - 1] * arr[i - 1];  // left products
int right = 1;
for (int i = n - 1; i &gt;= 0; i--) { res[i] *= right; right *= arr[i]; }</code></pre>
<p>Zero automatic-a handle aagum, extra if venaam.</p>`,
      level: "Medium", askedBy: "Amazon, Meta",
    },
    {
      q: "Next Permutation steps sollunga. [1,3,2]-ku output enna?",
      a: `<ol><li>Right-la irundhu, <code>arr[i] &lt; arr[i+1]</code> aagura first i (pivot) kandupidi.</li>
<li>Pivot illa (fully descending) na full array reverse: adhu smallest permutation.</li>
<li>Right side-la pivot-a vida periya, rightmost element j-oda swap.</li>
<li><code>i+1..end</code> reverse (adhu descending-a irundhadhu, ippo ascending).</li></ol>
<p>Dry run <code>[1,3,2]</code>: pivot i=0 (1 &lt; 3). Right-la 1-a vida periya rightmost = 2 (index 2). Swap → <code>[2,3,1]</code>. Reverse index 1..2 → <code>[2,1,3]</code>. O(n) time, O(1) space.</p>`,
      level: "Medium", askedBy: "Google",
    },
    {
      q: "Matrix-a 90° clockwise in-place rotate pannunga. Anticlockwise na?",
      a: `<p>Clockwise = <b>transpose + ovvoru row reverse</b>. Anticlockwise = transpose + ovvoru column reverse (illa first rows reverse, apram transpose).</p>
<pre class="kit-code"><code>for (int i = 0; i &lt; n; i++)
    for (int j = i + 1; j &lt; n; j++) {           // j = i+1: diagonal-ku mela mattum
        int t = m[i][j]; m[i][j] = m[j][i]; m[j][i] = t;
    }
for (int[] row : m)
    for (int l = 0, r = n - 1; l &lt; r; l++, r--) { int t = row[l]; row[l] = row[r]; row[r] = t; }</code></pre>
<p>Common bug: transpose-la <code>j = 0</code>-la start pannina, ella swap-um rendu thadava nadandhu matrix pazhaya maadhiriye irukkum.</p>`,
      level: "Medium", askedBy: "Microsoft",
    },
    {
      q: "Set Matrix Zeroes O(1) space-la eppadi? First row, first column yen separate flag venum?",
      a: `<p>First row-ayum first column-ayum marker-a use pannrom: <code>m[i][j] == 0</code> na <code>m[i][0] = 0</code>, <code>m[0][j] = 0</code>. Apram markers paathu inner cells-a zero pannrom.</p>
<p>Problem: <code>m[0][0]</code> row 0-kum column 0-kum common cell. Adhanala "first column-la original-a zero irundhucha" nu oru boolean <code>col0</code> separate-a vachukanum. Order mukkiyam: inner cells mudhalla, first row / column kadaisila: illana markers mudhalle azhinjudum.</p>`,
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Spiral Matrix-la single row / single column matrix-ku yen duplicate elements varudhu?",
      a: `<p>Top row → right column → bottom row → left column. Top row print panni <code>top++</code>, right col print panni <code>right--</code>. Apram bottom row print pannrathukku munnaadi <b><code>top &lt;= bottom</code></b> check pannala na, single row-a thirumba reverse-la print pannuvom. Left column-ku <code>left &lt;= right</code> check venum.</p>
<pre class="kit-code"><code>if (top &lt;= bottom) { for (int j = right; j &gt;= left; j--) res.add(m[bottom][j]); bottom--; }
if (left &lt;= right) { for (int i = bottom; i &gt;= top; i--) res.add(m[i][left]); left++; }</code></pre>
<p>Test cases: 1×1, 1×n, n×1, 3×4 (non-square).</p>`,
      level: "Medium", askedBy: "Microsoft, Zoho",
    },
    {
      q: "Trapping Rain Water two pointer approach yen correct-a work aagudhu?",
      a: `<p>Water at i = <code>min(maxLeft, maxRight) - h[i]</code>. Two pointers-la <code>leftMax &lt; rightMax</code> na, left side-oda limit leftMax dhaan nu confirm: right-la innum periya wall irukkum nu therium, adhu exact-a enna nu theriya venaam. So left-a process panni left++.</p>
<pre class="kit-code"><code>int l = 0, r = n - 1, lMax = 0, rMax = 0, water = 0;
while (l &lt; r) {
    if (h[l] &lt; h[r]) { lMax = Math.max(lMax, h[l]); water += lMax - h[l]; l++; }
    else { rMax = Math.max(rMax, h[r]); water += rMax - h[r]; r--; }
}</code></pre>
<p>Progression sollunga: brute O(n²) → prefix/suffix max arrays O(n) space → two pointers O(1) space.</p>`,
      level: "Hard", askedBy: "Amazon, Google",
    },
    {
      q: "Output enna? int[] a = {1,2,3}; int[] b = a; b[0] = 9; System.out.println(a[0] + \" \" + a.length);",
      a: `<p>Output: <code>9 3</code>. <code>b = a</code> copy illa, <b>same array-oda reference</b>. Rendu variable-um ore memory-a point pannum, adhanala b[0] maathina a[0]-um maarum.</p>
<p>Real copy venum na <code>a.clone()</code> or <code>Arrays.copyOf(a, a.length)</code>. Innum oru trap: <code>a == b</code> reference compare; content compare-ku <code>Arrays.equals(a, b)</code>. <code>new int[3]</code> default values 0, <code>new Integer[3]</code> default null.</p>`,
      level: "Easy",
    },
    {
      q: "Arrays.sort(int[]) vs Arrays.sort(Integer[]): enna difference?",
      a: `<p><code>int[]</code>: Dual-Pivot Quicksort, average O(n log n), stable illa (primitives-ku stability matter aagadhu). <code>Integer[]</code> / objects: TimSort, worst O(n log n), <b>stable</b>.</p>
<p>Interview point: custom comparator venum na (descending, 2D array by column) objects array venum: <code>Arrays.sort(intervals, (x, y) -&gt; Integer.compare(x[0], y[0]))</code>. Comparator-la <code>x[0] - y[0]</code> ezhudhaadheenga: periya negative values-la overflow aagi wrong order varum.</p>`,
      level: "Medium",
    },
    {
      q: "For-each loop-la ArrayList-la irundhu element remove pannina enna aagum? In-place-a eppadi remove pannuveenga?",
      a: `<p><code>ConcurrentModificationException</code> varum. Index loop-la forward-a remove pannina, shift aagi adutha element skip aagum. Fix: <code>list.removeIf(x -&gt; x == val)</code>, illa backward loop.</p>
<p>Array-la in-place remove-ku <b>overwrite pointer</b> technique: keep pannavendiyadha <code>k</code> position-la ezhudhu.</p>
<pre class="kit-code"><code>int removeElement(int[] arr, int val) {
    int k = 0;
    for (int x : arr) if (x != val) arr[k++] = x;   // nalla element-a munnaadi podu
    return k;                                        // pudhu length
}</code></pre>`,
      level: "Easy",
    },
    {
      q: "Two Sum: unsorted array-ku HashMap, sorted-ku two pointers. Trade-off enna?",
      a: `<p>HashMap: O(n) time, O(n) space, original indices kidaikkum. Two pointers: O(1) extra space, aana sorted venum; unsorted-a sort pannina O(n log n) and original index pogum (pair of (value, index) sort pannanum).</p>
<p>Follow-ups: "ella pairs-um venum, duplicates illama" → sort + two pointers + skip duplicates. "Data stream-a varudhu" → HashMap. "Memory romba kammi" → sort + two pointers.</p>`,
      level: "Easy", askedBy: "Amazon, Google",
    },
    {
      q: "Array romba periyadhu, memory-la fit aagaadhu / stream-a varudhu. Kadane, majority, missing number work aaguma?",
      a: `<p>Aagum! Ivanga ellam <b>single pass, O(1) state</b> algorithms:</p>
<ul><li>Kadane: <code>cur</code>, <code>best</code> rendu variable podhum.</li>
<li>Boyer-Moore: <code>cand</code>, <code>count</code>; aana verification-ku second pass venum, stream-la thirumba padikka mudiyaadhu na "guaranteed majority" assumption sollunga.</li>
<li>Missing number: running XOR.</li></ul>
<p>Prefix sum array, sorting, two pointers from both ends: muzhu array memory-la venum, stream-ku sariyaagaadhu. Idha solradhu senior-level answer.</p>`,
      level: "Medium", askedBy: "Google",
    },
    {
      q: "Array problem-la ethu ethu edge cases test pannuveenga? Interview-la eppadi solluveenga?",
      a: `<p>Code ezhudhi mudichadhum aloud-a sollunga: "Ippo edge cases check pannren":</p>
<ul><li>Empty array (n = 0), single element, two elements: off-by-one inga dhaan pidikkum.</li>
<li>All same values / duplicates, already sorted, reverse sorted.</li>
<li>All negative, zeros (product problems), Integer.MAX_VALUE (sum overflow: <code>long</code> use pannunga).</li>
<li>k = 0, k = n, k &gt; n (rotation, window).</li></ul>
<p>Oru chinna example-a code mela dry run pannunga: interviewer-ku confidence varum, bugs-um neengale pidippeenga.</p>`,
      level: "Easy",
    },
  ],
  gfg: [
    {
      no: 1, title: "Second Largest", source: "GFG: Second Largest", difficulty: "Easy", pattern: "single pass tracking", scenario: "Oru pass-la rendu values track pannradhu",
      companies: "Amazon, Zoho",
      question: "<p>Positive integers array kudupaanga. <b>Distinct</b> second largest element return pannanum. Illana (ellam same value) <code>-1</code>. Sort pannama O(n)-la pannanum.</p>",
      example: "Input: arr = [12, 35, 1, 10, 34, 1]\nOutput: 34\n\nInput: arr = [10, 10, 10]\nOutput: -1",
      approach: "<ol><li>Brute: sort panni end-la irundhu largest-a vida chinna first value: O(n log n).</li><li>Optimal: <code>first</code>, <code>second</code> rendu variable. x &gt; first na: second = first (pazhaya largest second aagudhu), first = x.</li><li>x &lt; first and x &gt; second na second = x. <code>x == first</code> skip: duplicate largest second aagakoodadhu.</li><li>Dry run [12,35,1,10,34]: (12,-1) → (35,12) → 1 skip → 10 skip → (35,34). Answer 34.</li></ol>",
      code: `int getSecondLargest(int[] arr) {
    int first = -1, second = -1;              // values positive, so -1 safe
    for (int x : arr) {
        if (x > first) { second = first; first = x; }   // pudhu largest
        else if (x < first && x > second) second = x;   // first-a vida chinna, second-a vida periya
    }
    return second;
}`,
      time: "O(n)", space: "O(1)",
      followUp: "Third largest / k-th largest? k chinna na k variables, illana size k min-heap: O(n log k).",
    },
    {
      no: 2, title: "Array Leaders", source: "GFG: Array Leaders", difficulty: "Easy", pattern: "right-to-left scan (suffix max)", scenario: "Right side max track pannradhu",
      companies: "Amazon, Flipkart",
      question: "<p>Oru element-oda right side-la irukura ellaathaiyum vida <b>periya or equal</b>-a irundha adhu leader. Rightmost element eppovume leader. Ella leaders-ayum original order-la return pannanum.</p>",
      example: "Input: arr = [16, 17, 4, 3, 5, 2]\nOutput: [17, 5, 2]",
      approach: "<ol><li>Brute: ovvoru i-kum right side full-a check: O(n²).</li><li>Optimal: right-la irundhu left-ku pogum podhu <code>maxRight</code> vachukonga. <code>arr[i] &gt;= maxRight</code> na leader, maxRight update.</li><li>Reverse order-la collect aagum, adhanala kadaisila reverse.</li><li>Dry run: 2 (max -∞→2) leader, 5 (2→5) leader, 3 no, 4 no, 17 (5→17) leader, 16 no. Reverse → [17,5,2].</li></ol>",
      code: `ArrayList<Integer> leaders(int[] arr) {
    ArrayList<Integer> res = new ArrayList<>();
    int maxRight = Integer.MIN_VALUE;
    for (int i = arr.length - 1; i >= 0; i--) {
        if (arr[i] >= maxRight) {           // right-la ellaathaiyum vida periya/equal
            res.add(arr[i]);
            maxRight = arr[i];
        }
    }
    Collections.reverse(res);               // original order-ku
    return res;
}`,
      time: "O(n)", space: "O(1) extra (output thavira)",
    },
    {
      no: 3, title: "Equilibrium Point", source: "GFG: Equilibrium Point", difficulty: "Easy", pattern: "prefix sum (total - left)", scenario: "Left sum, right sum compare",
      companies: "Amazon, Adobe",
      question: "<p>Index i-ku left side sum (arr[0..i-1]) = right side sum (arr[i+1..n-1]) aana adhu equilibrium point. First such index (0-based) return pannanum, illana -1.</p>",
      example: "Input: arr = [1, 2, 0, 3]\nOutput: 2\nWhy: left = 1+2 = 3, right = 3",
      approach: "<ol><li>Brute: ovvoru i-kum left, right sum separate-a: O(n²).</li><li>Optimal: total sum mudhalla. Apram scan pannum podhu <code>right = total - left - arr[i]</code>. left == right na answer.</li><li>Check pannina apram dhaan <code>left += arr[i]</code>: order maathina wrong answer.</li><li>Sum periya aagalam, <code>long</code> use pannunga.</li></ol>",
      code: `int findEquilibrium(int[] arr) {
    long total = 0;
    for (int x : arr) total += x;
    long left = 0;
    for (int i = 0; i < arr.length; i++) {
        long right = total - left - arr[i];   // i-a thavira right side
        if (left == right) return i;
        left += arr[i];                        // check apram dhaan add
    }
    return -1;
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 4, title: "Wave Array", source: "GFG: Wave Array", difficulty: "Easy", pattern: "adjacent swap", scenario: "In-place rearrange",
      companies: "Amazon, Google",
      question: "<p>Sorted array kudupaanga. In-place-a wave form-ku maathanum: <code>arr[0] &gt;= arr[1] &lt;= arr[2] &gt;= arr[3] ...</code>. Multiple answers irundha, lexicographically smallest (adjacent pairs swap pannradhu) venum.</p>",
      example: "Input: arr = [1, 2, 3, 4, 5]\nOutput: [2, 1, 4, 3, 5]",
      approach: "<ol><li>Sorted-a irukuradhaala arr[i] &lt;= arr[i+1]. Ovvoru pair (0,1), (2,3)... swap pannina even index periya aagidum.</li><li>Odd length-na last element apdiye irukkum.</li><li>Unsorted-a irundha? Even index-la ovvonnum adhoda neighbours-a vida periya-va nu check panni swap: O(n), sort venaam.</li></ol>",
      code: `void convertToWave(int[] arr) {
    for (int i = 0; i + 1 < arr.length; i += 2) {   // pair pair-a swap
        int t = arr[i];
        arr[i] = arr[i + 1];
        arr[i + 1] = t;
    }
}`,
      time: "O(n)", space: "O(1)",
      followUp: "Unsorted array-ku sort illama: even i-la arr[i] &lt; arr[i-1] na swap, arr[i] &lt; arr[i+1] na swap.",
    },
    {
      no: 5, title: "Chocolate Distribution Problem", source: "GFG: Chocolate Distribution Problem", difficulty: "Easy", pattern: "sort + fixed window", scenario: "Sort panni close values-a group pannradhu",
      companies: "Flipkart",
      question: "<p>Ovvoru packet-la ethana chocolate irukku nu array. <code>m</code> students-ku ovvoru packet kudukanum; max packet - min packet difference minimum aaganum. Andha minimum difference return pannanum.</p>",
      example: "Input: arr = [3, 4, 1, 9, 56, 7, 9, 12], m = 5\nOutput: 6\nWhy: sorted [1,3,4,7,9,9,12,56], pick [3,4,7,9,9] → 9 - 3 = 6",
      approach: "<ol><li>Brute: ella m-size subsets: exponential.</li><li>Insight: sort pannina, best choice eppovume <b>continuous m elements</b> dhaan (naduvula gap vitta difference adhigam aagum).</li><li>Size m window slide panni <code>arr[i+m-1] - arr[i]</code> minimum edu.</li><li>Edge: m == 0 or m &gt; n → 0.</li></ol>",
      code: `int findMinDiff(ArrayList<Integer> arr, int m) {
    int n = arr.size();
    if (m == 0 || n == 0 || m > n) return 0;
    Collections.sort(arr);
    int best = Integer.MAX_VALUE;
    for (int i = 0; i + m - 1 < n; i++)          // window [i .. i+m-1]
        best = Math.min(best, arr.get(i + m - 1) - arr.get(i));
    return best;
}`,
      time: "O(n log n)", space: "O(1) extra",
    },
    {
      no: 6, title: "Alternate Positive and Negative Numbers", source: "GFG: Alternate positive and negative numbers", difficulty: "Easy", pattern: "split + merge (stable)", scenario: "Order maaraama rearrange",
      companies: "Amazon, Microsoft",
      question: "<p>Positive (0 kooda positive) and negative numbers irukura array. Positive-la start panni alternate-a vaikkanum, <b>relative order maarakoodadhu</b>. Oru type kammiya irundha, meedhi irukura elements end-la apdiye order-la varum.</p>",
      example: "Input: arr = [9, 4, -2, -1, 5, 0, -5, -3, 2]\nOutput: [9, -2, 4, -1, 5, -5, 0, -3, 2]",
      approach: "<ol><li>Order maintain pannanum, adhanala in-place swap tricks (order break pannum) vendaam.</li><li>Rendu list: pos = [9,4,5,0,2], neg = [-2,-1,-5,-3].</li><li>Merge: pos, neg, pos, neg... onnu theerndha meedhi ellam apdiye.</li><li>O(1) space-la order maintain panna rotate-based O(n²) dhaan: O(n) space version dhaan expected.</li></ol>",
      code: `void rearrange(ArrayList<Integer> arr) {
    List<Integer> pos = new ArrayList<>(), neg = new ArrayList<>();
    for (int x : arr) { if (x >= 0) pos.add(x); else neg.add(x); }
    int i = 0, p = 0, q = 0;
    while (p < pos.size() && q < neg.size()) {    // alternate-a podu
        arr.set(i++, pos.get(p++));
        arr.set(i++, neg.get(q++));
    }
    while (p < pos.size()) arr.set(i++, pos.get(p++));   // meedhi positives
    while (q < neg.size()) arr.set(i++, neg.get(q++));   // meedhi negatives
}`,
      time: "O(n)", space: "O(n)",
    },
    {
      no: 7, title: "Union of 2 Sorted Arrays", source: "GFG: Union of 2 Sorted Arrays", difficulty: "Medium", pattern: "two pointer merge", scenario: "Rendu sorted arrays merge",
      companies: "Amazon, Flipkart, Zoho",
      question: "<p>Rendu sorted arrays (duplicates irukkalam). Union-la irukura <b>distinct</b> elements-a sorted order-la return pannanum.</p>",
      example: "Input: a = [1, 2, 2, 3, 4, 5], b = [1, 2, 3, 6, 7]\nOutput: [1, 2, 3, 4, 5, 6, 7]",
      approach: "<ol><li>Brute: TreeSet-la ellam podu: O((n+m) log(n+m)).</li><li>Optimal: merge sort-oda merge step maadhiri i, j pointers. Chinna value-a pick panni, result-oda last element-ku equal illana mattum add.</li><li>Result sorted-a varradhaala duplicate eppovume last element-a dhaan irukkum: adhanala last-a mattum check pannadhaan podhum.</li></ol>",
      code: `ArrayList<Integer> findUnion(int[] a, int[] b) {
    ArrayList<Integer> res = new ArrayList<>();
    int i = 0, j = 0;
    while (i < a.length || j < b.length) {
        int pick;
        if (j == b.length || (i < a.length && a[i] <= b[j])) pick = a[i++];
        else pick = b[j++];
        if (res.isEmpty() || res.get(res.size() - 1) != pick) res.add(pick);  // duplicate skip
    }
    return res;
}`,
      time: "O(n + m)", space: "O(1) extra (output thavira)",
      followUp: "Intersection of two sorted arrays: equal aana mattum add, illana chinna pointer-a move pannu.",
    },
    {
      no: 8, title: "Indexes of Subarray Sum", source: "GFG: Indexes of Subarray Sum", difficulty: "Medium", pattern: "variable sliding window", scenario: "Non-negative array-la target sum subarray",
      companies: "Amazon, Google, Facebook",
      question: "<p><b>Non-negative</b> integers array and <code>target</code>. Sum == target aagura first continuous subarray-oda <b>1-based</b> start, end index return pannanum. Illana <code>[-1]</code>.</p>",
      example: "Input: arr = [1, 2, 3, 7, 5], target = 12\nOutput: [2, 4]\nWhy: 2 + 3 + 7 = 12",
      approach: "<ol><li>Brute: ella (i, j) pairs: O(n²).</li><li>Non-negative-a irukuradhaala window expand pannina sum koodum, shrink pannina kuraiyum: sliding window work aagum.</li><li>right-a add pannu; sum &gt; target aana varaikkum left-a remove pannu; sum == target na answer.</li><li>Dry run: [1,2,3,7] sum 13 &gt; 12 → 1-a remove → 12 → [2,4].</li><li>Negatives irundha window work aagadhu: prefix sum + HashMap venum.</li></ol>",
      code: `ArrayList<Integer> subarraySum(int[] arr, int target) {
    int left = 0;
    long sum = 0;
    for (int right = 0; right < arr.length; right++) {
        sum += arr[right];                                   // expand
        while (sum > target && left < right) sum -= arr[left++];   // shrink
        if (sum == target) return new ArrayList<>(List.of(left + 1, right + 1));
    }
    return new ArrayList<>(List.of(-1));
}`,
      time: "O(n)", space: "O(1)",
      followUp: "Negative numbers irundha? Prefix sum + HashMap&lt;prefix, index&gt;: sum - target munnaadi vandhucha nu paaru.",
    },
    {
      no: 9, title: "Missing And Repeating", source: "GFG: Missing And Repeating", difficulty: "Medium", pattern: "math equations / index marking", scenario: "1..n range-la missing + duplicate",
      companies: "Amazon, Samsung, Goldman Sachs",
      question: "<p>Size n array, values 1..n. Oru number <b>A</b> rendu thadava varudhu, oru number <b>B</b> missing. <code>[A, B]</code> return pannanum, O(1) extra space-la.</p>",
      example: "Input: arr = [4, 3, 6, 2, 1, 1]\nOutput: [1, 5]",
      approach: "<ol><li>Brute: ovvoru 1..n-kum count: O(n²). HashMap / count array: O(n) space.</li><li>Math: S - n(n+1)/2 = A - B. Squares sum: S2 - n(n+1)(2n+1)/6 = A² - B² = (A - B)(A + B).</li><li>So A + B = diff2 / diff, apram A = (diff + sum) / 2, B = sum - A.</li><li>Overflow: n 10⁶ varaikkum squares sum ~10¹⁸, <code>long</code> kandippa venum.</li><li>Alternative: index marking (arr[|x|-1]-a negative pannu; already negative na x repeat) or XOR bit-split.</li></ol>",
      code: `ArrayList<Integer> findTwoElement(int[] arr) {
    long n = arr.length, s = 0, s2 = 0;
    for (int x : arr) { s += x; s2 += (long) x * x; }
    long diff = s - n * (n + 1) / 2;                    // A - B
    long diff2 = s2 - n * (n + 1) * (2 * n + 1) / 6;    // A^2 - B^2
    long sum = diff2 / diff;                             // A + B
    long rep = (diff + sum) / 2, miss = sum - rep;
    return new ArrayList<>(List.of((int) rep, (int) miss));
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 10, title: "Stock Buy and Sell – Multiple Transaction Allowed", source: "GFG: Stock Buy and Sell – Multiple Transaction Allowed", difficulty: "Medium", pattern: "greedy (sum of rises)", scenario: "Ovvoru ups-um capture pannradhu",
      companies: "Amazon, Microsoft, Flipkart",
      question: "<p>Daily stock prices. Evlo transactions venaalum pannalam (aana oru time-la oru share dhaan hold). Maximum profit return pannanum.</p>",
      example: "Input: prices = [100, 180, 260, 310, 40, 535, 695]\nOutput: 865\nWhy: buy 100 sell 310 (210) + buy 40 sell 695 (655)",
      approach: "<ol><li>Valley-la vaangi peak-la vikkradhu = ovvoru adjacent rise-ayum add pannradhu dhaan: 100→310 profit = 80 + 80 + 50.</li><li>So <code>prices[i] &gt; prices[i-1]</code> na difference add.</li><li>Single transaction version (LeetCode 121) vera: adhula min-so-far track pannuvom.</li></ol>",
      code: `int maximumProfit(int[] prices) {
    int profit = 0;
    for (int i = 1; i < prices.length; i++)
        if (prices[i] > prices[i - 1]) profit += prices[i] - prices[i - 1];   // ovvoru rise-um lavam
    return profit;
}`,
      time: "O(n)", space: "O(1)",
      followUp: "Buy/sell days list-um venum na: local minima (valley) and maxima (peak) pairs collect pannunga.",
    },
    {
      no: 11, title: "Rearrange Array Alternately", source: "GFG: Rearrange Array Alternately", difficulty: "Medium", pattern: "encode two values in one cell", scenario: "O(1) space-la rearrange",
      companies: "Amazon, Microsoft, Zoho",
      question: "<p>Sorted non-negative array. Max, min, second max, second min... order-la in-place rearrange pannanum, <b>O(1) extra space</b>.</p>",
      example: "Input: arr = [1, 2, 3, 4, 5, 6]\nOutput: [6, 1, 5, 2, 4, 3]",
      approach: "<ol><li>Extra array use pannina easy: O(n) space.</li><li>O(1) trick: <code>M = max + 1</code>. Ovvoru cell-la <code>old + new × M</code> store pannrom. <code>% M</code> = old value, <code>/ M</code> = new value.</li><li>Even index-ku maxIdx-la irundhu (maxIdx--), odd index-ku minIdx-la irundhu (minIdx++) <code>arr[idx] % M</code> edukkrom: already encode aana cell-um original value kudukum.</li><li>Kadaisila ellathaiyum <code>/ M</code>. Values periya, adhanala long[].</li></ol>",
      code: `void rearrange(long[] arr) {
    int n = arr.length;
    if (n == 0) return;
    long M = arr[n - 1] + 1;                 // max + 1
    int maxIdx = n - 1, minIdx = 0;
    for (int i = 0; i < n; i++) {
        if (i % 2 == 0) arr[i] += (arr[maxIdx--] % M) * M;   // pudhu value encode
        else arr[i] += (arr[minIdx++] % M) * M;
    }
    for (int i = 0; i < n; i++) arr[i] /= M;  // pudhu value mattum edu
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 12, title: "Minimize the Heights II", source: "GFG: Minimize the Heights II", difficulty: "Medium", pattern: "sort + split point greedy", scenario: "Ovvoru element-kum +k or -k choice",
      companies: "Amazon, Microsoft, Adobe",
      question: "<p>Towers heights array and <code>k</code>. Ovvoru tower-kum <b>kandippa</b> +k or -k pannanum, height negative aagakoodadhu. Tallest - shortest difference minimum aaganum.</p>",
      example: "Input: arr = [1, 5, 8, 10], k = 2\nOutput: 5\nWhy: [3, 3, 6, 8] → 8 - 3 = 5",
      approach: "<ol><li>Brute: 2ⁿ choices.</li><li>Sort pannunga. Best answer-la oru split point i irukkum: <code>[0..i-1]</code> ellam +k, <code>[i..n-1]</code> ellam -k.</li><li>Apdi split pannina min = min(arr[0]+k, arr[i]-k), max = max(arr[i-1]+k, arr[n-1]-k).</li><li>arr[i]-k &lt; 0 na andha split invalid, skip. Initial answer = arr[n-1] - arr[0] (ellam same direction).</li><li>Dry run sorted [1,5,8,10]: i=1 → min 3, max 8 → 5. Best 5.</li></ol>",
      code: `int getMinDiff(int[] arr, int k) {
    int n = arr.length;
    Arrays.sort(arr);
    int ans = arr[n - 1] - arr[0];              // ellarum same direction
    for (int i = 1; i < n; i++) {
        if (arr[i] - k < 0) continue;           // negative height koodadhu
        int mn = Math.min(arr[0] + k, arr[i] - k);
        int mx = Math.max(arr[i - 1] + k, arr[n - 1] - k);
        ans = Math.min(ans, mx - mn);
    }
    return ans;
}`,
      time: "O(n log n)", space: "O(1) extra",
    },
    {
      no: 13, title: "Count Inversions", source: "GFG: Count Inversions", difficulty: "Medium", pattern: "merge sort counting", scenario: "Array evlo unsorted-a irukku nu measure",
      companies: "Amazon, Microsoft, Flipkart, Adobe",
      question: "<p><code>i &lt; j</code> and <code>arr[i] &gt; arr[j]</code> aagura pairs (inversions) count pannanum. n 10⁵ varaikkum, so O(n²) TLE.</p>",
      example: "Input: arr = [2, 4, 1, 3, 5]\nOutput: 3\nWhy: (2,1), (4,1), (4,3)",
      approach: "<ol><li>Brute: rendu loops O(n²).</li><li>Merge sort-la merge pannum podhu left half, right half rendum sorted. <code>arr[i] &gt; arr[j]</code> na, left-la i-la irundhu mid varaikkum <b>ellame</b> arr[j]-a vida periya: <code>mid - i + 1</code> inversions ore shot-la.</li><li>Count periya aagalam (n²/2 ≈ 5×10⁹), <code>long</code> use pannunga.</li><li>Equal values inversion illa, adhanala <code>&lt;=</code> irundha left-la irundhu edu.</li></ol>",
      code: `long inversionCount(int[] arr) {
    return mergeCount(arr, new int[arr.length], 0, arr.length - 1);
}
long mergeCount(int[] arr, int[] tmp, int lo, int hi) {
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    long count = mergeCount(arr, tmp, lo, mid) + mergeCount(arr, tmp, mid + 1, hi);
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
        if (arr[i] <= arr[j]) tmp[k++] = arr[i++];
        else { count += mid - i + 1; tmp[k++] = arr[j++]; }   // left meedhi ellam periya
    }
    while (i <= mid) tmp[k++] = arr[i++];
    while (j <= hi) tmp[k++] = arr[j++];
    for (k = lo; k <= hi; k++) arr[k] = tmp[k];
    return count;
}`,
      time: "O(n log n)", space: "O(n)",
      followUp: "Fenwick tree (BIT) vachu kooda O(n log n): values compress panni right-la irundhu scan.",
    },
    {
      no: 14, title: "Max Circular Subarray Sum", source: "GFG: Max Circular Subarray Sum", difficulty: "Hard", pattern: "Kadane max + min", scenario: "Circular array-la Kadane",
      companies: "Amazon, Microsoft",
      question: "<p>Circular array (last-ku apram first varum). Maximum sum non-empty subarray return pannanum.</p>",
      example: "Input: arr = [8, -8, 9, -9, 10, -11, 12]\nOutput: 22\nWhy: 12 + 8 - 8 + 9 - 9 + 10 (wrap around)",
      approach: "<ol><li>Rendu case: answer wrap aagala → normal Kadane max.</li><li>Wrap aagudhu → naduvula oru continuous part-a <b>thooki</b> podrom. Adhu minimum sum subarray-a irukkanum: answer = total - minSum.</li><li>Answer = max(maxSum, total - minSum).</li><li>Trap: ellam negative na minSum = total, total - minSum = 0 (empty subarray). Adhanala maxSum &lt; 0 na maxSum-a dhaan return pannanum.</li></ol>",
      code: `int circularSubarraySum(int[] arr) {
    int total = 0, curMax = 0, maxSum = arr[0], curMin = 0, minSum = arr[0];
    for (int x : arr) {
        curMax = Math.max(curMax + x, x); maxSum = Math.max(maxSum, curMax);  // Kadane max
        curMin = Math.min(curMin + x, x); minSum = Math.min(minSum, curMin);  // Kadane min
        total += x;
    }
    if (maxSum < 0) return maxSum;           // ellam negative
    return Math.max(maxSum, total - minSum); // wrap vs no-wrap
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 15, title: "Merge Without Extra Space", source: "GFG: Merge Without Extra Space", difficulty: "Hard", pattern: "gap method (shell sort idea)", scenario: "Rendu sorted arrays-a in-place merge",
      companies: "Amazon, Microsoft, Adobe, Goldman Sachs",
      question: "<p>Rendu sorted arrays <code>a</code> (size n), <code>b</code> (size m). Extra space illama merge pannanum: mudivula <code>a</code>-la smallest n elements, <code>b</code>-la meedhi, rendum sorted.</p>",
      example: "Input: a = [2, 4, 7, 10], b = [2, 3]\nOutput: a = [2, 2, 3, 4], b = [7, 10]",
      approach: "<ol><li>Brute: third array-la merge panni thirumba copy: O(n+m) space.</li><li>Rendu arrays-ayum ore virtual array (length n+m) maadhiri paarunga: index &lt; n na a, illana b[idx-n].</li><li>gap = ceil(len/2). i, i+gap compare panni periyadhu munnaadi irundha swap. Apram gap = ceil(gap/2), gap 1 mudinja varaikkum.</li><li>Shell sort maadhiri: dhooram irukura elements mudhalla sariyaana side-ku pogum, apram chinna gaps fine-tune pannum.</li><li>Simple alternative: a-oda end, b-oda start compare panni swap, apram rendaiyum sort: O((n+m) log(n+m)).</li></ol>",
      code: `void mergeArrays(int[] a, int[] b) {
    int len = a.length + b.length;
    for (int gap = (len + 1) / 2; gap > 0; gap = (gap == 1) ? 0 : (gap + 1) / 2) {
        for (int i = 0, j = gap; j < len; i++, j++) {
            int x = get(a, b, i), y = get(a, b, j);
            if (x > y) { set(a, b, i, y); set(a, b, j, x); }   // periyadhu pinnaadi po
        }
    }
}
int get(int[] a, int[] b, int idx) { return idx < a.length ? a[idx] : b[idx - a.length]; }
void set(int[] a, int[] b, int idx, int v) { if (idx < a.length) a[idx] = v; else b[idx - a.length] = v; }`,
      time: "O((n + m) log(n + m))", space: "O(1)",
    },
  ],
});
