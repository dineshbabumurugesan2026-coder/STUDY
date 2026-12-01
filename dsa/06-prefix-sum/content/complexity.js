/* Prefix Sum complexity: O(n) build + O(1) per query = O(n + q). */
DSAKit.complexity({
  time: "O(n + q)",
  space: "O(n)",
  curve: "n",
  cases: { Best: "O(n + q)", Average: "O(n + q)", Worst: "O(n + q)" },
  intro: "<p>Animation play aagum podhu <b>Operations</b> counter-a rendu phase-la paarunga. <b>Build phase</b>-la ovvoru element-kum counter oru fixed amount yerum (oru loop check + oru add). <b>Query phase</b>-la range evlo periya irundhaalum ovvoru query-kum counter same small amount (around 6) dhaan yerum. Range [0..6] query-um [2..3] query-um same cost: adhu dhaan prefix sum-oda power. <b>Space</b> chart <code>pre[]</code> create aana udane n+1 jump aagi, apram flat-a irukkum.</p>",
  why: "<ol>"
    + "<li><b>Setup:</b> <code>n = arr.length</code> 1 op, <code>new int[n + 1]</code> n+1 slots fill aagum. Adhu O(n), oru dhadava mattum.</li>"
    + "<li><b>Build loop:</b> <code>for i = 0..n-1</code> exactly <b>n</b> times odum (+1 final false check). Ovvoru iteration-layum <code>pre[i+1] = pre[i] + arr[i]</code>: oru read, oru add, oru write. Constant work, so build = <b>O(n)</b>. Scenario 1-la n = 7: 7 iterations + 1 exit check.</li>"
    + "<li><b>Yen O(n), O(n²) illa?</b> <code>pre[i+1]</code> kandupudikka arr[0..i] ellaathaiyum thirumba add panna venaam. Mundhaiya total <code>pre[i]</code> already irukku, adhula arr[i] mattum add pannrom. Bank passbook balance maadhiri: pudhu balance = old balance + indha transaction.</li>"
    + "<li><b>Query loop:</b> q queries-ku q iterations. Ovvoru query-um <code>pre[r+1] - pre[l]</code>: 2 lookups + 1 subtraction. Range length (r - l + 1) cost-la varave varaadhu, so ovvoru query-um <b>O(1)</b>, total <b>O(q)</b>.</li>"
    + "<li><b>Sum it up:</b> O(n) + O(n) + O(q) = <b>O(n + q)</b>. Brute force-na ovvoru query-kum l..r loop: worst case n elements × q queries = O(n·q). n = q = 10⁵ aana brute force 10¹⁰ ops (TLE), prefix sum 2×10⁵ ops mattum.</li>"
    + "<li><b>Cases:</b> input values enna irundhaalum (positive, negative, duplicates) build loop n times odum, query ovvonnum O(1). Early exit illa, adhanaala Best = Average = Worst = <b>O(n + q)</b>.</li>"
    + "<li>Measured chart-la naanga n size array + n full-range queries kudukkurom (q = n). Appo total ≈ 4n + 7q ≈ 11n ops: n double aana ops-um double, straight line. Adhu dhaan curve <b>n</b>.</li>"
    + "</ol>",
  spaceWhy: "<p>Extra memory: <code>pre[]</code> array, size <b>n + 1</b>, adhu <b>O(n)</b>. <code>pre[0] = 0</code> sentinel slot-kaaga dhaan +1; idhanaala <code>l = 0</code> query-ku special case venaam. <code>i</code>, <code>q</code>, <code>l</code>, <code>r</code> ellaam O(1) variables. Recursion illa, call stack O(1). Output <code>ans[]</code> q size, adhu answer-oda part, usually extra space-la count panna maattom (count panna O(n + q)).</p>"
    + "<p>Space save tip: input array-a modify panna allowed-na <code>arr[i] += arr[i-1]</code> nu in-place prefix pannalaam, appo extra space O(1). Aana interview-la 'input-a modify pannalaama?' nu first kelunga.</p>",
  table: [
    { approach: "Naive range sum (ovvoru query-kum l..r loop)", time: "O(n·q)", space: "O(1)", note: "Oru query mattum irundhaa idhu podhum. Neraya queries vandhaa TLE." },
    { approach: "Prefix sum (1D)", time: "O(n) build + O(1) per query = O(n + q)", space: "O(n)", note: "Array maaraadhu (static), neraya range-sum queries: best choice. Negatives-kum work aagum." },
    { approach: "Difference array (range updates)", time: "O(1) per update + O(n) final prefix = O(n + u)", space: "O(n)", note: "Neraya 'l..r range-la +x pannu' updates, kadaisila oru dhadava final array venum-na. diff[l] += x, diff[r+1] -= x, apram prefix sum." },
    { approach: "2D prefix sum", time: "O(rows·cols) build + O(1) per query", space: "O(rows·cols)", note: "Matrix-la sub-rectangle sum queries. P[r2+1][c2+1] - P[r1][c2+1] - P[r2+1][c1] + P[r1][c1] (inclusion-exclusion)." },
    { approach: "Fenwick tree / Segment tree", time: "O(log n) per update + O(log n) per query", space: "O(n)", note: "Updates-um queries-um mix-a vandhaa (array maarum) prefix sum fail; appo idhu use pannunga." },
  ],
  makeInput: (n) => ({
    arr: Array.from({ length: n }, (_, i) => ((i * 7) % 11) - 3),
    queries: Array.from({ length: n }, (_, i) => [i % n, n - 1]),
  }),
  sizes: [2, 4, 8, 16, 32, 64],
});
