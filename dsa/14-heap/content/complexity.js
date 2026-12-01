/* Heap / Priority Queue complexity: n inserts (sift-up) + one poll (sift-down). */
DSAKit.complexity({
  time: "O(n log n)",
  space: "O(n)",
  curve: "nlogn",
  cases: { Best: "O(n)", Average: "O(n log n)", Worst: "O(n log n)" },
  intro: "<p>Animation play aagum podhu <b>Operations</b> counter-a paarunga. Ovvoru insert-um konjam ops add pannum, aana <b>Descending sorted inserts</b> scenario-la ovvoru pudhu number-um root varaikkum yerum, adhanala swaps koodikitte pogum (tree height evlo-vo avlo). Kadaisi-la poll oru path mattum keezha pogum. <b>Space</b> chart-la heap array n slots-la flat-a irukkum: adhu O(n).</p>",
  why: "<ol>" +
    "<li><b>Height of complete tree:</b> heap eppovume complete binary tree. Level 0-la 1 node, level 1-la 2, level 2-la 4… so h levels-la ~2<sup>h</sup> nodes. <code>2<sup>h</sup> = n</code> → <code>h = ⌊log₂ n⌋</code>. n = 7-ku h = 2, n = 64-ku h = 6 mattum dhaan. Library shelf maadhiri: rows double aagudhu, height konjam dhaan yerudhu.</li>" +
    "<li><b>Insert = O(log n):</b> pudhu element last slot-la ukkarudhu, apram sift-up <code>while</code> loop ovvoru iteration-la <code>i</code>-a <code>(i-1)/2</code>-ku maathum, adhaavadhu oru level mela. Maximum h = log n levels dhaan yera mudiyum. Ovvoru level-ku constant work (compare + swap + i update), so <b>O(log n)</b>.</li>" +
    "<li><b>Poll = O(log n):</b> root-a edutthu, last element-a root-la vechu sift-down. Ovvoru iteration <code>i → 2i+1</code> or <code>2i+2</code>, oru level keezha. Two children compare panni chinna child kooda swap: constant work per level, h levels, so <b>O(log n)</b>.</li>" +
    "<li><b>Peek = O(1):</b> min-heap-la minimum eppovume <code>heap[0]</code>. Loop-e illa, direct index access.</li>" +
    "<li><b>n inserts = O(n log n):</b> insert #k-ku cost ≈ log₂ k. Total = log 1 + log 2 + … + log n = log(n!) ≈ <b>n log n</b>. Descending input-la (9, 8, 7, …) ovvoru pudhu number-um ellathaiyum vida chinnadhu, so ovvoru thadava-yum full height yerum: idhu dhaan worst case. Example: n = 7 descending-la swaps = 0+1+1+2+2+2+2 = 10.</li>" +
    "<li><b>Best case O(n):</b> ascending sorted input-na parent eppovume chinnadhu, sift-up first check-laye nikkum: n inserts × O(1) = O(n), plus oru poll O(log n).</li>" +
    "<li><b>Aana heapify (bottom-up build) = O(n)!</b> Array-a apdiye vechu, last non-leaf <code>n/2 - 1</code>-la irundhu root varaikkum sift-down pannrom. Paadhi nodes leaves (0 work), n/4 nodes 1 level keezha pogum, n/8 nodes 2 levels… Sum = n/4·1 + n/8·2 + n/16·3 + … = n · Σ k/2<sup>k+1</sup> ≤ <b>n</b>. Yen fast? Neraiya nodes keezha irukku, avanga konjam dhaan move pannanum. Insert-based build-la neraiya nodes keezha irundhu <i>mela</i> full height yeranum, adhanala n log n.</li>" +
    "<li>Indha visual = n inserts + 1 poll = O(n log n) + O(log n) = <b>O(n log n)</b>. Measured chart-la descending input dhaan feed pannrom, so curve n log n-oda match aagum.</li>" +
    "</ol>",
  spaceWhy: "<p><code>heap[]</code> array n slots edukkum: adhu <b>O(n)</b> extra space (Java <code>PriorityQueue</code>-um internal-a array dhaan, same O(n)). Mattha variables <code>size</code>, <code>i</code>, <code>c</code>, <code>min</code> ellam constant. Recursion illa (iterative sift-up / sift-down), so call stack O(1). Recursive sift-down ezhudhina O(log n) stack varum. Input array-laye in-place heapify pannina (heap sort maadhiri) extra space <b>O(1)</b>.</p>",
  table: [
    { approach: "Sort panni k-th pick (kth smallest)", time: "O(n log n)", space: "O(1) to O(n)", note: "Simple, aana full sort waste: k chinnadha irundhaalum ellathaiyum sort pannrom" },
    { approach: "Heap of size k (PriorityQueue)", time: "O(n log k)", space: "O(k)", note: "Top-k / kth largest-ku interview favourite. Streaming data-kum work aagum, k ≪ n-na romba fast" },
    { approach: "Heapify full array + k polls", time: "O(n + k log n)", space: "O(n)", note: "Bottom-up heapify O(n), apram k thadava poll" },
    { approach: "Quickselect", time: "O(n) avg, O(n²) worst", space: "O(1)", note: "Fastest average; random pivot use pannunga. Aana array modify aagum, streaming-ku aagadhu" },
    { approach: "PriorityQueue offer / add", time: "O(log n)", space: "O(1) extra", note: "Sift-up: height varaikkum mela" },
    { approach: "PriorityQueue poll", time: "O(log n)", space: "O(1) extra", note: "Last-a root-ku, sift-down" },
    { approach: "PriorityQueue peek", time: "O(1)", space: "O(1)", note: "heap[0] direct-a" },
    { approach: "PriorityQueue remove(Object) / contains", time: "O(n)", space: "O(1)", note: "Linear search venum; adikkadi venumna TreeMap / lazy deletion yosinga" },
    { approach: "new PriorityQueue<>(collection)", time: "O(n)", space: "O(n)", note: "Internal-a heapify pannum, n thadava add pannuradhai (O(n log n)) vida better" },
  ],
  makeInput: (n) => ({ nums: Array.from({ length: n }, (_, i) => n - i) }),
  sizes: [2, 4, 8, 16, 32, 64, 128],
});
