/* Greedy & Intervals complexity: Merge Intervals (sort O(n log n) + one sweep O(n)) */
DSAKit.complexity({
  time: "O(n log n)",
  space: "O(n)",
  curve: "nlogn",
  cases: { Best: "O(n log n)", Average: "O(n log n)", Worst: "O(n log n)" },
  intro: "<p>Animation play aagum podhu <b>Operations</b> chart-a paarunga: line 3-la (sort) oru periya jump varum, adhu sort comparisons. Apram for loop-la ovvoru interval-ukkum chinna chinna steps mattum dhaan yerum. Adhanala total time-a decide pannradhu <b>sort</b> dhaan, sweep illa. <b>Space</b> chart-la no-overlap scenario-la res list ovvoru step-um grow aagradha paarunga.</p>",
  why: "<ol>" +
    "<li><b>Step 1, sort:</b> <code>Arrays.sort</code> start value vachu sort pannudhu. Comparison sort-ku <code>n log₂ n</code> comparisons varum. Visual-la idha honest-a count pannrom: scenario 1-la n = 5, log₂5 ≈ 2.3, n log₂ n ≈ 11 upper bound; actual-a 8 comparisons dhaan aachu (scenario 3 already sorted, adhanala 4 mattum). Idhu <b>O(n log n)</b>.</li>" +
    "<li><b>Step 2, sweep:</b> <code>for (i = 1; i &lt; n; i++)</code> loop exactly <code>n - 1</code> times odum. Ovvoru iteration-layum: oru compare (<code>next[0] &lt;= cur[1]</code>), apram extend (<code>Math.max</code>) illa close (<code>res.add</code>). Ellam O(1). So sweep = <b>O(n)</b>.</li>" +
    "<li><b>Sum:</b> <code>O(n log n) + O(n) = O(n log n)</code>. n = 64-ku sort ≈ 64 × 6 = 384 comparisons, sweep ≈ 64 × 5 steps. n periya aaga aaga log n factor-naala sort dhaan jeyikkum.</li>" +
    "<li><b>Best / Worst same:</b> Overlap irundhaalum illanaalum sort skip panna mudiyaadhu, adhanala ella case-um O(n log n). Input already sorted-a irundha (and adha namma <i>therinjaa</i>), sort skip panni O(n) mattum, adhu dhaan Insert Interval trick.</li>" +
    "<li><b>Measured chart:</b> <code>makeInput(n)</code> shuffled, overlap illadha intervals kudukkudhu (worst case: sort full work pannanum, res-la ovvoru interval-um add aagum). Already sorted input kudutha JS sort n-1 comparisons-la mudichidum, adhu theory curve-a kaattaadhu.</li>" +
    "</ol>",
  spaceWhy: "<p><code>res</code> list output: worst case (onnum overlap aagala) n intervals store pannum, so <b>O(n)</b>. Adha thavira <code>cur</code>, <code>next</code>, <code>i</code> mattum, O(1). Java <code>Arrays.sort</code> objects-ku TimSort use pannum, adhu O(n) temp buffer edukkum (primitive-ku dual-pivot quicksort O(log n) stack). Interview-la sollunga: \"Output thavira extra space O(log n) to O(n), sort implementation-a poruthu.\" Recursion illa, adhanala call stack O(1).</p>",
  table: [
    { approach: "Merge Intervals: brute force (ovvoru pair-um compare, repeat until no change)", time: "O(n²) to O(n³)", space: "O(n)", note: "Sort pannaama pair pair-a check pannradhu; interview-la starting point mattum" },
    { approach: "Merge Intervals: sort by start + greedy sweep", time: "O(n log n)", space: "O(n)", note: "Optimal. Sort dominates, sweep O(n). Ithu dhaan intha page visual" },
    { approach: "Insert Interval (input already sorted)", time: "O(n)", space: "O(n)", note: "Sort venaam: left-side copy, overlap merge, right-side copy, oru pass" },
    { approach: "Non-overlapping Intervals (min removals)", time: "O(n log n)", space: "O(1) extra", note: "End vachu sort, earliest end-a keep pannu (activity selection). Removals = n - kept" },
    { approach: "Meeting Rooms II: min-heap of end times", time: "O(n log n)", space: "O(n)", note: "Start vachu sort; heap top end <= start-na room reuse (poll), illana pudhu room. Heap max size = answer" },
    { approach: "Meeting Rooms II: sweep (starts[] + ends[] separate sort)", time: "O(n log n)", space: "O(n)", note: "Two pointers: start vandha rooms++, end vandha rooms--. Heap illama simple" },
    { approach: "Jump Game (farthest reach greedy)", time: "O(n)", space: "O(1)", note: "maxReach track pannu; i > maxReach aana false. DP O(n²) venaam" },
    { approach: "Gas Station (single pass greedy)", time: "O(n)", space: "O(1)", note: "total &lt; 0-na -1; tank &lt; 0 aana start = i + 1, tank = 0. Brute force ovvoru start-um try = O(n²)" },
    { approach: "Greedy-ku proof yen venum (exchange argument)", time: "-", space: "-", note: "Optimal answer-la namma greedy choice illana, adha greedy choice-oda swap panni answer worse aagaadhu nu kaattanum. Proof illana greedy thappu answer kudukkalaam (eg: coin change {1,3,4}, amount 6: greedy 4+1+1, optimal 3+3), appo DP dhaan" },
  ],
  makeInput: (n) => {
    // non-overlapping intervals [3i, 3i+1], deterministically shuffled (LCG) so sort does real work
    const arr = Array.from({ length: n }, (_, i) => [3 * i, 3 * i + 1]);
    let seed = 12345;
    for (let i = n - 1; i > 0; i--) {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      const j = seed % (i + 1);
      const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return { intervals: arr };
  },
  sizes: [2, 4, 8, 16, 32, 64],
});
