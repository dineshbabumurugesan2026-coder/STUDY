/* Two Pointers complexity: opposite-end pair sum on a sorted array */
DSAKit.complexity({
  time: "O(n)",
  space: "O(1)",
  curve: "n",
  cases: { Best: "O(1)", Average: "O(n)", Worst: "O(n)" },
  intro: "<p>Animation play aagum podhu <b>Operations</b> chart-a paarunga: ovvoru iteration-um oru fixed bump (6 ops) dhaan, adhanala graph oru <b>straight line</b> maadhiri yerudhu. <b>Space</b> chart flat-a 2-3 units-la nikkum: <code>left</code>, <code>right</code>, <code>sum</code> mattum, array size evlo aanaalum. Cinema hall-la rendu usher rendu end-la irundhu ulla nadandhu varra maadhiri: meet aana work mudinjidum.</p>",
  why: "<ol>"
    + "<li>Start-la <code>left = 0</code>, <code>right = n - 1</code>. Rendu pointers naduvula <b>n</b> elements irukku (window size n).</li>"
    + "<li>Ovvoru iteration-la exactly oru move nadakkum: <code>left++</code> illa <code>right--</code>. Adhanala window size <b>1 kurayum</b>: n → n-1 → n-2 → …</li>"
    + "<li><code>left &lt; right</code> false aaga window size 1 aaganum. So maximum <b>n - 1</b> iterations dhaan. Example: n = 6 (\"Pair illa\" scenario) → 5 iterations; n = 10 → 9 iterations.</li>"
    + "<li>Ovvoru iteration-layum constant work: condition check, rendu array read + add, compare, pointer move. Visual idha 6 ops-a count pannudhu, so total = <code>6(n-1) + 3</code> (n = 64-ku 381 ops) → <b>O(n)</b>.</li>"
    + "<li><b>Yen idhu correct?</b> <code>sum &gt; target</code>-na <code>arr[right]</code> smallest value kooda serthaalum adhigam, so adha yaar kooda-um pair panna mudiyaadhu: safe-a discard. <code>sum &lt; target</code>-na same logic <code>arr[left]</code>-ku. Oru pair-um miss aagaadhu.</li>"
    + "<li><b>Best case O(1):</b> first pair (<code>arr[0] + arr[n-1]</code>) laye target match aana 1 iteration. <b>Worst case O(n):</b> pair illa (e.g. <code>arr = 0,2,4,…</code>, <code>target = -1</code>): ovvoru step-um <code>right--</code>, pointers meet aagura varaikkum n-1 steps.</li>"
    + "<li>Compare: brute force n(n-1)/2 pairs check pannum. n = 64-ku adhu 2016 pairs; two pointers 63 iterations mattum.</li>"
    + "</ol>",
  spaceWhy: "<p>Extra memory: <code>left</code>, <code>right</code>, <code>sum</code> nu 3 int variables mattum. Input array-a modify pannala, copy-um pannala, HashMap-um illa, recursion-um illa (call stack O(1)). n 10 aanaalum 10 lakh aanaalum idhu maaradhu, adhanala <b>O(1)</b>. Return pannra <code>int[2]</code> answer kooda constant size dhaan.</p><p>Note: array sorted-a illa-na sort panna venum. <code>Arrays.sort</code> primitive int-ku O(log n) stack space edukkum, adhu sort-oda cost, two pointers-oda cost illa.</p>",
  table: [
    { approach: "Brute force (rendu nested loops)", time: "O(n²)", space: "O(1)", note: "Ellaa i &lt; j pairs-um check. n chinnadha irundha mattum ok; interview-la starting point-a sollunga." },
    { approach: "HashMap (complement lookup)", time: "O(n)", space: "O(n)", note: "Unsorted array + original indices venum-na idhu best (LeetCode 1 Two Sum)." },
    { approach: "Sort + two pointers", time: "O(n log n)", space: "O(1)*", note: "Unsorted array, values mattum podhum-na. *Sort stack space thavira extra illa; indices venum-na (value, index) pairs store panna O(n)." },
    { approach: "Two pointers on sorted array", time: "O(n)", space: "O(1)", note: "Already sorted-na idhu dhaan optimal (LeetCode 167). Indha page-oda visual idhu dhaan." },
    { approach: "Fast / slow pointers (same direction)", time: "O(n)", space: "O(1)", note: "Remove duplicates, move zeroes, linked list cycle / middle: rendu pointers ore direction-la, ovvoruthanum max n steps." },
    { approach: "3Sum (sort + fix one + two pointers)", time: "O(n²)", space: "O(1)*", note: "Ovvoru i-kum remaining part-la O(n) two pointers: n × n = O(n²). Brute force O(n³)-a vida romba better." },
  ],
  makeInput: (n) => ({ arr: Array.from({ length: n }, (_, i) => i * 2), target: -1 }),
  sizes: [2, 4, 8, 16, 32, 64],
});
