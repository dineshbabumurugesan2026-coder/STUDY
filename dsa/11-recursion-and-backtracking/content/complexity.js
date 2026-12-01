/* Recursion & Backtracking complexity (Subsets II) */
DSAKit.complexity({
  time: "O(n · 2ⁿ)",
  space: "O(n)",
  curve: "2n",
  cases: {
    Best: "O(n²) (ellaam same value: [4,4,4] maadhiri, skip rule tree-a oru straight line aakkidum: n+1 subsets mattum, ovvonnum O(n) copy + O(n) skip checks)",
    Average: "O(n · 2ⁿ) (konjam duplicates irundhaalum tree size 2ⁿ order-la dhaan irukkum)",
    Worst: "O(n · 2ⁿ) (ellaa elements-um distinct: full 2ⁿ subsets, ovvonnum O(n) copy)",
  },
  intro: "<p>Animation play aagum podhu rendu counter-a paarunga. <b>Operations</b> counter ovvoru <code>res.add</code>, loop check, choose, un-choose-ku yerudhu: n oru element koodina udane adhu kitta thatta <b>double</b> aagum (n = 3-ku 71 ops, n = 4-ku 149, n = 5-ku 316). Aana <b>Space</b> chart mela-keezha aadum: call stack push aana yerum, return aana irangum, max height n-ku mela pogavae pogaadhu. Idhu dhaan backtracking-oda signature: time exponential, space linear.</p>",
  why: "<ol>" +
    "<li><b>Recursion tree enna?</b> Ovvoru <code>backtrack(start)</code> call-um tree-la oru node. Node-la <code>for i = start..n-1</code> loop ovvoru child-ayum create pannum. Root = empty path <code>[]</code>.</li>" +
    "<li><b>Evlo nodes?</b> Ovvoru node-um exactly oru subset-a <code>res</code>-la add pannudhu (line 10). Distinct elements-ku ovvoru element-um \"in or out\" rendu choice: <code>2 × 2 × … × 2 = 2ⁿ</code>. Adhanala tree-la <b>2ⁿ nodes</b> = 2ⁿ calls. n = 3-ku 8 calls, n = 10-ku 1024 calls.</li>" +
    "<li><b>Ovvoru node-layum enna work?</b> <code>new ArrayList&lt;&gt;(path)</code> copy = path length, max n. Loop iterations + choose/un-choose: oru node-oda loop work-a adhoda children-ku charge pannalaam, so total loop work kooda O(2ⁿ) dhaan.</li>" +
    "<li><b>Sum it up:</b> 2ⁿ nodes × O(n) copy = <b>O(n · 2ⁿ)</b>. Sort <code>O(n log n)</code> idhukku munnaadi onnume illa. Visual-la n = 10-ku 12,325 ops; 10 · 2¹⁰ = 10,240, close-a match aagudhu.</li>" +
    "<li><b>Output size yen 2ⁿ-a force pannudhu?</b> Answer-laye 2ⁿ subsets irukku, average length n/2. Output-a ezhudhave n·2ⁿ/2 numbers venum. Adhanala <b>endha algorithm-um</b> idhai vida fast-a mudiyaadhu: idhu lower bound. Interview-la \"optimize pannunga\" nu sonna, idhu output-sensitive, already optimal nu sollunga.</li>" +
    "<li><b>Duplicates effect:</b> <code>[2,1,2]</code>-ku 8 illa 6 subsets; <code>[4,4,4]</code>-ku 4 mattum. Skip rule branches-a vettudhu, aana worst case (ellaam distinct) innum 2ⁿ dhaan. Big-O worst case-a dhaan sollrom.</li>" +
    "<li><b>Analogy:</b> Tiffin box-la n items: ovvoru item-um \"podalaama, vendaama\" nu decide pannina 2ⁿ different tiffin combos. Ovvoru combo-vum pack panna (copy) n items varai edukkum.</li>" +
    "</ol>",
  spaceWhy: "<p><b>Recursion stack:</b> ovvoru call-um <code>start</code>-a kandippa 1 koottum (<code>backtrack(i + 1)</code>, i ≥ start). Adhanala depth max <b>n + 1</b> dhaan: n = 10-ku 11 frames. Stack eppavum oru root-to-leaf path mattum hold pannum, full tree illa.</p>" +
    "<p><b>path list:</b> max n elements, adhe ArrayList thirumba thirumba use aagudhu (choose = add, un-choose = remove). So extra space = stack O(n) + path O(n) = <b>O(n)</b>. Visual-la space counter max <code>2n + 2</code> varai mattum dhaan pogum.</p>" +
    "<p><b>Output space:</b> <code>res</code> list O(n · 2ⁿ), aana adhu answer, so usual-a 'auxiliary space'-la count panna maattom. Interview-la idhai clear-a sollunga: \"O(n) auxiliary, O(n·2ⁿ) output.\"</p>",
  table: [
    { approach: "Subsets / Subsets II (backtracking)", time: "O(n · 2ⁿ)", space: "O(n)", note: "2ⁿ subsets × O(n) copy. Bitmask iterative version kooda adhe O(n · 2ⁿ), recursion stack illa." },
    { approach: "Permutations", time: "O(n · n!)", space: "O(n)", note: "First level n choices, apram n-1, n-2… = n! leaves, ovvonnum O(n) copy. used[] boolean array + stack O(n)." },
    { approach: "N-Queens", time: "~O(n!)", space: "O(n)", note: "Row-ku oru queen; column/diagonal sets-la O(1) check pannina, ovvoru row-layum choices kuraiyum. Pruning-naala n!-ku romba keezha, aana upper bound O(n!)." },
    { approach: "Combination Sum (reuse allowed)", time: "O(k · 2^(T/m))", space: "O(T/m)", note: "T = target, m = smallest candidate. Depth max T/m, ovvoru level-la take / skip. k = answer length copy. Sort panni sum > target aana break = pruning." },
    { approach: "Fibonacci naive recursion", time: "O(2ⁿ)", space: "O(n)", note: "fib(n-1) + fib(n-2): adhe subproblem thirumba thirumba compute aagudhu. Tree 2ⁿ order-la valarum (exact ≈ 1.618ⁿ)." },
    { approach: "Fibonacci + memo (top-down DP)", time: "O(n)", space: "O(n)", note: "Ovvoru fib(i) oru dhadava mattum compute, memo[] la store. Overlapping subproblems irundha memo; subsets-la overlap illa, so memo help pannaadhu." },
  ],
  makeInput: (n) => ({ nums: Array.from({ length: n }, (_, i) => i + 1) }),
  sizes: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
});
